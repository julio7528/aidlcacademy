import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const defaultStore = join(root, ".local", "data.json");
const model = "deepseek-flash";
const endpoint = "https://api.deepseek.com/chat/completions";
const sessionLifetime = 12 * 60 * 60 * 1000;
const demoRecords = [
  ["demo-1", "PF", "João Martins", "00000000001", "São Paulo", "11900000001", "joao.martins@example.test"],
  ["demo-2", "PF", "João Nogueira", "00000000002", "Curitiba", "41900000002", "joao.nogueira@example.test"],
  ["demo-3", "PF", "Lia Monteiro", "00000000003", "Belo Horizonte", "", "lia.monteiro@example.test"],
  ["demo-4", "PJ", "Ateliê Horizonte Ltda.", "00000000000001", "São Paulo", "", "contato@horizonte.example.test"],
  ["demo-5", "PJ", "Estúdio Ipê Digital", "00000000000002", "Cuiabá", "65900000005", ""],
  ["demo-6", "PJ", "Oficina Vento Norte", "00000000000003", "Recife", "", ""],
].map(([id, type, name, document, city, phone, email]) => ({ id, type, name, document, city, phone, email }));

const customerFields = ["type", "name", "document", "city", "phone", "email"];
const required = ["type", "name", "document"];
const addressDetails = ["cep", "number", "complement"];
const optionalAddressDetails = ["street", "neighborhood"];
const fold = (text) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const digits = (text) => text.replace(/\D/g, "");
const isObject = (value) => value && typeof value === "object" && !Array.isArray(value);
const string = { type: "string" };
const fields = {
  type: { type: "string", enum: ["PF", "PJ"] }, name: string, document: string,
  city: string, phone: string, email: string,
};
const schema = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
const tool = (name, description, parameters) => ({ type: "function", function: { name, description, parameters } });
const addressSchema = schema({
  cep: string, number: string, complement: string, street: string, neighborhood: string,
}, addressDetails);
const fieldsWithAddress = { ...fields, address: addressSchema };
const tools = [
  tool("search_customers", "Busca registros. Use id ou documento exato, ou combine tipo, cidade e parte do nome. Sem filtros lista a base local.", schema({
    id: string, type: fields.type, city: string, name: string, document: string,
  })),
  tool("lookup_cep", "Consulta o CEP brasileiro no ViaCEP e retorna logradouro, bairro, cidade e UF, sem alterar registros.", schema({ cep: string }, ["cep"])),
  tool("create_customer", "Cadastra cliente fictício com cidade ou endereço de um CEP já consultado. No endereço, envie número e complemento explícitos, usando vazio quando não houver.", schema(fieldsWithAddress, required)),
  tool("update_customer", "Altera um único cliente selecionado por busca. Envie só os campos que mudam. Vazio remove telefone ou e-mail.", schema({
    id: string, changes: schema(fieldsWithAddress),
  }, ["id", "changes"])),
  tool("delete_customer", "Exclui um único cliente encontrado em busca inequívoca ou escolhido pelo usuário.", schema({ id: string }, ["id"])),
];

const staticFiles = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/index.html", ["index.html", "text/html; charset=utf-8"]],
  ["/styles.css", ["styles.css", "text/css; charset=utf-8"]],
  ["/script.js", ["script.js", "text/javascript; charset=utf-8"]],
]);

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function ensureFields(value, allowed, mandatory = []) {
  if (!isObject(value) || Object.keys(value).some((key) => !allowed.includes(key)) ||
      mandatory.some((key) => !Object.hasOwn(value, key))) {
    throw new Error("Campos inválidos ou obrigatórios ausentes.");
  }
}

function validateStrings(value) {
  if (!Object.values(value).every((field) => typeof field === "string" && field.length <= 140)) {
    throw new Error("Use campos de texto com até 140 caracteres.");
  }
}

