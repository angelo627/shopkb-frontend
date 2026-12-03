import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";

import { closeBusinessDay } from "../api/closeBusinessDay";
import { useToast } from "../../../components/feedback/useToast";

interface CloseBusinessDayProps {
  onSuccess: () => void;
  onClose: () => void;
}

export function CloseBusinessDay({
  onSuccess,
  onClose,
}: CloseBusinessDayProps) {
  const { notify } = useToast();
  const [isClosing, setIsClosing] = useState(false);

  async function handleCloseBusinessDay() {
    setIsClosing(true);

    try {
      await closeBusinessDay();

      notify({
        type: "success",
        message: "Business day closed successfully.",
      });

      onClose();
      onSuccess();
    } catch (error) {
      notify({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to close business day.",
      });
    } finally {
      setIsClosing(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (!isClosing && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="close-business-day-title"
        aria-describedby="close-business-day-description"
        className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2
            id="close-business-day-title"
            className="text-lg font-semibold text-text-primary"
          >
            Close Business Day
          </h2>

          <button
            type="button"
            disabled={isClosing}
            onClick={onClose}
            aria-label="Close confirmation"
            className="rounded-lg p-2 text-text-secondary transition hover:bg-background hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <p
          id="close-business-day-description"
          className="mt-3 text-sm text-text-secondary"
        >
          Are you sure you want to close the current business day?
        </p>

        <div className="mt-4 flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3">
          <AlertTriangle
            size={18}
            className="mt-0.5 shrink-0 text-amber-500"
          />

          <p className="text-sm text-text-secondary">
            Closing this business day will end the current business session.
            You may not be able to reopen another business day on the same
            day. Make sure all your daily operations are completed before proceeding.
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isClosing}
            onClick={onClose}
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-primary transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isClosing}
            onClick={handleCloseBusinessDay}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isClosing ? "Closing..." : "Close Business Day"}
          </button>
        </div>
      </div>
    </div>
  );
}