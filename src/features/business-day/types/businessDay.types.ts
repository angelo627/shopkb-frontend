export type BusinessDayStatus = "OPEN" | "CLOSED";

export interface BusinessDayResponse {
  id: string;
  businessDate: string;
  status: BusinessDayStatus;
  openedById: string | null;
  closedById: string | null;

  openedBy: {
    id: string;
    fullName: string;
  } | null;

  closedBy: {
    id: string;
    fullName: string;
  } | null;

  openedAt: string;
  closedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
