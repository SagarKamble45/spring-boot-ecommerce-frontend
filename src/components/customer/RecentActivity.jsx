import {
  FiArrowRight,
  FiBox,
  FiCalendar,
  FiClock,
  FiRefreshCw,
  FiShoppingBag,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { formatOrderDateTime } from "../../utils/orderDateTime";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

const getStatusStyle = (status = "") => {
  const value = status.toLowerCase();

  if (value.includes("deliver")) {
    return "bg-emerald-50 text-emerald-700 ring-emerald-200/80";
  }

  if (value.includes("cancel")) {
    return "bg-rose-50 text-rose-600 ring-rose-200/80";
  }

  if (value.includes("pending") || value.includes("process")) {
    return "bg-amber-50 text-amber-700 ring-amber-200/80";
  }

  if (value.includes("ship") || value.includes("accept")) {
    return "bg-blue-50 text-blue-600 ring-blue-200/80";
  }

  return "bg-slate-100 text-slate-700 ring-slate-200/80";
};

const ActivitySkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((item) => (
      <div
        key={item}
        className="flex animate-pulse items-center justify-between gap-4 rounded-2xl border border-blue-100/70 bg-[#F4F7FF]/50 p-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="h-10 w-10 rounded-full bg-blue-100/80" />
          <div className="space-y-2">
            <div className="h-4 w-28 rounded-full bg-slate-200/80" />
            <div className="h-3 w-40 rounded-full bg-slate-100" />
          </div>
        </div>
        <div className="h-6 w-20 rounded-full bg-blue-100/80" />
      </div>
    ))}
  </div>
);

function RecentActivity({
  orders = [],
  loading = false,
  error = null,
  onRetry,
}) {
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
    .slice(0, 5);

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-[#F4F7FF]/70 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100/80 text-blue-600">
            <FiClock size={16} />
          </span>

          <div>
            <h2 className="text-base font-extrabold tracking-tight text-slate-900">
              Recent Activity
            </h2>
            <p className="text-xs text-slate-500">
              Your latest orders and status updates
            </p>
          </div>
        </div>

        <Link
          to="/my-orders"
          className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-2xs transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white"
        >
          <span>All Orders</span>
          <FiArrowRight size={13} />
        </Link>
      </div>

      {/* Body */}
      <div className="p-6">
        {/* Loading */}
        {loading && <ActivitySkeleton />}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-rose-200/80 bg-rose-50/60 p-6 text-center">
            <p className="text-sm font-bold text-rose-700">
              Unable to load recent activity
            </p>
            <p className="mt-1 text-xs text-rose-600">{String(error)}</p>

            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-blue-600 px-5 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 cursor-pointer"
              >
                <FiRefreshCw size={13} />
                <span>Try Again</span>
              </button>
            )}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && recentOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-blue-200 bg-[#F4F7FF]/50 px-6 py-10 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100/80 text-blue-600">
              <FiClock size={22} />
            </div>

            <p className="text-sm font-bold text-slate-900">
              No recent activity yet
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-500">
              Once you place an order, your latest updates will appear here.
            </p>
          </div>
        )}

        {/* Recent Orders Timeline */}
        {!loading && !error && recentOrders.length > 0 && (
          <div className="space-y-3">
            {recentOrders.map((order, index) => {
              const status =
                order.customerOrderStatus ||
                order.orderStatus ||
                "Status unavailable";
              const itemCount = order.orderItems?.length || 0;

              return (
                <div key={order.orderId} className="flex gap-3.5 sm:gap-4">
                  {/* Left Timeline Marker */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-[#F4F7FF] text-blue-600">
                      <FiShoppingBag size={16} />
                    </div>

                    {index !== recentOrders.length - 1 && (
                      <div className="my-1.5 w-0.5 flex-1 rounded-full bg-blue-100/80" />
                    )}
                  </div>

                  {/* Order Tile */}
                  <div className="min-w-0 flex-1 rounded-2xl border border-blue-100/70 bg-[#F4F7FF]/45 p-4 transition-all hover:border-blue-200 hover:bg-[#F4F7FF]/80">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold text-slate-900">
                          Order #{order.orderId}
                        </h3>

                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
                          <FiCalendar size={12} className="text-blue-600" />
                          <span>{formatOrderDateTime(order.orderDate)}</span>
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ring-inset ${getStatusStyle(
                          status
                        )}`}
                      >
                        {status}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-blue-100/60 pt-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-500">
                        <FiBox size={13} className="text-blue-600" />
                        <span>
                          {itemCount} {itemCount === 1 ? "item" : "items"}
                        </span>
                      </span>

                      <span className="text-sm font-extrabold tabular-nums text-slate-900">
                        {formatCurrency(order.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentActivity;