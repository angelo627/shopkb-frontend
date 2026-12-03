import { apiClient } from "../../../lib/api/client";
import type { BusinessDayResponse } from "../types/businessDay.types";

export async function getCurrentBusinessDay(): Promise<BusinessDayResponse> {
  return apiClient<BusinessDayResponse>("/admin/current-business-days", {
    method: "GET",
  });
}
