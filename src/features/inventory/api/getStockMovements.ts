import { apiClient } from "../../../lib/api/client";

import type {
  GetStockMovementsQuery,
  StockMovementListResponse,
} from "../types/stockMovement";

export async function getStockMovements(
  query: GetStockMovementsQuery = {},
): Promise<StockMovementListResponse> {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });

  return apiClient<StockMovementListResponse>(
    `/user/get/stock-movements?${params.toString()}`,
    {
      method: "GET",
    },
  );
}
