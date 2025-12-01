import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

export function getAllPayments() {
  return apiGET("payments");
}

export function addPayment(data) {
  return apiPOST("payments", data);
}

export function updatePayment(id, data) {
  return apiPUT(`payments/${id}`, data);
}

export function deletePayment(id) {
  return apiDELETE(`payments/${id}`);
}
