
import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaBoxOpen } from "react-icons/fa";

import { formatOrderDateTime } from "../../../../utils/orderDateTime";

const STATUS_STYLES = {
  PENDING: "bg-amber-50 text-amber-700",
  PROCESSING: "bg-blue-50 text-blue-700",
  SHIPPED: "bg-violet-50 text-violet-700",
  DELIVERED: "bg-emerald-50 text-emerald-700",
  CANCELLED: "bg-rose-50 text-rose-700",
};

const formatAmount = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

function SellerRecentOrders({ orders = [], loading = false }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Orders
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Latest orders containing your products
          </p>
        </div>

        <Link
          to="/seller/orders"
          className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 transition hover:text-emerald-800"
        >
          View All <FaArrowRight className="text-xs" />
        </Link>
      </div>

      {loading && !orders.length ? (
        <div className="space-y-4 p-5 sm:p-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex animate-pulse items-center gap-3">
              <div className="h-11 w-11 rounded-lg bg-slate-100" />

              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/3 rounded bg-slate-100" />
                <div className="h-3 w-1/2 rounded bg-slate-100" />
              </div>

              <div className="h-4 w-16 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      ) : !orders.length ? (
        <div className="px-5 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-400">
            <FaBoxOpen />
          </div>

          <p className="mt-3 text-sm font-medium text-slate-600">
            No orders yet
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Your recent orders will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 text-right font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Fulfillment</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {orders.map((item) => (
                <tr
                  key={item.orderItemId}
                  className="transition hover:bg-slate-50/70"
                >
                  {/* Order ID and date/time */}
                  <td className="whitespace-nowrap px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      #{item.orderId}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {formatOrderDateTime(item.orderDate)}
                    </p>
                  </td>

                  {/* Product */}
                  <td className="px-5 py-4">
                    <div className="flex min-w-[180px] items-center gap-3">
                      {item.productImage ? (
                        <img
                          src={item.productImage}
                          alt={item.productName || "Product"}
                          className="h-10 w-10 rounded-lg border border-slate-100 object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                          <FaBoxOpen />
                        </div>
                      )}

                      <span className="max-w-[180px] truncate font-medium text-slate-700">
                        {item.productName || "Product"}
                      </span>
                    </div>
                  </td>

                  {/* Customer */}
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-700">
                      {item.customerName || "Customer"}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {item.customerEmail || "—"}
                    </p>
                  </td>

                  {/* Amount */}
                  <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-slate-800">
                    {formatAmount(item.itemTotal)}
                  </td>

                  {/* Fulfillment */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                        STATUS_STYLES[item.fulfillmentStatus] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.fulfillmentStatus || "—"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default SellerRecentOrders;
