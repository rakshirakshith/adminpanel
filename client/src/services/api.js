// client/src/services/api.js
const BASE = "http://localhost:4000";

/**
 * low-level fetch wrapper that returns parsed JSON or throws
 * - automatically prefixes BASE
 * - throws on non-2xx responses with useful message
 */
async function request(path, options = {}) {
  const url = `${BASE}/${path.replace(/^\/+/, "")}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  // try to parse body safely
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (err) {
    // keep raw text if not JSON
    data = text;
  }

  if (!res.ok) {
    const err = new Error(
      data && data.message ? data.message : `Request failed: ${res.status} ${res.statusText}`
    );
    err.status = res.status;
    err.body = data;
    throw err;
  }

  return data;
}

/* helpers for common verbs */
export function apiGET(path) {
  return request(path, { method: "GET" });
}

export function apiPOST(path, body) {
  return request(path, { method: "POST", body: JSON.stringify(body) });
}

export function apiPUT(path, body) {
  return request(path, { method: "PUT", body: JSON.stringify(body) });
}

export function apiPATCH(path, body) {
  return request(path, { method: "PATCH", body: JSON.stringify(body) });
}

export function apiDELETE(path) {
  return request(path, { method: "DELETE" });
}
