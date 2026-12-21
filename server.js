const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const rateLimit = require("express-rate-limit");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 10000;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_OWNER = process.env.GITHUB_OWNER || "youcefkharchi2";
const GITHUB_REPO = process.env.GITHUB_REPO || "Dz-Legends-Pizza";
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || "main";
const APP_ORIGIN = process.env.APP_ORIGIN || "*";
const REQUEST_TIMEOUT_MS = 20000;
const CACHE_TTL = 60000;

let stateCache = null;
let cacheTime = 0;
let lastGithubSuccess = null;
let lastGithubError = null;

app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(compression());
app.use(cors({ origin: APP_ORIGIN === "*" ? true : APP_ORIGIN, credentials: true }));
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

app.use((req, res, next) => {
  if (req.path.endsWith(".js") || req.path.endsWith(".css") || req.path.endsWith(".html") || req.path === "/") {
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    res.setHeader("Pragma", "no-cache");
    res.setHeader("Expires", "0");
  }
  next();
});

app.use("/api", rateLimit({ windowMs: 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }));

const DATA_FILES = {
  products: "data/products.json",
  categories: "data/categories.json",
  orders: "data/orders.json",
  expenses: "data/expenses.json",
  employees: "data/employees.json",
  settings: "data/settings.json",
  employeePayments: "data/employeePayments.json",
  stock: "data/stock.json",
  stockMovements: "data/stock-movements.json",
  doughStock: "data/dough-stock.json",
  doughStockMovements: "data/dough-stock-movements.json"
};

function githubHeaders() {
  return {
    Authorization: "token " + GITHUB_TOKEN,
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "DZ-Legends-Pizza-Server",
    "X-GitHub-Api-Version": "2022-11-28"
  };
}

function requireToken() {
  if (!GITHUB_TOKEN) {
    throw new Error("GITHUB_TOKEN is not configured. Configure it in Render Environment Variables.");
  }
}

function githubMessage(status, body) {
  try {
    const parsed = JSON.parse(body);
    return parsed.message || body;
  } catch {
    return body || "";
  }
}

function assertGithubResponse(response, body, context) {
  if (response.ok) return;
  const message = githubMessage(response.status, body);
  if (response.status === 401 || response.status === 403) {
    if (/rate limit/i.test(message)) {
      throw new Error("GitHub API rate limit exceeded. " + message);
    }
    throw new Error("GitHub authentication failed for " + context + ". " + message);
  }
  if (response.status === 404) {
    throw new Error("Central data file not found: " + context);
  }
  throw new Error("GitHub " + context + " failed (" + response.status + "). " + message);
}

