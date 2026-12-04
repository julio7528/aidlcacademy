"use strict";

const $ = (id) => document.getElementById(id);
const command = $("command");
const state = { counts: { total: 0, pf: 0, pj: 0 }, configured: false };
let signedIn = false;
let conversation;
let pending = null;
let editingCustomer = null;
let formEdit = null;
let reportRequest = null;
let reportFilters = new URLSearchParams();
let reportPage = 1;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

async function api(path, { body, signal, method = body === undefined ? "GET" : "POST" } = {}) {
  const response = await fetch("/api/" + path, {
    method,
    ...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
    signal,
  });
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error ?? "O servidor local não respondeu como esperado.");
    error.status = response.status;
    throw error;
  }
  return data;
}

function updateState(data) {
  Object.assign(state, data);
  $("agent-status").textContent = state.configured ? "DeepSeek" : "Chave pendente";
  for (const name of ["total", "pf", "pj"]) $("count-" + name).textContent = state.counts[name];
  $("config-status").textContent = state.configured ? "Chave salva · " + state.model : "Nenhuma chave salva";
  $("remove-key").disabled = !state.configured;
}

function documentLabel(record) {
  return record.type === "PF"
    ? record.document.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4")
    : record.document.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
}

function recordCard(record) {
  const card = element("div", "result-card");
  card.append(element("strong", "", record.name));
  const details = element("dl");
  const address = record.address;
  const location = address ? [
    ["CEP", address.cep.replace(/^(\d{5})(\d{3})$/, "$1-$2")],
    ["Logradouro", address.street],
    ["Número", address.number || "Sem número"],
    ["Complemento", address.complement || "Sem complemento"],
    ["Bairro", address.neighborhood],
    ["Cidade / UF", address.city + " / " + address.state],
  ] : [["Cidade", record.city]];
  for (const [key, value] of [
    ["Tipo", record.type], [record.type === "PF" ? "CPF" : "CNPJ", documentLabel(record)],
    ...location, ["Telefone", record.phone.replace(/^(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3")],
    ["E-mail", record.email],
  ]) {
    details.append(element("dt", "", key), element("dd", "", value || "Não informado"));
  }
  card.append(details);
  return card;
}

function recordTable(records, { report = false } = {}) {
  const wrapper = element("div", "result-table");
  wrapper.tabIndex = 0;
  wrapper.setAttribute("role", "region");
  wrapper.setAttribute("aria-label", "Tabela de clientes");
  const table = element("table");
  const head = table.createTHead().insertRow();
  const columns = ["Cliente", "Tipo", "Cidade", "Documento"];
  if (report) columns.push("Ações");
  for (const label of columns) {
    const cell = element("th", "", label);
    cell.scope = "col";
    head.append(cell);
  }
  const body = table.createTBody();
  for (const record of records) {
    const row = body.insertRow();
    for (const value of [record.name, record.type, record.city, documentLabel(record)]) row.insertCell().textContent = value;
    if (report) {
      const actions = row.insertCell();
      actions.className = "report-rows-actions";
      const options = [
        ["Editar formulário", () => openEditor(record)],
        ["Editar pelo chat", () => openAgentEditor(record)],
      ];
      for (const [label, run] of options) {
        const button = element("button", "button button-outline", label);
        button.type = "button";
        button.setAttribute("aria-label", label + ": " + record.name);
        button.addEventListener("click", run);
        actions.append(button);
      }
    }
  }
  wrapper.append(table);
  return wrapper;
}

function scrollToLatest() {
  const chat = $("chat-scroll");
  chat.scrollTop = chat.scrollHeight;
}

function showMessage(author, text, { tone = "", view, settings = false } = {}) {
  $("welcome").hidden = true;
  $("conversation-status").textContent = editingCustomer ? "Edição pelo chat" : "Conversa atual";
  const message = element("article", "message " + author);
  if (author === "assistant") {
    const icon = element("span", "assistant-mark", "✦");
    icon.setAttribute("aria-hidden", "true");
    message.append(icon);
  }
  const content = element("div", "message-content");
  content.append(element("span", "message-label", author === "user" ? "Você" : "Assistente"),
    element("p", "bubble " + tone, text));
  if (view?.notice) content.append(element("p", "operation-notice", view.notice));
  if (view?.records.length === 1) content.append(recordCard(view.records[0]));
  if (view?.records.length > 1) content.append(recordTable(view.records));
  if (view && view.total > view.records.length) {
    content.append(element("p", "operation-notice", "Exibindo " + view.records.length + " de " + view.total + " registros. Refine a busca para ver outros."));
  }
  if (settings) {
    const button = element("button", "button button-outline action-button", "Configurar DeepSeek");
    button.type = "button";
    button.addEventListener("click", openConfig);
    const actions = element("div", "actions");
    actions.append(button);
    content.append(actions);
  }
  message.append(content);
  $("messages").append(message);
  scrollToLatest();
}

function setBusy(busy) {
  $("typing").hidden = !busy;
  $("send").disabled = busy;
  $("reset-data").disabled = busy;
  scrollToLatest();
}

function clearConversation(focus = true) {
  pending?.abort();
  pending = null;
  editingCustomer = null;
  conversation = window.crypto.randomUUID();
  $("messages").replaceChildren();
  command.value = "";
  command.placeholder = "Ex.: Liste apenas pessoas jurídicas";
  $("welcome").hidden = false;
  $("conversation-status").textContent = "Nova conversa";
  setBusy(false);
  $("chat-scroll").scrollTop = 0;
  if (focus) command.focus();
}

function setWorkspace(active, data) {
  signedIn = active;
  $("landing").hidden = active;
  $("workspace").hidden = !active;
  reportRequest?.abort();
  if ($("edit-dialog").open) $("edit-dialog").close();
  reportFilters = new URLSearchParams();
  $("report-filters").reset();
  setView("chat", false);
  clearConversation(active);
  if (active) updateState(data);
}

function showError(error) {
  if (error.status === 401) {
    setWorkspace(false);
    openLogin("A sessão terminou. Entre novamente para continuar.");
  } else {
    showMessage("assistant", error.message, { tone: "error" });
  }
}

async function sendMessage(text) {
  if (!text.trim() || !signedIn || pending) return;
  if (!state.configured) {
    command.value = text;
    showMessage("assistant", "Salve sua chave para iniciar a conversa com o DeepSeek.", { settings: true });
    return;
  }
  command.value = "";
  showMessage("user", text);
  const request = new AbortController();
  pending = request;
  setBusy(true);
  command.focus();
  try {
    const data = await api("chat", {
      body: { conversation, message: text, customerId: editingCustomer?.id },
      signal: request.signal,
    });
    if (pending !== request) return;
    updateState({ counts: data.counts, configured: data.configured, model: data.model });
    showMessage("assistant", data.answer, { view: data.view });
    if (!$("report-panel").hidden && data.view?.notice) loadReport();
  } catch (error) {
    if (pending === request && error.name !== "AbortError") showError(error);
  } finally {
    if (pending === request) {
      pending = null;
      setBusy(false);
    }
  }
}

function setView(view, focus = true) {
  const report = view === "report";
  $("chat-panel").hidden = report;
  $("report-panel").hidden = !report;
  $("open-chat").setAttribute("aria-pressed", String(!report));
  $("open-report").setAttribute("aria-pressed", String(report));
  if (focus) (report ? $("report-title") : command).focus();
}

function reportNotice(text) {
  $("report-notice").textContent = text;
  $("report-notice").hidden = !text;
}

async function loadReport(page = reportPage) {
  reportRequest?.abort();
  const request = new AbortController();
  reportRequest = request;
  const query = new URLSearchParams(reportFilters);
  query.set("page", page);
  const summary = $("report-summary");
  summary.classList.remove("inline-error");
  summary.textContent = "Carregando cadastros…";
  $("report-rows").replaceChildren();
  $("report-pagination").hidden = true;
  try {
    const data = await api("customers?" + query, { signal: request.signal });
    if (request !== reportRequest) return;
    reportPage = data.page;
    summary.textContent = data.total === 0
      ? "Nenhum cadastro encontrado."
      : data.total === 1 ? "1 cadastro encontrado" : data.total + " cadastros encontrados";
    if (data.records.length) $("report-rows").append(recordTable(data.records, { report: true }));
    $("report-pagination").hidden = data.pages === 1;
    $("report-page").textContent = "Página " + data.page + " de " + data.pages;
    $("report-prev").disabled = data.page === 1;
    $("report-next").disabled = data.page === data.pages;
  } catch (error) {
    if (request.signal.aborted) return;
    if (error.status === 401) return showError(error);
    summary.classList.add("inline-error");
    summary.textContent = error.message;
  } finally {
    if (reportRequest === request) reportRequest = null;
  }
}

function openAgentEditor(record) {
  setView("chat", false);
  clearConversation(false);
  editingCustomer = record;
  command.placeholder = "Ex.: Atualize o e-mail para cliente@example.test";
  showMessage("assistant", "Editando o cadastro de " + record.name + ". O que você quer alterar?", {
    settings: !state.configured,
  });
  command.focus();
}

const editor = $("edit-form").elements;
const basicEditFields = ["name", "type", "document", "phone", "email", "city"];
const addressEditFields = ["street", "neighborhood", "number", "complement"];
const cepDigits = (value) => value.trim().replace("-", "");

function setEditorError(message = "") {
  $("edit-error").textContent = message;
  $("edit-error").hidden = !message;
}

function setEditorGeography(address) {
  if (address) editor.city.value = address.city;
  for (const field of ["state", "street", "neighborhood"]) editor[field].value = address?.[field] ?? "";
  editor.city.readOnly = Boolean(address);
  for (const field of addressEditFields) editor[field].disabled = !address;
  for (const field of ["street", "neighborhood"]) editor[field].readOnly = Boolean(address?.[field]);
}

function openEditor(record) {
  formEdit = { record, address: record.address };
  setEditorError();
  $("edit-record").textContent = documentLabel(record);
  for (const field of basicEditFields) editor[field].value = record[field];
  editor.cep.value = record.address?.cep.replace(/^(\d{5})(\d{3})$/, "$1-$2") ?? "";
  editor.number.value = record.address?.number ?? "";
  editor.complement.value = record.address?.complement ?? "";
  setEditorGeography(record.address);
  $("edit-cep-status").textContent = record.address ? "Para trocar o endereço, informe um novo CEP e clique em Buscar CEP." : "O CEP é opcional. Busque para preencher o endereço.";
  $("edit-lookup").disabled = false;
  $("save-editor").disabled = false;
  $("edit-dialog").showModal();
  editor.name.focus();
}

async function lookupEditorCep() {
  const edit = formEdit;
  if (!edit || edit.saving) return;
  const cep = editor.cep.value.trim();
  edit.lookup?.abort();
  setEditorError();
  if (!/^\d{5}-?\d{3}$/.test(cep)) {
    $("edit-cep-status").textContent = "Informe um CEP de 8 dígitos.";
    editor.cep.focus();
    return;
  }
  const request = new AbortController();
  edit.lookup = request;
  $("edit-lookup").disabled = true;
  $("edit-cep-status").textContent = "Buscando endereço…";
  try {
    const address = await api("address?" + new URLSearchParams({ cep }), { signal: request.signal });
    if (formEdit !== edit || request.signal.aborted) return;
    edit.address = address;
    setEditorGeography(address);
    $("edit-cep-status").textContent = address.street
      ? "Endereço localizado. Informe número e complemento, se houver."
      : "CEP localizado. Preencha o logradouro e o bairro, se souber.";
    (address.street ? editor.number : editor.street).focus();
  } catch (error) {
    if (!request.signal.aborted) $("edit-cep-status").textContent = error.message;
  } finally {
    if (formEdit === edit && edit.lookup === request) {
      edit.lookup = null;
      $("edit-lookup").disabled = false;
    }
  }
}

function collectChanges(edit) {
  const original = edit.record;
  const changes = {};
  for (const field of basicEditFields) {
    const value = editor[field].value.trim();
    if (value !== original[field]) changes[field] = value;
  }
  const cep = cepDigits(editor.cep.value);
  if (!cep) {
    if (original.address) changes.address = null;
    return changes;
  }
  if (cep !== edit.address?.cep) throw new Error("Busque o CEP informado antes de salvar o endereço.");
  const address = { cep };
  for (const field of addressEditFields) address[field] = editor[field].value.trim();
  if (!original.address || Object.keys(address).some((key) => address[key] !== original.address[key])) {
    changes.address = address;
    delete changes.city;
  }
  return changes;
}

async function saveEditor(event) {
  event.preventDefault();
  const edit = formEdit;
  if (!edit || edit.saving || edit.lookup) return;
  setEditorError();
  try {
    const changes = collectChanges(edit);
    if (!Object.keys(changes).length) {
      setEditorError("Faça uma alteração antes de salvar.");
      return;
    }
    edit.saving = true;
    $("save-editor").disabled = true;
    const data = await api("customers/" + encodeURIComponent(edit.record.id), { method: "PATCH", body: changes });
    updateState({ counts: data.counts, configured: data.configured, model: data.model });
    $("edit-dialog").close();
    reportNotice("Cadastro de " + data.record.name + " atualizado.");
    await loadReport();
    $("report-title").focus();
  } catch (error) {
    if (error.status === 401) return showError(error);
    setEditorError(error.message);
  } finally {
    edit.saving = false;
    $("save-editor").disabled = false;
  }
}

function openLogin(message) {
  $("login-error").hidden = !message;
  $("login-error").textContent = message ?? "";
  $("login-password").value = "";
  $("login-dialog").showModal();
  $("login-password").focus();
}

function openConfig() {
  $("config-feedback").hidden = true;
  $("api-key").value = "";
  $("config-dialog").showModal();
  $("api-key").focus();
}

async function saveKey(key) {
  $("save-key").disabled = true;
  $("remove-key").disabled = true;
  const feedback = $("config-feedback");
  try {
    updateState(await api("config", { body: { key } }));
    $("api-key").value = "";
    feedback.classList.remove("inline-error");
    feedback.textContent = key ? "Chave salva. Você já pode conversar no chat." : "Chave removida.";
  } catch (error) {
    feedback.classList.add("inline-error");
    feedback.textContent = error.message;
  } finally {
    feedback.hidden = false;
    $("save-key").disabled = false;
    $("remove-key").disabled = !state.configured;
  }
}

for (const button of document.querySelectorAll("[data-open-login]")) {
  button.addEventListener("click", () => openLogin(location.protocol === "file:"
    ? "Inicie com node prototype/server.mjs e abra http://127.0.0.1:8765 para salvar em JSON e usar o DeepSeek."
    : undefined));
}

$("close-login").addEventListener("click", () => $("login-dialog").close());
$("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (location.protocol === "file:") return;
  const submit = event.submitter;
  if (submit?.disabled) return;
  if (submit) submit.disabled = true;
  try {
    const data = await api("login", { body: { user: $("login-user").value.trim(), password: $("login-password").value } });
    $("login-password").value = "";
    $("login-dialog").close();
    setWorkspace(true, data);
  } catch (error) {
    $("login-error").textContent = error.message;
    $("login-error").hidden = false;
  } finally {
    if (submit) submit.disabled = false;
  }
});
$("logout").addEventListener("click", async () => {
  try {
    await api("logout", { body: {} });
    setWorkspace(false);
    document.querySelector("[data-open-login]").focus();
  } catch (error) {
    showError(error);
  }
});
$("open-config").addEventListener("click", openConfig);
$("close-config").addEventListener("click", () => $("config-dialog").close());
$("config-dialog").addEventListener("close", () => {
  $("api-key").value = "";
  if (command.value.trim()) command.focus();
});
$("config-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const key = $("api-key").value.trim();
  if (key) saveKey(key);
});
$("remove-key").addEventListener("click", () => saveKey(""));
$("new-chat").addEventListener("click", () => {
  setView("chat", false);
  clearConversation();
});
$("open-chat").addEventListener("click", () => setView("chat"));
$("open-report").addEventListener("click", () => {
  setView("report");
  reportNotice("");
  loadReport();
});
$("report-filters").addEventListener("submit", (event) => {
  event.preventDefault();
  reportFilters = new URLSearchParams(new FormData(event.currentTarget));
  reportNotice("");
  loadReport(1);
});
$("clear-filters").addEventListener("click", () => {
  $("report-filters").reset();
  reportFilters = new URLSearchParams();
  reportNotice("");
  loadReport(1);
});
$("report-prev").addEventListener("click", () => loadReport(reportPage - 1));
$("report-next").addEventListener("click", () => loadReport(reportPage + 1));
$("edit-form").addEventListener("submit", saveEditor);
$("edit-lookup").addEventListener("click", lookupEditorCep);
for (const id of ["close-editor", "cancel-editor"]) {
  $(id).addEventListener("click", () => {
    if (!formEdit?.saving) $("edit-dialog").close();
  });
}
$("edit-dialog").addEventListener("cancel", (event) => {
  if (formEdit?.saving) event.preventDefault();
});
$("edit-dialog").addEventListener("close", () => {
  formEdit?.lookup?.abort();
  formEdit = null;
});
editor.cep.addEventListener("input", () => {
  if (!formEdit) return;
  formEdit.lookup?.abort();
  const cep = cepDigits(editor.cep.value);
  const address = cep && cep === formEdit.address?.cep ? formEdit.address : null;
  setEditorGeography(address);
  $("edit-cep-status").textContent = address
    ? "Edite o número e o complemento, se houver."
    : cep ? "Busque o CEP para carregar o endereço."
      : formEdit.record.address ? "O endereço detalhado será removido ao salvar." : "O CEP é opcional.";
});
$("reset-data").addEventListener("click", () => {
  $("reset-dialog").returnValue = "";
  $("reset-dialog").showModal();
});
$("reset-dialog").addEventListener("close", async () => {
  if (!signedIn || $("reset-dialog").returnValue !== "restore") return;
  try {
    updateState(await api("reset", { body: {} }));
    if (!$("report-panel").hidden) {
      reportNotice("Dados de demonstração restaurados.");
      loadReport(1);
      return;
    }
    clearConversation();
    showMessage("assistant", "Dados de demonstração restaurados.", { tone: "success" });
  } catch (error) {
    showError(error);
  }
});
$("suggestions").addEventListener("click", (event) => {
  const button = event.target.closest("[data-command]");
  if (button) sendMessage(button.dataset.command);
});
$("composer").addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(command.value);
});
command.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    $("composer").requestSubmit();
  }
});

if (location.protocol !== "file:") {
  api("state").then((data) => {
    if (!signedIn) setWorkspace(true, data);
  }).catch(() => {
    // A new visitor starts on the landing page.
  });
}
