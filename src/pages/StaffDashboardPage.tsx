import { Clock } from "lucide-react";

export function StaffDashboardPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
          <Clock className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mt-6 text-2xl font-bold text-text-primary">
          Staff Dashboard
        </h1>

        <p className="mt-3 text-sm leading-6 text-text-secondary">
          We're working on something useful. The Staff Dashboard is currently
          under development and will be available soon.
        </p>

        <div className="mt-6 inline-flex items-center rounded-full bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-600">
          Coming Soon
        </div>
      </div>
    </div>
  );
}