async function githubFetch(url, options = {}, context = "GitHub request") {
  requireToken();
  const response = await fetch(url, {
    ...options,
    headers: { ...githubHeaders(), ...(options.headers || {}) },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  const body = await response.text();
  assertGithubResponse(response, body, context);
  return { response, body };
}

async function githubGetFile(filePath) {
  const url = "https://api.github.com/repos/" + GITHUB_OWNER + "/" + GITHUB_REPO + "/contents/" + filePath + "?ref=" + encodeURIComponent(GITHUB_BRANCH);
  const { body } = await githubFetch(url, {}, filePath);
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    throw new Error("Invalid GitHub response for " + filePath);
  }
  if (!payload || typeof payload.content !== "string") {
    throw new Error("GitHub response has no content for " + filePath);
  }
  const content = Buffer.from(payload.content.replace(/\s/g, ""), "base64").toString("utf8");
  try {
    return JSON.parse(content);
  } catch {
    throw new Error("Invalid JSON in central file " + filePath);
  }
}

async function githubPutFile(filePath, data, message, attempt = 0) {
  const url = "https://api.github.com/repos/" + GITHUB_OWNER + "/" + GITHUB_REPO + "/contents/" + filePath;
  let sha = null;
  try {
    const existing = await githubFetch(url + "?ref=" + encodeURIComponent(GITHUB_BRANCH), {}, filePath);
    const payload = JSON.parse(existing.body || "null");
    if (payload && payload.sha) sha = payload.sha;
  } catch (error) {
    if (!/not found/i.test(error.message)) throw error;
  }

  const body = {
    message: message || "Update " + filePath + " via DZ Legends Pizza",
    content: Buffer.from(JSON.stringify(data, null, 2), "utf8").toString("base64"),
    branch: GITHUB_BRANCH
  };
  if (sha) body.sha = sha;

  try {
    const response = await fetch(url, {
      method: "PUT",
      headers: { ...githubHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
    const text = await response.text();
    if (response.status === 409 && attempt === 0) {
      return githubPutFile(filePath, data, message, 1);
    }
    assertGithubResponse(response, text, filePath + " write");
    return JSON.parse(text || "{}");
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      throw new Error("GitHub write timed out for " + filePath);
    }
    throw error;
  }
}

async function saveSectionFiles(sections) {
  for (const key of Object.keys(sections || {})) {
    if (!DATA_FILES[key]) continue;
    await githubPutFile(DATA_FILES[key], sections[key], "Update " + key + " via DZ Legends Pizza");
  }
}

async function readCentralState() {
  requireToken();
  const entries = Object.entries(DATA_FILES);

  const results = await Promise.all(entries.map(async ([key, filePath]) => {
    let data;

    try {
      data = await githubGetFile(filePath);
    } catch (error) {
      const optionalDefaults = {
        employeePayments: [],
        stock: [],
        stockMovements: [],
        doughStock: 0,
        doughStockMovements: []
      };

      if (
        Object.prototype.hasOwnProperty.call(optionalDefaults, key) &&
        /not found/i.test(String(error.message || ""))
      ) {
        data = optionalDefaults[key];
      } else {
        throw error;
      }
    }

    if (data === null || data === undefined) {
      throw new Error("Central data file is empty: " + filePath);
    }

    if (key === "doughStock") {
      if (!Number.isSafeInteger(data) || data < 0) {
        throw new Error("Central dough stock must contain a non-negative integer: " + filePath);
      }
    } else if (key === "settings") {
      if (typeof data !== "object" || data === null || Array.isArray(data)) {
        throw new Error("Central settings file must contain an object: " + filePath);
      }
    } else if (!Array.isArray(data)) {
      throw new Error("Central data file must contain an array: " + filePath);
    }

    return [key, data];
  }));

  const state = {};
  for (const [key, value] of results) state[key] = value;

  stateCache = state;
  cacheTime = Date.now();
  lastGithubSuccess = new Date().toISOString();
  lastGithubError = null;

  return state;
}

function validateSection(key, value) {
  if (key === "settings") {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("settings must be an object");
    }
    return;
  }

  if (key === "doughStock") {
    if (!Number.isSafeInteger(value) || value < 0) {
      throw new Error("doughStock must be a non-negative integer");
    }
    return;
  }

  if (!Array.isArray(value)) {
    throw new Error(key + " must be an array");
  }
}

const crypto = require("crypto");
const sessions = new Map();
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;

function hashPasswordPBKDF2(password, saltBase64) {
  const salt = Buffer.from(saltBase64, "base64");
  const bits = crypto.pbkdf2Sync(String(password), salt, 120000, 32, "sha256");
  return bits.toString("base64");
}

function safeEqual(a, b) {
  const aa = Buffer.from(String(a || ""));
  const bb = Buffer.from(String(b || ""));
  if (aa.length !== bb.length) return false;
  return crypto.timingSafeEqual(aa, bb);
}

function roleName(user) {
  return String(user?.role || "").trim().toLowerCase();
}

function isSuperAdmin(user) {
  const r = roleName(user);
  return r === "super admin" || r === "super administrateur" || r === "superadmin" || r === "super-administrateur" || r === "administrator" || r === "administrateur" || r === "admin";
}

function isAdmin(user) {
  const r = roleName(user);
  return isSuperAdmin(user) || r === "administrator" || r === "administrateur" || r === "admin";
}

function userPermissions(user) {
  return Array.isArray(user?.permissions) ? user.permissions : [];
}

function userActions(user) {
  return user?.actions && typeof user.actions === "object" ? user.actions : {};
}

function authToken(req) {
  const header = String(req.headers.authorization || "");
  if (header.toLowerCase().startsWith("bearer ")) return header.slice(7).trim();
  return String(req.headers["x-session-token"] || "").trim();
}

function getSession(req) {
  const token = authToken(req);
  if (!token) return null;

  const session = sessions.get(token);
  if (!session) return null;

  if (session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }

  session.expiresAt = Date.now() + SESSION_TTL_MS;
  return session;
}

function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, passwordSalt, ...safe } = user;
  return safe;
}

