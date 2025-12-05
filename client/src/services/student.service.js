// client/src/services/student.service.js
import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

/**
 * Get all students
 * GET /users
 */
export async function getAllStudents() {
  const res = await apiGET("/users");
  return res || [];
}

/**
 * Get single student by id
 * json-server supports GET /users/:id (if numeric) or query by _id
 */
export async function getStudentById(id) {
  if (!id) return null;

  // Try direct GET /users/:id first
  try {
    const direct = await apiGET(`/users/${id}`);
    if (direct) return direct;
  } catch (err) {
    // ignore and try query by _id
  }

  const res = await apiGET(`/users?_id=${encodeURIComponent(id)}`);
  if (Array.isArray(res) && res.length > 0) return res[0];
  return null;
}

/**
 * Create student (signup). Returns created record.
 * POST /users
 */
export async function createStudent(payload) {
  if (!payload) throw new Error("Missing student payload");
  // If caller expects string _id like "s123", allow it
  if (!payload._id) {
    // do not force _id; json-server will create numeric id if omitted
  }
  const res = await apiPOST("/users", payload);
  return res;
}

/**
 * Alias for admin UI
 */
export async function addStudent(payload) {
  return createStudent(payload);
}

/**
 * Update student
 * PUT /users/:id
 * If DB uses numeric id, use that; otherwise try to find record by _id first.
 */
export async function updateStudent(id, payload) {
  if (!id) throw new Error("Missing student id");
  if (!payload) throw new Error("Missing payload");

  // Attempt direct PUT to numeric id
  try {
    const direct = await apiPUT(`/users/${id}`, payload);
    return direct;
  } catch (err) {
    // fallback: find by _id and update by numeric id
    const found = await apiGET(`/users?_id=${encodeURIComponent(id)}`);
    if (!Array.isArray(found) || found.length === 0) throw new Error("Student not found");
    const record = found[0];
    const numericId = record.id ?? record._id;
    const res = await apiPUT(`/users/${numericId}`, { ...record, ...payload });
    return res;
  }
}

/**
 * Delete student by id
 */
export async function deleteStudent(id) {
  if (!id) throw new Error("Missing student id");
  // try direct delete
  try {
    const res = await apiDELETE(`/users/${id}`);
    return res;
  } catch (err) {
    // fallback: find by _id
    const found = await apiGET(`/users?_id=${encodeURIComponent(id)}`);
    if (!Array.isArray(found) || found.length === 0) throw new Error("Student not found");
    const record = found[0];
    const numericId = record.id ?? record._id;
    const res = await apiDELETE(`/users/${numericId}`);
    return res;
  }
}