function normalizeCep(cep) {
  if (typeof cep !== "string" || !/^\d{5}-?\d{3}$/.test(cep.trim())) {
    throw new Error("Informe um CEP de 8 dígitos, como 01001-000.");
  }
  return digits(cep);
}

async function lookupCep(cep, addresses, signal, fetchViaCep) {
  const cached = addresses.get(cep);
  if (cached) return cached;
  let data;
  try {
    const response = await fetchViaCep("https://viacep.com.br/ws/" + cep + "/json/", {
      redirect: "error",
      signal: AbortSignal.any([signal, AbortSignal.timeout(7000)]),
    });
    if (!response.ok) throw new Error();
    data = await response.json();
  } catch {
    throw new Error("O ViaCEP não respondeu. Ofereça uma nova tentativa ou a opção de seguir com a cidade, sem endereço.");
  }
  if (data?.erro === true || data?.erro === "true") {
    throw new Error("CEP não encontrado. Confira os dígitos ou informe outro CEP.");
  }
  if (typeof data?.cep !== "string" || digits(data.cep) !== cep ||
      typeof data.localidade !== "string" || !data.localidade.trim() || !/^[A-Z]{2}$/.test(data.uf ?? "")) {
    throw new Error("O ViaCEP retornou dados inesperados. Tente novamente.");
  }
  const clean = (value) => typeof value === "string" ? value.trim().slice(0, 140) : "";
  const address = {
    cep, street: clean(data.logradouro), neighborhood: clean(data.bairro),
    city: clean(data.localidade), state: data.uf,
  };
  addresses.set(cep, address);
  if (addresses.size > 20) addresses.delete(addresses.keys().next().value);
  return address;
}

function validateAddress(value, addresses, current) {
  if (value === undefined) return current;
  if (value === null) return null;
  ensureFields(value, [...addressDetails, ...optionalAddressDetails], addressDetails);
  validateStrings(value);
  const cep = normalizeCep(value.cep);
  const geographic = addresses.get(cep) ?? (cep === current?.cep ? current : undefined);
  if (!geographic) throw new Error("Consulte o CEP antes de salvar o endereço.");
  const { number, complement } = value;
  return {
    cep,
    street: geographic.street || value.street?.trim() || "",
    neighborhood: geographic.neighborhood || value.neighborhood?.trim() || "",
    city: geographic.city,
    state: geographic.state,
    number: number.trim(),
    complement: complement.trim(),
  };
}