async function loadUsers() {
  if (stateCache && Array.isArray(stateCache.employees)) return stateCache.employees;
  const state = await readCentralState();
  return Array.isArray(state.employees) ? state.employees : [];
}

function canWriteSections(user, keys) {
  if (!user || user.active === false) return "Authentication required";
  if (isSuperAdmin(user)) return null;

  for (const key of keys) {
    if (key === "settings") {
      if (!isAdmin(user)) return "Only Super Admin can modify global settings";
    } else if (key === "employees") {
      if (!(userActions(user).edit || userActions(user).add || userActions(user).delete || isAdmin(user))) return "Missing employee management permission";
    } else if (key === "employeePayments") {
      if (!(isAdmin(user) || userActions(user).add || userActions(user).edit || userActions(user).delete || userActions(user).financial)) return "Missing employee payment permission";
    } else if (key === "products" || key === "categories") {
      if (!(userActions(user).add || userActions(user).edit || userActions(user).delete || isAdmin(user))) return "Missing catalog permission";
    } else if (key === "orders") {
      if (!(userActions(user).completeSales || userActions(user).cancelOrders || userActions(user).add || userActions(user).edit || isAdmin(user))) return "Missing order permission";
    } else if (key === "expenses") {
      if (!(userActions(user).add || userActions(user).edit || userActions(user).delete || userActions(user).financial || isAdmin(user))) return "Missing expense permission";
    } else {
      if (!isAdmin(user)) return "Missing permission";
    }
  }

  return null;
}

function validateEmployeeWrite(currentUser, nextEmployees, prevEmployees) {
  if (isSuperAdmin(currentUser)) return null;

  const prev = Array.isArray(prevEmployees) ? prevEmployees : [];
  const next = Array.isArray(nextEmployees) ? nextEmployees : [];

  if (!isAdmin(currentUser)) return "Only administrators can modify employees";

  for (const emp of next) {
    if (isSuperAdmin(emp)) return "Only Super Admin can assign Super Admin role";
  }

  for (const emp of prev) {
    if (isSuperAdmin(emp)) {
      const updated = next.find(x => x.id === emp.id);
      if (!updated || JSON.stringify(updated) !== JSON.stringify(emp)) {
        return "Only Super Admin can modify a Super Admin account";
      }
    }
  }

  return null;
}

function validateSettingsWrite(currentUser, nextSettings, prevSettings) {
  if (isSuperAdmin(currentUser)) return null;

  const prev = prevSettings && typeof prevSettings === "object" ? prevSettings : {};
  const next = nextSettings && typeof nextSettings === "object" ? nextSettings : {};
  const allowed = new Set(["name", "address", "phone", "theme", "deliveryFee"]);

  for (const key of Object.keys(next)) {
    if (allowed.has(key)) continue;
    if (JSON.stringify(next[key]) !== JSON.stringify(prev[key])) {
      return "Only Super Admin can modify customization settings";
    }
  }

  for (const key of Object.keys(prev)) {
    if (!(key in next) && !allowed.has(key)) {
      return "Only Super Admin can modify customization settings";
    }
  }
    return null;
}

app.get("/api/health", (_req, res) => {
  const configured = Boolean(GITHUB_TOKEN);
  const healthy = configured && !lastGithubError;
  res.status(healthy ? 200 : 503).json({
    ok: healthy,
    service: "DZ Legends Pizza",
    github: configured ? (lastGithubError ? "error" : "connected") : "not-configured",
    tokenConfigured: configured,
    owner: GITHUB_OWNER,
    repo: GITHUB_REPO,
    branch: GITHUB_BRANCH,
    authRequired: false,
    lastSyncAt: lastGithubSuccess,
    lastError: lastGithubError
  });
});

app.post("/api/login", async (_req, res) => {
  // Login removed: app runs without authentication.
  return res.json({ ok: true, token: "", user: null, authDisabled: true });
});

app.get("/api/me", async (_req, res) => {
  return res.json({ ok: true, user: null, authDisabled: true });
});

app.post("/api/logout", (_req, res) => {
  return res.json({ ok: true, authDisabled: true });
});

