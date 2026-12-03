import { useEffect, useState } from "react";
import { getDailyReport } from "../features/report/api/getDailyReport";
import type { DailyReportResponse } from "../features/report/api/getDailyReport";
import { useToast } from "../components/feedback/useToast";
import { Users } from "lucide-react";
import { getProducts } from "../features/products/api/getProducts";
import { BusinessDayStatus } from "../features/business-day/section/BusinessDayStatus";

export function AdminDashboardPage() {
  const { notify } = useToast();

  const [dailyReport, setDailyReport] = useState<DailyReportResponse | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);

  const [totalProducts, setTotalProducts] = useState(0);
  const [isProductsLoading, setIsProductsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function fetchDailyReport() {
      try {
        setIsLoading(true);

        const response = await getDailyReport();

        if (!ignore) {
          setDailyReport(response);
        }
      } catch (error) {
        if (!ignore) {
          notify({
            type: "error",
            message:
              error instanceof Error
                ? error.message
                : "Failed to retrieve dashboard report.",
          });
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchDailyReport();

    return () => {
      ignore = true;
    };
  }, [notify]);

  useEffect(() => {
    let ignore = false;

    async function fetchProductCount() {
      try {
        setIsProductsLoading(true);

        const response = await getProducts({
          page: 1,
          limit: 1,
        });

        if (!ignore) {
          setTotalProducts(response.pagination.totalItems);
        }
      } catch (error) {
        if (!ignore) {
          notify({
            type: "error",
            message:
              error instanceof Error
                ? error.message
                : "Failed to retrieve product count.",
          });
        }
      } finally {
        if (!ignore) {
          setIsProductsLoading(false);
        }
      }
    }

    fetchProductCount();

    return () => {
      ignore = true;
    };
  }, [notify]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">
          Admin Dashboard
        </h1>

        <p className="mt-1 text-sm text-text-secondary">
          Here's an overview of what's happening in your shop.
        </p>
      </div>

      {/* Summary Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Items Sold Today */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-text-secondary">Items Sold Today</p>

              <p className="mt-2 text-2xl font-bold text-text-primary">
                {isLoading
                  ? "..."
                  : (dailyReport?.itemsSold ?? 0).toLocaleString()}
              </p>
            </div>

            <div className="rounded-lg bg-green-50 p-2 text-green-600">
              Sales
            </div>
          </div>

          <p className="mt-4 text-xs text-text-secondary">
            {isLoading
              ? "Loading today's sales..."
              : `${dailyReport?.itemsSold ?? 0} items sold today.`}
          </p>
        </div>

        {/* Stock Items */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-text-secondary">Stock Items</p>

              <p className="mt-2 text-2xl font-bold text-text-primary">
                {isProductsLoading ? "..." : totalProducts.toLocaleString()}
              </p>
            </div>

            <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
              Stock
            </div>
          </div>

          <p className="mt-4 text-xs text-text-secondary">
            Total products registered in your inventory.
          </p>
        </div>

        {/* Finance / Revenue */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-text-secondary">Today's Revenue</p>

              <p className="mt-2 text-2xl font-bold text-text-primary">
                {isLoading
                  ? "..."
                  : `₦${(dailyReport?.revenue ?? 0).toLocaleString("en-NG", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}`}
              </p>
            </div>

            <div className="rounded-lg bg-green-50 p-2 text-green-600">
              Finance
            </div>
          </div>

          <p className="mt-4 text-xs text-text-secondary">
            Total revenue generated from sales today.
          </p>
        </div>

        {/* Users */}
        <div className="rounded-xl border border-border bg-surface p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-text-secondary">User Management</p>

              <p className="mt-2 text-lg font-semibold text-text-primary">
                Coming Soon
              </p>
            </div>

            <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
              <Users size={20} />
            </div>
          </div>

          <p className="mt-4 text-xs text-text-secondary">
            User statistics and team management insights will be available here
            soon.
          </p>
        </div>
      </section>

      <BusinessDayStatus />
    </div>
  );
}
