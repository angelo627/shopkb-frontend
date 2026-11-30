import { Clock3, Wallet } from "lucide-react";

export function FinancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary">Finance</h1>

        <p className="mt-1 text-sm text-text-secondary">
          Manage and monitor your shop's financial information.
        </p>
      </div>

      <section className="flex min-h-105 flex-col items-center justify-center rounded-xl border border-border bg-surface px-6 py-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-background">
          <Wallet size={30} className="text-text-secondary" />
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1">
          <Clock3 size={14} className="text-amber-500" />
          <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Coming Soon
          </span>
        </div>

        <h2 className="mt-4 text-xl font-semibold text-text-primary">
          Finance Management
        </h2>

        <p className="mt-2 max-w-md text-sm leading-6 text-text-secondary">
          We're working on bringing financial management to ShopKB. Soon, you'll
          be able to monitor your shop's financial performance and manage
          important financial information from one place.
        </p>
      </section>
    </div>
  );
}
