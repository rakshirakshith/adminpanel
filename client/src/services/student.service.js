// client/src/services/student.service.js
import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

const ENDPOINT = "users";

// GET all students
export function getAllStudents() {
  return apiGET(ENDPOINT);
}

// ADD student
export function addStudent(data) {
  return apiPOST(ENDPOINT, data);
}

// UPDATE student
export function updateStudent(id, data) {
  return apiPUT(`${ENDPOINT}/${id}`, data);
}

// DELETE student
export function deleteStudent(id) {
  return apiDELETE(`${ENDPOINT}/${id}`);
}
