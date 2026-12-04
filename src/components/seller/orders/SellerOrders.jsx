
import { RefreshCw, Package, Eye } from "lucide-react";

import FeatureError from "../../admin/shared/FeatureError";
import OrdersPagination from "../../admin/orders/OrdersPagination";

import useSellerOrders from "../hooks/useSellerOrders";
import SellerOrderDetailsModal from "./components/SellerOrderDetailsModal";

import { formatOrderDateTime } from "../../../utils/orderDateTime";

// Only allow the next valid fulfillment status.
const NEXT_STATUS = {
  PENDING: "PROCESSING",
  PROCESSING: "SHIPPED",
  SHIPPED: "DELIVERED",
};

const STATUS_LABELS = {
  ORDER_ACCEPTED: "Order Accepted",
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const getStatusStyle = (status) => {
  const styles = {
    ORDER_ACCEPTED: "bg-blue-50 text-blue-700 ring-1 ring-blue-100",
    PENDING: "bg-amber-50 text-amber-700 ring-1 ring-amber-100",
    PROCESSING: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100",
    SHIPPED: "bg-purple-50 text-purple-700 ring-1 ring-purple-100",
    DELIVERED: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100",
    CANCELLED: "bg-red-50 text-red-700 ring-1 ring-red-100",
  };

  return styles[status] || "bg-slate-100 text-slate-600";
};

const formatAmount = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

function SellerOrders() {
  const {
    sellerOrders,
    sellerOrdersLoading,
    sellerOrdersError,
    sellerOrderStatusUpdating,

    sellerOrderDetails,
    sellerOrderDetailsLoading,
    sellerOrderDetailsError,
    showOrderDetails,

    page,
    totalCount,
    totalPages,
    rangeStart,
    rangeEnd,
    pageNumbers,

    refresh,
    handlePageChange,
    handleViewOrder,
    handleCloseOrderDetails,
    handleStatusUpdate,
  } = useSellerOrders();

  const showSkeleton =
    sellerOrdersLoading && sellerOrders.length === 0;

  const dimmed =
    sellerOrdersLoading && sellerOrders.length > 0;

  return (
    <div className="space-y-5">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              My Orders
            </h1>

            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              {totalCount} items
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Manage customer orders and track product fulfillment.
          </p>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={sellerOrdersLoading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              sellerOrdersLoading ? "animate-spin" : ""
            }`}
          />
          Refresh
        </button>
      </div>

      {/* API error */}
      {sellerOrdersError && (
        <FeatureError
          title="Unable to load seller orders"
          message={String(sellerOrdersError)}
          onRetry={refresh}
        />
      )}

      {/* Orders table */}
      <div className="flex max-h-[75vh] min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        {/* Table heading */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
              <Package className="h-5 w-5" />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Orders List
              </h2>

              <p className="mt-0.5 text-xs text-slate-400">
                Products ordered from your store
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
            {totalCount} items
          </span>
        </div>

        {/* Table content */}
        <div
          className={`min-h-0 flex-1 overflow-auto transition-opacity duration-200 ${
            dimmed ? "opacity-60" : ""
          }`}
        >
          <table className="w-full min-w-[1150px] text-left text-sm">
            <thead className="sticky top-0 z-10 border-b border-slate-100 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-3.5 pl-5 pr-4">Order / Date</th>
                <th className="py-3.5 pr-4">Product</th>
                <th className="py-3.5 pr-4">Customer</th>
                <th className="py-3.5 pr-4 text-center">Qty</th>
                <th className="py-3.5 pr-4 text-right">Item Total</th>
                <th className="py-3.5 pr-4">Payment</th>
                <th className="py-3.5 pr-4">Fulfillment</th>
                <th className="py-3.5 pr-5">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {/* Loading skeleton */}
              {showSkeleton &&
                Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index}>
                    {Array.from({ length: 8 }).map((__, cell) => (
                      <td key={cell} className="px-4 py-5">
                        <div className="h-4 animate-pulse rounded-md bg-slate-100" />
                      </td>
                    ))}
                  </tr>
                ))}

              {/* Order rows */}
              {!showSkeleton &&
                sellerOrders.map((item) => {
                  const currentStatus = item.fulfillmentStatus;
                  const nextStatus = NEXT_STATUS[currentStatus];

                  const isUpdating =
                    sellerOrderStatusUpdating === item.orderItemId;

                  return (
                    <tr
                      key={item.orderItemId}
                      className="group transition-colors hover:bg-slate-50/80"
                    >
                      {/* Order ID and date/time */}
                      <td className="whitespace-nowrap py-4 pl-5 pr-4">
                        <p className="font-semibold text-slate-800">
                          #{item.orderId}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {formatOrderDateTime(item.orderDate)}
                        </p>
                      </td>

                      {/* Product */}
                      <td className="py-4 pr-4">
                        <div className="flex min-w-[190px] items-center gap-3">
                          {item.productImage ? (
                            <img
                              src={item.productImage}
                              alt={item.productName || "Product"}
                              className="h-11 w-11 rounded-xl border border-slate-100 bg-slate-50 object-cover"
                            />
                          ) : (
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                              <Package className="h-5 w-5" />
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="max-w-[180px] truncate font-semibold text-slate-700">
                              {item.productName || "Product"}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              Product ID: {item.productId || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Customer */}
                      <td className="py-4 pr-4">
                        <p className="font-medium text-slate-700">
                          {item.customerName || "Customer"}
                        </p>

                        <p className="mt-1 max-w-[180px] truncate text-xs text-slate-400">
                          {item.customerEmail || "—"}
                        </p>
                      </td>

                      {/* Quantity */}
                      <td className="px-4 py-4 text-center">
                        <span className="inline-flex min-w-8 items-center justify-center rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
                          {item.quantity ?? 0}
                        </span>
                      </td>

                      {/* Item total */}
                      <td className="whitespace-nowrap px-4 py-4 text-right font-semibold text-slate-800">
                        {formatAmount(item.itemTotal)}
                      </td>

                      {/* Payment */}
                      <td className="px-4 py-4">
                        <p className="font-medium capitalize text-slate-700">
                          {(item.paymentMethod || "—").toLowerCase()}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          {item.paymentStatus || "—"}
                        </p>
                      </td>

                      {/* Fulfillment status */}
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold ${getStatusStyle(
                            currentStatus
                          )}`}
                        >
                          {STATUS_LABELS[currentStatus] ||
                            currentStatus ||
                            "—"}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="whitespace-nowrap py-4 pl-2 pr-5">
                        <div className="flex items-center gap-2">
                          {/* View order details */}
                          <button
                            type="button"
                            onClick={() => handleViewOrder(item.orderId)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </button>

                          {/* Fulfillment action */}
                          {nextStatus ? (
                            <button
                              type="button"
                              disabled={isUpdating}
                              onClick={() =>
                                handleStatusUpdate(
                                  item.orderItemId,
                                  nextStatus
                                )
                              }
                              className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {isUpdating
                                ? "Updating..."
                                : `Mark ${STATUS_LABELS[nextStatus]}`}
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400">
                              No action
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}

              {/* Empty state */}
              {!showSkeleton && sellerOrders.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-16 text-center">
                    {sellerOrdersError ? (
                      <p className="text-sm text-slate-500">
                        Unable to display orders.
                      </p>
                    ) : (
                      <>
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                          <Package className="h-7 w-7" />
                        </div>

                        <p className="mt-4 text-sm font-semibold text-slate-700">
                          No orders yet
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          Orders containing your products will appear here.
                        </p>
                      </>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <OrdersPagination
          page={page}
          totalPages={totalPages}
          totalCount={totalCount}
          rangeStart={rangeStart}
          rangeEnd={rangeEnd}
          pageNumbers={pageNumbers}
          onPageChange={handlePageChange}
        />
      </div>

      {/* Order details drawer */}
      <SellerOrderDetailsModal
        open={showOrderDetails}
        onClose={handleCloseOrderDetails}
        orderDetails={sellerOrderDetails}
        loading={sellerOrderDetailsLoading}
        error={sellerOrderDetailsError}
      />
    </div>
  );
}

export default SellerOrders;
