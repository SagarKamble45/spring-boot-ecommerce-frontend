import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

function MyOrdersHeader({ totalOrders }) {
  return (
    <header className="space-y-4">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs text-slate-500"
      >
        <Link to="/" className="transition hover:text-blue-600">
          Home
        </Link>

        <ChevronRight size={13} className="text-slate-400" />

        <Link to="/profile" className="transition hover:text-blue-600">
          My Account
        </Link>

        <ChevronRight size={13} className="text-slate-400" />

        <span className="font-semibold text-slate-900">My Orders</span>
      </nav>

      {/* Page Title (Matches My Profile page hierarchy) */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Orders
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track live shipments, review past purchases, and download order details.
          </p>
        </div>

        {typeof totalOrders === "number" && totalOrders > 0 && (
          <span className="w-fit rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200/70">
            {totalOrders} {totalOrders === 1 ? "Total Order" : "Total Orders"}
          </span>
        )}
      </div>
    </header>
  );
}

export default MyOrdersHeader;