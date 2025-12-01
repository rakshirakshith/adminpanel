import { apiGET, apiPOST, apiPUT, apiDELETE } from "./api";

export function getAllCourses() {
  return apiGET("courses");
}

export function addCourse(data) {
  return apiPOST("courses", data);
}

export function updateCourse(id, data) {
  return apiPUT(`courses/${id}`, data);
}

export function deleteCourse(id) {
  return apiDELETE(`courses/${id}`);
}
