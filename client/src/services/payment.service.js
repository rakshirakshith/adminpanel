// client/src/services/payment.service.js
import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

/**
 * Get all payments (admin)
 */
export async function getAllPayments() {
  const res = await apiGET("/payments");
  return res || [];
}

/**
 * Get payments by student
 */
export async function getPaymentsByStudent(studentId) {
  if (!studentId) return [];
  const res = await apiGET(`/payments?studentId=${encodeURIComponent(studentId)}`);
  return res || [];
}

/**
 * Get payment by id
 */
export async function getPaymentById(id) {
  if (!id) throw new Error("Missing payment id");
  const res = await apiGET(`/payments/${id}`);
  return res;
}

/**
 * Create payment
 */
export async function createPayment(payload) {
  if (!payload) throw new Error("Missing payment payload");
  const res = await apiPOST("/payments", payload);
  return res;
}

/**
 * Alias for admin UI
 */
export async function addPayment(payload) {
  return createPayment(payload);
}

/**
 * Update payment
 */
export async function updatePayment(id, payload) {
  if (!id) throw new Error("Missing payment id");
  if (!payload) throw new Error("Missing payload");
  const res = await apiPUT(`/payments/${id}`, payload);
  return res;
}

/**
 * Delete payment
 */
export async function deletePayment(id) {
  if (!id) throw new Error("Missing payment id");
  const res = await apiDELETE(`/payments/${id}`);
  return res;
}
