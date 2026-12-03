import { apiClient } from "../../../lib/api/client";
import type { BusinessDayResponse } from "../types/businessDay.types";

export async function openBusinessDay(): Promise<BusinessDayResponse> {
  return apiClient<BusinessDayResponse>("/admin/open-business-days", {
    method: "POST",
  });
}
