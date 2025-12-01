import { apiGET } from "./api";

export function getAdminStats() {
  return apiGET("stats");
}
