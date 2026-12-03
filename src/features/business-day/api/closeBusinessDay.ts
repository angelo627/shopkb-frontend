import { apiClient } from "../../../lib/api/client";
import type { BusinessDayResponse } from "../types/businessDay.types";

export async function closeBusinessDay(): Promise<BusinessDayResponse> {
  return apiClient<BusinessDayResponse>("/admin/close-business-days", {
    method: "POST",
  });
}