function inScope(dateValue, body) {
  const d = String(dateValue || "").slice(0, 10);
  if (!d) return false;
  if (body.scope === "today") return d === String(body.today || "").slice(0, 10);
  if (body.scope === "month") {
    const m = String(body.month || "").slice(0, 7);
    return !!m && d.slice(0, 7) === m;
  }
  if (body.scope === "range") {
    const from = String(body.dateFrom || "").slice(0, 10);
    const to = String(body.dateTo || "").slice(0, 10);
    return !!from && !!to && d >= from && d <= to;
  }
  if (body.scope === "all") return true;
  return false;
}

app.post("/api/reset-data", async (req, res) => {
  try {
    requireToken();
    // Authentication removed by explicit owner request. Reset safeguards remain below.
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const scope = String(body.scope || "");
    const allowed = ["orders", "expenses", "employeePayments", "stock", "stockMovements", "categories", "products"];
    const categories = Array.isArray(body.categories) ? body.categories.filter(c => allowed.includes(c)) : [];
    const confirmText = String(body.confirmText || "").trim();

    if (!["today", "range", "month", "all"].includes(scope)) return res.status(400).json({ ok: false, error: "Invalid scope" });
    if (!categories.length) return res.status(400).json({ ok: false, error: "No categories selected" });
    if (confirmText !== "DELETE") return res.status(400).json({ ok: false, error: "Confirmation DELETE required" });
    if (scope === "range" && (!String(body.dateFrom||"").slice(0,10) || !String(body.dateTo||"").slice(0,10))) return res.status(400).json({ ok: false, error: "Date range required" });
    if (scope === "month" && !String(body.month||"").slice(0,7)) return res.status(400).json({ ok: false, error: "Month required" });
    if (scope === "today" && !String(body.today||"").slice(0,10)) return res.status(400).json({ ok: false, error: "Today date required" });

    const state = await readCentralState();
    const next = {};
    const summary = {};

    if (categories.includes("orders")) {
      const before = Array.isArray(state.orders) ? state.orders : [];
      const keep = before.filter(o => !inScope(o.date, body));
      next.orders = keep;
      summary.orders = { before: before.length, deleted: before.length - keep.length, after: keep.length };
    }

    if (categories.includes("expenses")) {
      const before = Array.isArray(state.expenses) ? state.expenses : [];
      const keep = before.filter(o => !inScope(o.date, body));
      next.expenses = keep;
      summary.expenses = { before: before.length, deleted: before.length - keep.length, after: keep.length };
    }

    if (categories.includes("employeePayments")) {
      const before = Array.isArray(state.employeePayments) ? state.employeePayments : [];
      const keep = before.filter(o => !inScope(o.paymentDate || o.workDate || o.date, body));
      next.employeePayments = keep;
      summary.employeePayments = { before: before.length, deleted: before.length - keep.length, after: keep.length };
    }

    if (categories.includes("stock")) {
      const before = Array.isArray(state.stock) ? state.stock : [];
      const keep = scope === "all" ? [] : before;
      next.stock = keep;
      summary.stock = { before: before.length, deleted: before.length - keep.length, after: keep.length, note: scope === "all" ? "reset" : "kept (no date scope)" };
    }

    if (categories.includes("stockMovements")) {
      const before = Array.isArray(state.stockMovements) ? state.stockMovements : [];
      const keep = before.filter(o => !inScope(o.date || o.createdAt || (o.at ? String(o.at).slice(0,10) : ""), body));
      next.stockMovements = keep;
      summary.stockMovements = { before: before.length, deleted: before.length - keep.length, after: keep.length };
    }

    if (categories.includes("categories")) {
      const before = Array.isArray(state.categories) ? state.categories : [];
      const delIds = new Set(Array.isArray(body.categoryIds) ? body.categoryIds.map(String) : []);
      const keep = delIds.size ? before.filter(c => !delIds.has(String(c.id))) : [];
      const deletedNames = new Set(before.filter(c => !keep.includes(c)).map(c => String(c.name || "")));
      next.categories = keep;
      next.products = Array.isArray(state.products) ? state.products.map(p => (deletedNames.has(String(p.category || "")) ? { ...p, category: "Sans catégorie" } : { ...p })) : [];
      summary.categories = { before: before.length, deleted: before.length - keep.length, after: keep.length };
    }

    if (categories.includes("products")) {
      const before = Array.isArray(state.products) ? state.products : [];
      next.products = [];
      summary.products = { before: before.length, deleted: before.length, after: 0 };
    }

    // Never touch products/categories/employees/settings business config except audit log.
    const settings = state.settings && typeof state.settings === "object" ? { ...state.settings } : {};
    const audit = Array.isArray(settings.dataAudit) ? settings.dataAudit.slice() : [];

    audit.unshift({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      at: new Date().toISOString(),
      by: { id: "__local_owner__", name: "DZ Legends", username: "local", role: "Super Admin" },
      scope, categories, dateFrom: body.dateFrom || "", dateTo: body.dateTo || "", month: body.month || "", today: body.today || "",
      summary
    });

    settings.dataAudit = audit.slice(0, 100);
    next.settings = settings;

    const keys = Object.keys(next);
    for (const key of keys) validateSection(key, next[key]);

    for (const key of keys) {
      await githubPutFile(DATA_FILES[key], next[key], "Reset " + key + " via DZ Legends Pizza");
    }

    if (stateCache) {
      for (const key of keys) stateCache[key] = next[key];
      cacheTime = Date.now();
    }

    lastGithubSuccess = new Date().toISOString();
    lastGithubError = null;

    return res.json({ ok: true, updated: keys, summary, updatedAt: lastGithubSuccess });
  } catch (error) {
    console.error("POST /api/reset-data failed:", error.message);
    return res.status(500).json({ ok: false, error: error.message || "Reset failed" });
  }
});

