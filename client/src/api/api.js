// client/src/services/api.js

export const API_BASE_URL = "http://localhost:4000";   // mock json-server

export async function apiGET(endpoint) {
  const res = await fetch(`${API_BASE_URL}/${endpoint}`);
  if (!res.ok) throw new Error(`GET ${endpoint} failed`);
  return res.json();
}

export async function apiPOST(endpoint, data) {
  const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`POST ${endpoint} failed`);
  return res.json();
}

export async function apiPUT(endpoint, data) {
  const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`PUT ${endpoint} failed`);
  return res.json();
}

export async function apiDELETE(endpoint) {
  const res = await fetch(`${API_BASE_URL}/${endpoint}`, { method: "DELETE" });
  if (!res.ok) throw new Error(`DELETE ${endpoint} failed`);
  return res.json();
}