function validateRecord(value, records, id, addresses, currentAddress) {
  ensureFields(value, Object.keys(fieldsWithAddress), required);
  const { address: addressInput, ...customer } = value;
  validateStrings(customer);
  const address = validateAddress(addressInput, addresses, currentAddress);
  const { type, name, document, phone = "", email = "" } = customer;
  const city = address?.city ?? customer.city ?? "";
  if (address && customer.city?.trim() && fold(city) !== fold(customer.city.trim())) {
    throw new Error("A cidade informada difere da cidade do CEP. Verifique qual endereço usar.");
  }
  if (!["PF", "PJ"].includes(type)) throw new Error("Informe PF ou PJ.");
  if (![name, city].every((field) => field.trim().length >= 2 && /\p{L}/u.test(field) && !/[<>\r\n]/.test(field))) {
    throw new Error("Informe nome e cidade válidos.");
  }
  const normalizedDocument = digits(document);
  if (!/^[\d.\/\s-]+$/.test(document) || normalizedDocument.length !== (type === "PF" ? 11 : 14) ||
      /^(\d)\1+$/.test(normalizedDocument)) throw new Error("Informe um CPF fictício de 11 ou CNPJ fictício de 14 dígitos conforme o tipo.");
  if (records.some((record) => record.document === normalizedDocument && record.id !== id)) {
    throw new Error("Já existe um cliente com esse documento.");
  }
  if (phone && (!/^[\d()\s-]+$/.test(phone) || ![10, 11].includes(digits(phone).length))) {
    throw new Error("Informe um telefone fictício com DDD ou deixe em branco.");
  }
  if (email && !/^[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+$/.test(email)) {
    throw new Error("Informe um e-mail fictício válido ou deixe em branco.");
  }
  return { id, type, name: name.trim(), document: normalizedDocument, city: city.trim(), phone: digits(phone), email, ...(address ? { address } : {}) };
}

function searchRecords(records, filters, { partialCity = false } = {}) {
  ensureFields(filters, ["id", "name", "document", "city", "type"]);
  validateStrings(filters);
  if (filters.document && ![11, 14].includes(digits(filters.document).length)) {
    throw new Error("Use os 11 dígitos do CPF ou os 14 do CNPJ.");
  }
  if (filters.type && !["PF", "PJ"].includes(filters.type)) throw new Error("Use PF ou PJ.");
  const city = fold(filters.city?.trim() ?? "");
  return records.filter((record) =>
    (!filters.id || record.id === filters.id) &&
    (!filters.name || fold(record.name).includes(fold(filters.name.trim()))) &&
    (!filters.document || record.document === digits(filters.document)) &&
    (!city || (partialCity ? fold(record.city).includes(city) : fold(record.city) === city)) &&
    (!filters.type || record.type === filters.type));
}

function updateCustomer(data, current, changes, addresses) {
  ensureFields(changes, [...customerFields, "address"]);
  if (!Object.keys(changes).length) throw new Error("Informe o campo que será alterado.");
  const { id, address, ...fields } = current;
  if (changes.address) delete fields.city;
  const record = validateRecord({ ...fields, ...changes }, data.customers, id, addresses, address);
  data.customers = data.customers.map((item) => item.id === id ? record : item);
  return record;
}

function customerReport(customers, params) {
  const filters = Object.fromEntries(["name", "type", "city", "document"]
    .map((key) => [key, params.get(key)?.trim() ?? ""]));
  const sorted = searchRecords(customers, filters, { partialCity: true })
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR") || a.document.localeCompare(b.document));
  const pageSize = 25;
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(pages, Math.max(1, Number.parseInt(params.get("page"), 10) || 1));
  return { records: sorted.slice((page - 1) * pageSize, page * pageSize), total: sorted.length, page, pages };
}

async function jsonBody(request, limit = 8192) {
  if (!/^application\/json(?:;|$)/i.test(request.headers["content-type"] ?? "")) {
    throw new RequestError(415, "Envie JSON.");
  }
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size <= limit) chunks.push(chunk);
    else throw new RequestError(413, "Solicitação muito grande.");
  }
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (isObject(value)) return value;
  } catch {
    // Give the same error for malformed JSON and non-object payloads.
  }
  throw new RequestError(400, "JSON inválido.");
}

function publicState(data) {
  const pf = data.customers.filter((record) => record.type === "PF").length;
  return { configured: Boolean(data.deepseekApiKey), model, counts: { total: data.customers.length, pf, pj: data.customers.length - pf } };
}

