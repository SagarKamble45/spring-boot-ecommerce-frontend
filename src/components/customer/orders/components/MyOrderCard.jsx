
import { useState } from "react";
import { Package, ChevronRight, CalendarDays } from "lucide-react";
import {
  formatCurrency,
  getImageUrl,
  getStatusBadgeStyle,
} from "../hook/useOrderDetailsModal";

import { formatOrderDateTime } from "../../../../utils/orderDateTime";

function MyOrderCard({ order, onClick }) {
  const [imageFailed, setImageFailed] = useState(false);

  const orderItems = order?.orderItems || [];
  const firstItem = orderItems[0];
  const remainingItems = Math.max(orderItems.length - 1, 0);

  const status =
    order?.customerOrderStatus || order?.orderStatus || "Pending";

  const imageUrl = getImageUrl(firstItem?.product?.image);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View details for order ${order?.orderId}`}
      className="group w-full rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-600/25 sm:p-5"
    >
      {/* Top Row: Status Pill, Date & Order ID */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${getStatusBadgeStyle(
              status
            )}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {status}
          </span>

          <span className="h-3.5 w-px bg-slate-200" />

          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <CalendarDays size={13} className="text-slate-400" />
            {formatOrderDateTime(order?.orderDate)}
          </span>
        </div>

        <span className="font-mono text-xs font-semibold text-slate-500 group-hover:text-blue-600">
          #{order?.orderId}
        </span>
      </div>

      {/* Middle Row: Product Preview, Summary & Total */}
      <div className="mt-4 flex items-center gap-3.5 sm:gap-4">
        {/* Product Thumbnail */}
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200/70 bg-slate-50 sm:h-18 sm:w-18">
          {imageUrl && !imageFailed ? (
            <img
              src={imageUrl}
              alt={firstItem?.product?.productName || "Product"}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              <Package size={22} />
            </div>
          )}

          {remainingItems > 0 && (
            <span className="absolute bottom-1 right-1 rounded-md bg-slate-900/85 px-1.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs">
              +{remainingItems}
            </span>
          )}
        </div>

        {/* Item Info */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-900 transition-colors group-hover:text-blue-600 sm:text-base">
            {firstItem?.product?.productName || "Order items"}
          </p>

          <p className="mt-0.5 text-xs text-slate-500">
            {remainingItems > 0
              ? `+ ${remainingItems} more ${
                  remainingItems === 1 ? "item" : "items"
                } in this order`
              : `Qty: ${firstItem?.quantity || 1}`}
          </p>

          <p className="mt-2 text-sm font-extrabold text-slate-900">
            {formatCurrency(order?.totalAmount)}
          </p>
        </div>

        {/* Right Action Cue */}
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="hidden text-xs font-semibold text-blue-600 opacity-0 transition-opacity group-hover:opacity-100 sm:inline">
            View details
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
            <ChevronRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </div>
        </div>
      </div>
    </button>
  );
}

export default MyOrderCard;