app.get("/api/state", async (_req, res) => {
  const now = Date.now();

  if (stateCache && (now - cacheTime) < CACHE_TTL && !lastGithubError) {
    return res.json({ ok: true, state: stateCache, cached: true, stale: false, syncedAt: lastGithubSuccess });
  }

  try {
    const state = await readCentralState();
    return res.json({ ok: true, state, cached: false, stale: false, syncedAt: lastGithubSuccess });
  } catch (error) {
    lastGithubError = error.message;
    console.error("GET /api/state failed:", error.message);

    if (stateCache) {
      return res.json({
        ok: true,
        state: stateCache,
        cached: true,
        stale: true,
        syncedAt: lastGithubSuccess,
        warning: error.message
      });
    }

    return res.status(503).json({ ok: false, error: error.message });
  }
});

app.put("/api/state", async (req, res) => {
  try {
    requireToken();

    // Authentication removed by explicit owner request. Normal operations work without login.
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ ok: false, error: "Invalid state payload" });
    }

    const sections = req.body.sections && typeof req.body.sections === "object" && !Array.isArray(req.body.sections)
      ? req.body.sections
      : req.body;

    const keys = Object.keys(sections).filter(key => Object.prototype.hasOwnProperty.call(DATA_FILES, key));

    if (!keys.length) {
      return res.status(400).json({ ok: false, error: "No known data section was provided" });
    }

    for (const key of keys) validateSection(key, sections[key]);

    const results = {};

    for (const key of keys) {
      const filePath = DATA_FILES[key];
      results[key] = await githubPutFile(filePath, sections[key], "Update " + key + " via DZ Legends Pizza");
      console.log("Updated central file:", filePath);
    }

    if (stateCache) {
      for (const key of keys) stateCache[key] = sections[key];
      cacheTime = Date.now();
    }

    lastGithubError = null;
    return res.json({ ok: true, updated: keys, updatedAt: new Date().toISOString(), results });
  } catch (error) {
    console.error("PUT /api/state failed:", error.message);
    return res.status(502).json({ ok: false, error: error.message });
  }
});

// ---- Ticket numbering (central, persistent) ----
let ticketQueue = Promise.resolve();

function withTicketLock(fn) {
  const run = ticketQueue.then(fn, fn);
  ticketQueue = run.catch(() => {});
  return run;
}

function normalizeTicketNumber(v) {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
}

function nextTicketFromState(state) {
  const settings = state && typeof state.settings === "object" && state.settings ? state.settings : {};
  const orders = Array.isArray(state?.orders) ? state.orders : [];
  const used = new Set();

  for (const o of orders) {
    const n = normalizeTicketNumber(o?.ticketNumber);
    if (n) used.add(n);
  }

  let candidate = normalizeTicketNumber(settings.nextTicketNumber) || 1;
  if (candidate < 1) candidate = 1;
  while (used.has(candidate)) candidate++;

  return candidate;
}

