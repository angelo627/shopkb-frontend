import { useEffect, useState } from "react";
import { CalendarDays, Clock, UserRound, Play } from "lucide-react";

import { ApiError } from "../../../lib/api/client";
import { useToast } from "../../../components/feedback/useToast";

import { getCurrentBusinessDay } from "../api/getCurrentBusinessDay";
import { openBusinessDay } from "../api/openBusinessDay";

import type { BusinessDayResponse } from "../types/businessDay.types";

import { CloseBusinessDay } from "./CloseBusinessDay";

export function BusinessDayStatus() {
  const { notify } = useToast();

  const [businessDay, setBusinessDay] = useState<BusinessDayResponse | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [showCloseModal, setShowCloseModal] = useState(false);


  useEffect(() => {
    let ignore = false;

    getCurrentBusinessDay()
      .then((result) => {
        if (ignore) return;

        setBusinessDay(result);
        setIsOpen(true);
      })
      .catch((error) => {
        if (ignore) return;

        if (error instanceof ApiError && error.statusCode === 404) {
          setBusinessDay(null);
          setIsOpen(false);
        } else {
          notify({
            type: "error",
            message: "Unable to retrieve business day status.",
          });
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
    }, [notify]);

  async function handleOpenBusinessDay() {
    try {
      setIsOpening(true);

      const result = await openBusinessDay();

      setBusinessDay(result);
      setIsOpen(true);

      notify({
        type: "success",
        message: "Business day opened successfully.",
      });
    } catch (error) {
      notify({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to open business day.",
      });
    } finally {
      setIsOpening(false);
    }
  }

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const formatTime = (date: string) =>
    new Date(date).toLocaleTimeString("en-NG", {
      hour: "2-digit",
      minute: "2-digit",
    });

  if (isLoading) {
    return (
      <div className="rounded-xl border border-border bg-surface p-5">
        <p className="text-sm text-text-secondary">
          Loading business day status...
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-text-primary">
              Business Day
            </h3>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isOpen
                  ? "bg-green-500/10 text-green-600"
                  : "bg-amber-500/10 text-amber-600"
              }`}
            >
              {isOpen ? "OPEN" : "CLOSED"}
            </span>
          </div>

          <p className="mt-1 text-sm text-text-secondary">
            {isOpen
              ? "Your shop is currently operating."
              : "No business day is currently active."}
          </p>
        </div>

        {isOpen ? (
          <button
            type="button"
            onClick={() => setShowCloseModal(true)}
            className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Close Business Day
          </button>
        ) : (
          <button
            type="button"
            onClick={handleOpenBusinessDay}
            disabled={isOpening}
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Play className="h-4 w-4" />
            {isOpening ? "Opening..." : "Open Business Day"}
          </button>
        )}
      </div>

      {isOpen && businessDay && (
        <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <CalendarDays className="h-5 w-5 text-text-secondary" />

            <div>
              <p className="text-xs text-text-secondary">Business Date</p>
              <p className="text-sm font-medium text-text-primary">
                {formatDate(businessDay.businessDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <UserRound className="h-5 w-5 text-text-secondary" />

            <div>
              <p className="text-xs text-text-secondary">Opened By</p>
              <p className="text-sm font-medium text-text-primary">
                {businessDay.openedBy?.fullName ?? "Unknown"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-text-secondary" />

            <div>
              <p className="text-xs text-text-secondary">Opening Time</p>
              <p className="text-sm font-medium text-text-primary">
                {formatTime(businessDay.openedAt)}
              </p>
            </div>
          </div>
        </div>
      )}

      {showCloseModal && (
        <CloseBusinessDay
          onClose={() => setShowCloseModal(false)}
          onSuccess={() => {
            setBusinessDay(null);
            setIsOpen(false);
          }}
        />
      )}
    </div>
  );
}
