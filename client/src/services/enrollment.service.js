// client/src/services/enrollment.service.js
import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

/**
 * Get all enrollments (admin)
 */
export async function getAllEnrollments() {
  const res = await apiGET("/enrollments");
  return res || [];
}

/**
 * Get enrollments by student
 * GET /enrollments?studentId=<studentId>
 */
export async function getEnrollmentsByStudent(studentId) {
  if (!studentId) return [];
  const res = await apiGET(`/enrollments?studentId=${encodeURIComponent(studentId)}`);
  return res || [];
}

/**
 * Get single enrollment by id
 */
export async function getEnrollmentById(id) {
  if (!id) throw new Error("Missing enrollment id");
  const res = await apiGET(`/enrollments/${id}`);
  return res;
}

/**
 * Create enrollment
 */
export async function createEnrollment(payload) {
  if (!payload) throw new Error("Missing enrollment payload");
  const res = await apiPOST("/enrollments", payload);
  return res;
}

/**
 * Alias for admin UI
 */
export async function addEnrollment(payload) {
  return createEnrollment(payload);
}

/**
 * Update enrollment
 */
export async function updateEnrollment(id, payload) {
  if (!id) throw new Error("Missing enrollment id");
  if (!payload) throw new Error("Missing payload");
  const res = await apiPUT(`/enrollments/${id}`, payload);
  return res;
}

/**
 * Delete enrollment
 */
export async function deleteEnrollment(id) {
  if (!id) throw new Error("Missing enrollment id");
  const res = await apiDELETE(`/enrollments/${id}`);
  return res;
}
