import { useAuth } from "../../features/auth/useAuth";

import { AdminInventoryContent } from "./AdminInventoryContent";
import { StaffInventoryContent } from "./StaffInventoryContent";

export function InventoryPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-primary">
          Inventory / Stock
        </h1>

        <p className="mt-1 text-sm text-text-secondary">
          Manage and monitor your shop inventory.
        </p>
      </div>

      {user?.role === "STAFF" ? (
        <StaffInventoryContent />
      ) : (
        <AdminInventoryContent />
      )}
    </div>
  );
}
