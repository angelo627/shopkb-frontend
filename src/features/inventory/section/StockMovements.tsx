import { useEffect, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  Search,
  X,
} from "lucide-react";

import { getStockMovements } from "../api/getStockMovements";
import type {
  MovementType,
  StockMovementResponse,
} from "../types/stockMovement";

import { useToast } from "../../../components/feedback/useToast";

export function StockMovements() {
  const { notify } = useToast();

  const [movements, setMovements] = useState<StockMovementResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Search and filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [movementType, setMovementType] = useState<
    MovementType | ""
  >("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch stock movements
  useEffect(() => {
    let ignore = false;

    async function fetchMovements() {
      try {
        setIsLoading(true);

        const response = await getStockMovements({
          page: currentPage,
          limit: 10,
          search: debouncedSearch || undefined,
          movementType: movementType || undefined,
          from: from ? new Date(`${from}T00:00:00`).toISOString() : undefined,
          to: to ? new Date(`${to}T23:59:59.999`).toISOString() : undefined,
        });

        if (!ignore) {
          setMovements(response.items);
          setTotalPages(response.pagination.totalPages);
          setTotalItems(response.pagination.totalItems);
        }
      } catch (error) {
        if (!ignore) {
          notify({
            type: "error",
            message:
              error instanceof Error
                ? error.message
                : "Failed to retrieve stock movements.",
          });
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchMovements();

    return () => {
      ignore = true;
    };
  }, [currentPage, debouncedSearch, movementType, from, to, notify]);

  function formatDate(date: string) {
    return new Date(date).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  function formatReason(reason: string) {
    const labels: Record<string, string> = {
      STOCK_RECEIVED: "Stock Received",
      SALE: "Sale",
      SALE_CANCELLED: "Sale Reversal",
      ADJUSTMENT: "Stock Adjustment",
    };

    return labels[reason] ?? reason;
  }

  return (
    <section className="rounded-xl border border-border bg-surface">
      {/* Header */}
      <div className="border-b border-border p-5">
        <h2 className="text-lg font-semibold text-text-primary">
          Stock Movement History
        </h2>

        <p className="mt-1 text-sm text-text-secondary">
          Track stock received, sold, reversed, and adjusted in your shop.
        </p>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by product name or SKU..."
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-10 text-sm text-text-primary outline-none focus:border-primary"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <select
          value={movementType}
          onChange={(event) => {
            setMovementType(event.target.value as MovementType | "");
            setCurrentPage(1);
          }}
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary sm:w-48"
        >
          <option value="">All Movements</option>
          <option value="IN">Stock In</option>
          <option value="OUT">Stock Out</option>
        </select>

        <input
          type="date"
          value={from}
          max={to || undefined}
          onChange={(event) => {
            setFrom(event.target.value);
            setCurrentPage(1);
          }}
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
          aria-label="Start date"
        />

        <input
          type="date"
          value={to}
          min={from || undefined}
          onChange={(event) => {
            setTo(event.target.value);
            setCurrentPage(1);
          }}
          className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
          aria-label="End date"
        />

        {(from || to) && (
          <button
            type="button"
            onClick={() => {
              setFrom("");
              setTo("");
              setCurrentPage(1);
            }}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-text-secondary transition hover:bg-background hover:text-text-primary"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Movement table */}
      {isLoading ? (
        <div className="flex min-h-52 items-center justify-center">
          <RefreshCw size={20} className="animate-spin text-text-secondary" />
          <span className="ml-2 text-sm text-text-secondary">
            Loading stock movements...
          </span>
        </div>
      ) : movements.length === 0 ? (
        <div className="flex min-h-52 flex-col items-center justify-center px-5 text-center">
          <p className="font-medium text-text-primary">
            No stock movements found
          </p>

          <p className="mt-1 text-sm text-text-secondary">
            Try changing your search or filter.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-background text-text-secondary">
              <tr>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Movement</th>
                <th className="px-5 py-3 font-medium">Reason</th>
                <th className="px-5 py-3 font-medium">Quantity</th>
                <th className="px-5 py-3 font-medium">Performed By</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border">
              {movements.map((movement) => (
                <tr key={movement.id} className="hover:bg-background/50">
                  <td className="whitespace-nowrap px-5 py-4 text-text-secondary">
                    {formatDate(movement.createdAt)}
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-text-primary">
                      {movement.product.name}
                    </p>

                    <p className="mt-0.5 text-xs text-text-secondary">
                      {movement.product.sku}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                        movement.movementType === "IN"
                          ? "bg-green-500/10 text-green-600 dark:text-green-400"
                          : "bg-red-500/10 text-red-600 dark:text-red-400"
                      }`}
                    >
                      {movement.movementType === "IN" ? (
                        <ArrowDownLeft size={13} />
                      ) : (
                        <ArrowUpRight size={13} />
                      )}

                      {movement.movementType === "IN"
                        ? "Stock In"
                        : "Stock Out"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-text-secondary">
                    {formatReason(movement.reason)}
                  </td>

                  <td className="px-5 py-4 font-semibold text-text-primary">
                    {movement.quantity}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-text-secondary">
                    {movement.user.fullName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-secondary">
          Showing {movements.length > 0 ? (currentPage - 1) * 10 + 1 : 0}
          {" - "}
          {Math.min(currentPage * 10, totalItems)} of {totalItems} movements
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage === 1 || isLoading}
            onClick={() => setCurrentPage((page) => page - 1)}
            className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-primary transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          <span className="px-2 text-sm text-text-secondary">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages || isLoading}
            onClick={() => setCurrentPage((page) => page + 1)}
            className="rounded-lg border border-border px-3 py-2 text-sm font-medium text-text-primary transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}