function normalizeIncomingOrder(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new Error("Invalid order payload");

  const o = { ...raw };

  if (!o.id) o.id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);

  // never trust client ticketNumber
  delete o.ticketNumber;

  if (!Array.isArray(o.items)) o.items = [];

  o.items = o.items.map(it => ({
    ...(it && typeof it === "object" ? it : {}),
    qty: Math.max(1, Number(it?.qty || 1)),
    price: Number(it?.price || 0),
    cost: Number(it?.cost || 0)
  }));

  o.total = Number(o.total || 0);
  o.deliveryFee = Number(o.deliveryFee || 0);
  o.productProfit = Number(o.productProfit || 0);
  o.status = String(o.status || "Actif");
  o.date = o.date ? String(o.date) : new Date().toISOString();
  o.customerPhone = String(o.customerPhone || "").trim();

  return o;
}

app.post("/api/orders/create", async (req, res) => {
  try {
    requireToken();

    const incoming = normalizeIncomingOrder(req.body?.order ?? req.body);

    const result = await withTicketLock(async () => {
      const state = await readCentralState();
      const orders = Array.isArray(state.orders) ? state.orders.slice() : [];

      const existing = orders.find(o => o && o.id === incoming.id);
      if (existing) {
        return { order: existing, created: false, nextTicketNumber: nextTicketFromState(state) };
      }

      const ticketNumber = nextTicketFromState(state);
      const order = { ...incoming, ticketNumber };
      const nextOrders = [order, ...orders];

      validateSection("orders", nextOrders);

      const settings = state && typeof state.settings === "object" && state.settings
        ? { ...state.settings }
        : {};

      settings.nextTicketNumber = ticketNumber + 1;
      validateSection("settings", settings);

      await saveSectionFiles({ orders: nextOrders, settings });

      if (stateCache) {
        stateCache = { ...(stateCache || {}), orders: nextOrders, settings };
      } else {
        stateCache = { ...state, orders: nextOrders, settings };
      }

      cacheTime = Date.now();
      lastGithubError = null;

      return { order, created: true, nextTicketNumber: settings.nextTicketNumber };
    });

    return res.json({ ok: true, ...result });
  } catch (error) {
    console.error("POST /api/orders/create failed:", error.message);
    return res.status(400).json({ ok: false, error: error.message || "Unable to create order" });
  }
});

app.post("/api/ticket-number/reset", async (req, res) => {
  try {
    requireToken();

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const confirmText = String(body.confirmText || "").trim();

    if (confirmText !== "RESET TICKETS") {
      return res.status(400).json({ ok: false, error: "Confirmation invalide. Tapez RESET TICKETS." });
    }

    const result = await withTicketLock(async () => {
      const state = await readCentralState();
      const settings = state && typeof state.settings === "object" && state.settings ? { ...state.settings } : {};
      const orders = Array.isArray(state?.orders) ? state.orders : [];
      const used = new Set();

      for (const o of orders) {
        const n = normalizeTicketNumber(o?.ticketNumber);
        if (n) used.add(n);
      }

      let next = 1;
      while (used.has(next)) next++;

      settings.nextTicketNumber = next;
      validateSection("settings", settings);

      await saveSectionFiles({ settings });

      if (stateCache) stateCache = { ...(stateCache || {}), settings };
      else stateCache = { ...state, settings };

      cacheTime = Date.now();
      lastGithubError = null;

      return { nextTicketNumber: next, requested: 1, adjustedBecauseExisting: next !== 1 };
    });

    return res.json({ ok: true, ...result });
  } catch (error) {
    console.error("POST /api/ticket-number/reset failed:", error.message);
    return res.status(400).json({ ok: false, error: error.message || "Unable to reset ticket number" });
  }
});

app.get("/api/uploads/:id", (_req, res) => {
  res.status(404).json({ ok: false, error: "Upload not found" });
});

app.use(express.static(path.join(__dirname, "site"), {
  extensions: ["html"],
  index: "index.html"
}));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "site", "index.html"));
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({
    ok: false,
    error: "Internal server error"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("DZ Legends Pizza server running on port " + PORT);
  console.log("Central storage: " + GITHUB_OWNER + "/" + GITHUB_REPO + " (" + GITHUB_BRANCH + ")");
  console.log("GitHub token: " + (GITHUB_TOKEN ? "configured" : "MISSING - set GITHUB_TOKEN in Render Environment Variables"));
});
