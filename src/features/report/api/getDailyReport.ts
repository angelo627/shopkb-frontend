import { apiClient } from "../../../lib/api/client";

export interface DailyReportResponse {
  date: string;
  itemsSold: number;
  stockReceived: number;
  activities: number;
  revenue?: number;
}

export async function getDailyReport(): Promise<DailyReportResponse> {
  return apiClient<DailyReportResponse>("/user/reports/daily"); 
}