export function createPrototypeServer({ storePath = defaultStore, fetchProvider = fetch, fetchViaCep = fetch } = {}) {
  const sessions = new Map();
  const store = {
    save(data) {
      mkdirSync(dirname(storePath), { recursive: true });
      const temporary = storePath + ".tmp";
      writeFileSync(temporary, JSON.stringify(data, null, 2) + "\n", { encoding: "utf8", mode: 0o600 });
      renameSync(temporary, storePath);
    },
    read() {
      try {
        const data = JSON.parse(readFileSync(storePath, "utf8"));
        if (!Array.isArray(data.customers) || typeof data.deepseekApiKey !== "string") throw new Error("Invalid store");
        return data;
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        const data = { deepseekApiKey: "", customers: demoRecords };
        this.save(data);
        return data;
      }
    },
  };

  async function runTool(call, turn, addresses, signal) {
    try {
      const { name, arguments: raw } = call.function;
      const args = JSON.parse(raw);
      if (name === "lookup_cep") {
        ensureFields(args, ["cep"], ["cep"]);
        return await lookupCep(normalizeCep(args.cep), addresses, signal, fetchViaCep);
      }
      const data = store.read();
      if (name === "search_customers") {
        const matches = searchRecords(data.customers, args);
        const records = matches.slice(0, 30);
        const filtered = Object.values(args).some((value) => value.trim());
        if (filtered && matches.length > 1) turn.ambiguous = true;
        turn.targetId = matches.length === 1 && filtered ? matches[0].id : null;
        turn.views.push({ kind: "search", records, total: matches.length });
        return { records, total: matches.length };
      }
      if (!["create_customer", "update_customer", "delete_customer"].includes(name)) {
        throw new Error("Ferramenta indisponível.");
      }
      if (turn.editCustomerId && (name !== "update_customer" || args?.id !== turn.editCustomerId)) {
        throw new Error("Esta conversa é destinada à edição do cliente selecionado no relatório.");
      }
      if (turn.changed) throw new Error("Apenas uma alteração pode ser aplicada por mensagem.");
      let view;
      if (name === "create_customer") {
        const record = validateRecord(args, data.customers, randomUUID(), addresses);
        data.customers.push(record);
        view = { kind: "created", records: [record], notice: "Cliente cadastrado." };
      } else {
        const allowed = name === "update_customer" ? ["id", "changes"] : ["id"];
        ensureFields(args, allowed, allowed);
        if (turn.ambiguous) throw new Error("A busca encontrou mais de um cliente. Peça ao usuário para escolher antes de alterar ou excluir.");
        const current = data.customers.find((record) => record.id === args.id);
        if (!current || turn.targetId !== current.id) throw new Error("Busque um único registro nesta operação antes de alterar ou excluir.");
        if (name === "delete_customer") {
          data.customers = data.customers.filter((record) => record.id !== current.id);
          view = { kind: "deleted", records: [], notice: "Cliente excluído: " + current.name + "." };
        } else {
          const record = updateCustomer(data, current, args.changes, addresses);
          view = { kind: "updated", records: [record], notice: "Cliente atualizado." };
        }
      }
      store.save(data);
      turn.changed = true;
      turn.views.push(view);
      return { success: true, notice: view.notice, record: view.records[0] };
    } catch (error) {
      if (error.code) return { error: "Não foi possível acessar o arquivo JSON local." };
      return { error: error instanceof SyntaxError ? "Argumentos inválidos. Tente novamente com JSON válido." : error.message };
    }
  }

  async function askDeepSeek(messages, key, signal) {
    let response;
    try {
      response = await fetchProvider(endpoint, {
        method: "POST", redirect: "error",
        signal: AbortSignal.any([signal, AbortSignal.timeout(35_000)]),
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
        body: JSON.stringify({ model, thinking: { type: "disabled" }, messages, tools, max_tokens: 900, temperature: 0.2 }),
      });
    } catch {
      throw new RequestError(502, "Não foi possível conectar ao DeepSeek. Verifique a rede e tente novamente.");
    }
    const providerErrors = {
      401: "O DeepSeek recusou a chave. Confira a chave em Configurações.",
      402: "A conta DeepSeek não tem saldo disponível.",
      429: "O DeepSeek atingiu o limite de chamadas. Tente novamente em instantes.",
    };
    if (!response.ok) throw new RequestError(502, providerErrors[response.status] ?? "O DeepSeek não respondeu como esperado. Tente novamente.");
    const payload = await response.json();
    const message = payload?.choices?.[0]?.message;
    if (!message || (!message.tool_calls?.length && !message.content?.trim())) {
      throw new RequestError(502, "O DeepSeek retornou uma resposta vazia. Tente novamente.");
    }
    return { role: "assistant", content: message.content ?? null, ...(message.tool_calls?.length ? { tool_calls: message.tool_calls } : {}) };
  }

  async function chat(session, input, signal) {
    const { conversation, message, customerId } = input;
    if (typeof conversation !== "string" || !/^[0-9a-f-]{36}$/i.test(conversation) ||
        typeof message !== "string" || !message.trim() || message.length > 600) {
      throw new RequestError(400, "Informe uma mensagem de até 600 caracteres.");
    }
    const data = store.read();
    if (!data.deepseekApiKey) throw new RequestError(409, "Salve sua chave do DeepSeek em Configurações para conversar.");
    if (session.busy) throw new RequestError(409, "Aguarde a resposta em andamento.");
    const thread = session.chats.get(conversation) ?? { turns: [], addresses: new Map(), editCustomerId: customerId };
    if (customerId !== undefined && thread.editCustomerId !== customerId) {
      throw new RequestError(400, "Inicie outra conversa para editar outro cliente.");
    }
    if (thread.editCustomerId !== undefined && !data.customers.some((record) => record.id === thread.editCustomerId)) {
      throw new RequestError(404, "O cliente selecionado não está mais na base.");
    }
    const activeTurns = thread.turns.slice(-14);
    const instructions = JSON.parse(readFileSync(join(root, "agent-instructions.json"), "utf8"));
    const editContext = thread.editCustomerId
      ? "\nO usuário selecionou o cliente de id " + thread.editCustomerId + " no relatório. Nesta conversa, use search_customers com esse id exato para buscar o registro antes de executar update_customer para ele. Aguarde campos explícitos a alterar. Se o usuário quiser trabalhar com outro cliente ou fazer outra operação, oriente a abrir uma nova conversa."
      : "";
    const system = { role: "system", content: instructions.instructions.join("\n") + editContext };
    const messages = [{ role: "user", content: message.trim() }];
    const turn = { views: [], targetId: null, ambiguous: false, changed: false, editCustomerId: thread.editCustomerId };
    let answer;
    session.busy = true;
    try {
      for (let round = 0; round < 6; round += 1) {
        const response = await askDeepSeek([system, ...activeTurns.flat(), ...messages], data.deepseekApiKey, signal);
        if (signal.aborted || !session.active) throw new RequestError(409, "A conversa foi encerrada.");
        messages.push(response);
        if (!response.tool_calls?.length) {
          answer = response.content;
          break;
        }
        for (const call of response.tool_calls) {
          if (signal.aborted || !session.active) throw new RequestError(409, "A conversa foi encerrada.");
          const result = await runTool(call, turn, thread.addresses, signal);
          messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
        }
      }
      if (!answer) throw new RequestError(502, "O DeepSeek atingiu o limite de operações desta mensagem.");
    } catch (error) {
      if (!turn.changed) throw error;
      answer = "A alteração foi salva. A resposta complementar do DeepSeek ficou indisponível.";
      messages.push({ role: "assistant", content: answer });
    } finally {
      session.busy = false;
    }
    thread.turns = [...activeTurns, messages];
    session.chats.set(conversation, thread);
    if (session.chats.size > 10) session.chats.delete(session.chats.keys().next().value);
    const write = turn.views.find((view) => view.kind !== "search");
    const view = write ?? turn.views.at(-1);
    return { answer, view, ...publicState(store.read()) };
  }

  return createServer(async (request, response) => {
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Content-Security-Policy", "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
    const send = (status, payload) => {
      response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify(payload));
    };
    const method = request.method;
    const host = request.headers.host ?? "";
    if (!/^(?:127\.0\.0\.1|localhost)(?::\d+)?$/i.test(host)) return send(403, { error: "O protótipo aceita apenas conexões locais." });
    if (request.headers.origin && request.headers.origin !== "http://" + host) return send(403, { error: "Origem não permitida." });
    const url = new URL(request.url, "http://" + host);
    const route = url.pathname;
    const file = staticFiles.get(route);
    const abort = new AbortController();
    response.on("close", () => abort.abort());
    try {
      if (file && (method === "GET" || method === "HEAD")) {
        const content = readFileSync(join(root, file[0]));
        response.writeHead(200, { "Content-Type": file[1] });
        return response.end(method === "HEAD" ? undefined : content);
      }
      const token = request.headers.cookie?.match(/(?:^|;\s*)cj_session=([0-9a-f-]+)/i)?.[1];
      for (const [id, session] of sessions) {
        if (session.expires <= Date.now()) {
          session.active = false;
          sessions.delete(id);
        }
      }
      const session = sessions.get(token);
      if (route === "/api/login" && method === "POST") {
        const input = await jsonBody(request);
        if (input.user !== "demo" || input.password !== "cj-demo") throw new RequestError(401, "Credenciais inválidas. Use demo e cj-demo.");
        const state = publicState(store.read());
        if (session) session.active = false;
        sessions.delete(token);
        const id = randomUUID();
        sessions.set(id, { expires: Date.now() + sessionLifetime, active: true, chats: new Map(), formAddresses: new Map(), busy: false });
        response.setHeader("Set-Cookie", "cj_session=" + id + "; HttpOnly; SameSite=Strict; Path=/");
        return send(200, state);
      }
      if (!route.startsWith("/api/")) throw new RequestError(404, "Arquivo não disponível.");
      if (!session) throw new RequestError(401, "Acesse a demonstração para continuar.");
      if (method === "GET" && route === "/api/state") return send(200, publicState(store.read()));
      if (method === "GET" && route === "/api/customers") {
        const { customers } = store.read();
        try {
          return send(200, customerReport(customers, url.searchParams));
        } catch (error) {
          throw new RequestError(400, error.message);
        }
      }
      if (method === "GET" && route === "/api/address") {
        try {
          const cep = normalizeCep(url.searchParams.get("cep"));
          return send(200, await lookupCep(cep, session.formAddresses, abort.signal, fetchViaCep));
        } catch (error) {
          throw new RequestError(422, error.message);
        }
      }
      const edit = route.match(/^\/api\/customers\/([a-zA-Z0-9-]+)$/);
      if (method === "PATCH" && edit) {
        const changes = await jsonBody(request);
        if (!session.active) throw new RequestError(401, "Acesse a demonstração para continuar.");
        const data = store.read();
        const current = data.customers.find((record) => record.id === edit[1]);
        if (!current) throw new RequestError(404, "O cliente selecionado não está mais na base.");
        let record;
        try {
          record = updateCustomer(data, current, changes, session.formAddresses);
        } catch (error) {
          throw new RequestError(422, error.message);
        }
        store.save(data);
        return send(200, { record, ...publicState(data) });
      }
      if (method === "POST" && route === "/api/logout") {
        session.active = false;
        sessions.delete(token);
        response.setHeader("Set-Cookie", "cj_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");
        return send(200, { ok: true });
      }
      if (method === "POST" && route === "/api/config") {
        const { key } = await jsonBody(request);
        if (typeof key !== "string" || !/^(?:sk-[A-Za-z0-9_-]{8,237})?$/.test(key)) {
          throw new RequestError(400, "Informe uma chave DeepSeek válida que comece com sk-.");
        }
        const data = store.read();
        data.deepseekApiKey = key;
        store.save(data);
        return send(200, publicState(data));
      }
      if (method === "POST" && route === "/api/reset") {
        if (session.busy) throw new RequestError(409, "Aguarde a resposta em andamento antes de restaurar a base.");
        const data = store.read();
        data.customers = demoRecords;
        store.save(data);
        session.chats.clear();
        return send(200, publicState(data));
      }
      if (method === "POST" && route === "/api/chat") return send(200, await chat(session, await jsonBody(request), abort.signal));
      throw new RequestError(404, "Ação não disponível.");
    } catch (error) {
      if (response.destroyed) return;
      if (error instanceof RequestError) return send(error.status, { error: error.message });
      return send(500, { error: "O servidor local não conseguiu concluir a operação. Verifique o arquivo de dados e tente novamente." });
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createPrototypeServer().listen(8765, "127.0.0.1", () => {
    console.log("Cadastro de Clientes CJ: http://127.0.0.1:8765");
  });
}
