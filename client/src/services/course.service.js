// client/src/services/course.service.js
import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

/**
 * Get all courses
 * GET /courses
 */
export async function getAllCourses() {
  const res = await apiGET("/courses");
  return res || [];
}

/**
 * Get course by id
 * GET /courses/:id
 */
export async function getCourseById(id) {
  if (!id) throw new Error("Missing course id");
  const res = await apiGET(`/courses/${id}`);
  return res;
}

/**
 * Add a new course
 * POST /courses
 */
export async function addCourse(payload) {
  if (!payload) throw new Error("Missing course payload");
  const res = await apiPOST("/courses", payload);
  return res;
}

/**
 * Update a course
 * PUT /courses/:id
 */
export async function updateCourse(id, payload) {
  if (!id) throw new Error("Missing course id");
  if (!payload) throw new Error("Missing payload");
  const res = await apiPUT(`/courses/${id}`, payload);
  return res;
}

/**
 * Delete a course
 * DELETE /courses/:id
 */
export async function deleteCourse(id) {
  if (!id) throw new Error("Missing course id");
  const res = await apiDELETE(`/courses/${id}`);
  return res;
}
