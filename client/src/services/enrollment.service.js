import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

export function getAllEnrollments() {
  return apiGET("enrollments");
}

export function addEnrollment(data) {
  return apiPOST("enrollments", data);
}

export function updateEnrollment(id, data) {
  return apiPUT(`enrollments/${id}`, data);
}

export function deleteEnrollment(id) {
  return apiDELETE(`enrollments/${id}`);
}
