export type MovementType = "IN" | "OUT";

export type MovementReason =
  | "STOCK_RECEIVED"
  | "SALE"
  | "SALE_CANCELLED"
  | "ADJUSTMENT";

export interface StockMovementResponse {
  id: string;
  productId: string;

  product: {
    id: string;
    name: string;
    sku: string;
  };

  userId: string;

  user: {
    id: string;
    fullName: string;
  };

  businessDayId: string;

  businessDay: {
    id: string;
    businessDate: string;
    status: string;
  };

  movementType: MovementType;
  reason: MovementReason;
  quantity: number;
  notes: string | null;
  createdAt: string;
}

export interface StockMovementPagination {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export interface StockMovementListResponse {
  items: StockMovementResponse[];
  pagination: StockMovementPagination;
}

export interface GetStockMovementsQuery {
  page?: number;
  limit?: number;
  search?: string;
  productId?: string;
  userId?: string;
  businessDayId?: string;
  movementType?: MovementType;
  reason?: MovementReason;
  from?: string;
  to?: string;
}
