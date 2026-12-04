
import { useState } from "react";
import {
  X,
  Package,
  MapPin,
  CreditCard,
  Copy,
  Check,
  CalendarDays,
  Phone,
  UserRound,
  ReceiptText,
  HelpCircle,
} from "lucide-react";

import DeliveryTracker from "./DeliveryTracker";

import useOrderDetailsModal, {
  formatCurrency,
  getImageUrl,
  getStatusBadgeStyle,
  getPaymentMethodLabel,
} from "../hook/useOrderDetailsModal";

import { formatOrderDateTime } from "../../../../utils/orderDateTime";

// -----------------------------------------------------------------------------
// Reusable Micro-Components
// -----------------------------------------------------------------------------

function CopyButton({ value, label, copiedField, onCopy }) {
  const isCopied = copiedField === label;

  return (
    <button
      type="button"
      onClick={() => onCopy(value, label)}
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
      className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600"
    >
      {isCopied ? (
        <Check size={14} className="text-emerald-600" />
      ) : (
        <Copy size={14} />
      )}
    </button>
  );
}

function ProductThumbnail({ src, alt }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
        <Package size={22} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-full w-full object-cover"
    />
  );
}

function InfoRow({ label, value, copyable = false, copiedField, onCopy }) {
  if (!value) return null;

  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-2.5 last:border-0">
      <span className="text-xs text-slate-500">{label}</span>

      <div className="flex min-w-0 items-center gap-1">
        <span
          className={`truncate text-xs font-medium text-slate-800 ${
            copyable ? "font-mono" : ""
          }`}
        >
          {value}
        </span>

        {copyable && (
          <CopyButton
            value={value}
            label={label}
            copiedField={copiedField}
            onCopy={onCopy}
          />
        )}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Main Modal
// -----------------------------------------------------------------------------

export default function OrderDetailsModal({ order, onClose }) {
  const {
    orderStatus,
    orderItems,
    payment,
    address,
    paymentStatus,
    isPaymentSuccess,
    normalizedPaymentStatus,
    formattedAddress,
    copiedField,
    handleCopy,
  } = useOrderDetailsModal({ order, onClose });

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-slate-200/80 bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-3xl"
      >
        {/* Mobile Drag Pill */}
        <div className="flex justify-center pt-2.5 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-slate-200" />
        </div>

        {/* 1. CLEAN LIGHT HEADER */}
        <header className="shrink-0 border-b border-slate-100 bg-white px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2
                  id="order-modal-title"
                  className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
                >
                  Order #{order?.orderId}
                </h2>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${getStatusBadgeStyle(
                    orderStatus
                  )}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {orderStatus}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={13} className="text-slate-400" />
                  Placed on {formatOrderDateTime(order?.orderDate)}
                </span>

                <span className="text-slate-300">•</span>

                <span className="inline-flex items-center gap-1.5">
                  <ReceiptText size={13} className="text-slate-400" />
                  {orderItems.length}{" "}
                  {orderItems.length === 1 ? "item" : "items"}
                </span>

                {order?.orderId && (
                  <>
                    <span className="text-slate-300">•</span>

                    <button
                      type="button"
                      onClick={() => handleCopy(order.orderId, "Order ID")}
                      className="inline-flex items-center gap-1 font-medium text-blue-600 transition hover:text-blue-700"
                    >
                      {copiedField === "Order ID" ? (
                        <>
                          <Check size={12} className="text-emerald-600" />
                          <span className="text-emerald-600">Copied ID</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy ID</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* SCROLLABLE BENTO BODY */}
        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto bg-slate-50/70 px-4 py-5 sm:px-7 sm:py-6">
          {/* 2. HERO DELIVERY TRACKER */}
          <section>
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Delivery Progress
              </h3>
            </div>

            <DeliveryTracker orderStatus={orderStatus} />
          </section>

          {/* 3. ORDERED ITEMS CARD */}
          <section>
            <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Items in Order ({orderItems.length})
            </h3>

            <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
              {orderItems.length > 0 ? (
                orderItems.map((item) => {
                  const product = item.product || {};
                  const unitPrice = Number(item.orderedProductPrice) || 0;
                  const quantity = Number(item.quantity) || 0;

                  return (
                    <div
                      key={item.orderItemId}
                      className="flex gap-3.5 p-3.5 transition-colors hover:bg-slate-50/60 sm:gap-4 sm:p-4"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-200/70 bg-slate-50 sm:h-20 sm:w-20">
                        <ProductThumbnail
                          src={getImageUrl(product.image)}
                          alt={product.productName || "Product"}
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-3">
                          <p className="line-clamp-2 text-xs font-semibold text-slate-900 sm:text-sm">
                            {product.productName || "Product"}
                          </p>

                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${getStatusBadgeStyle(
                              item.fulfillmentStatus
                            )}`}
                          >
                            {item.fulfillmentStatus || "Pending"}
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500">
                            Qty:{" "}
                            <strong className="text-slate-800">
                              {quantity}
                            </strong>{" "}
                            × {formatCurrency(unitPrice)}
                          </span>

                          <span className="text-sm font-bold text-slate-900">
                            {formatCurrency(unitPrice * quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="p-4 text-sm text-slate-500">
                  No order items available.
                </p>
              )}
            </div>
          </section>

          {/* 4. 2-COLUMN BENTO GRID (ADDRESS & PAYMENT) */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Delivery Address Card */}
            <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
              <div className="mb-3 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <MapPin size={16} />
                </div>

                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Delivery Address
                </h3>
              </div>

              {address ? (
                <div className="flex flex-1 flex-col justify-between text-xs">
                  <div>
                    {address.fullName && (
                      <p className="flex items-center gap-1.5 font-bold text-slate-900">
                        <UserRound size={13} className="text-slate-400" />
                        {address.fullName}
                      </p>
                    )}

                    <p className="mt-1.5 leading-relaxed text-slate-500">
                      {formattedAddress || "Address details unavailable"}
                    </p>
                  </div>

                  {address.phone && (
                    <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 font-medium text-slate-800">
                      <Phone size={13} className="text-blue-600" />
                      <span>{address.phone}</span>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  No delivery address available for this order.
                </p>
              )}
            </section>

            {/* Payment Details Card */}
            <section className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <CreditCard size={16} />
                  </div>

                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    Payment Details
                  </h3>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                    isPaymentSuccess
                      ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                      : normalizedPaymentStatus === "failed"
                      ? "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
                      : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
                  }`}
                >
                  {paymentStatus}
                </span>
              </div>

              <div className="mt-1 flex-1">
                <InfoRow
                  label="Method"
                  value={getPaymentMethodLabel(payment.paymentMethod)}
                />

                <InfoRow
                  label="Gateway"
                  value={payment.pgName || "Not available"}
                />

                <InfoRow
                  label="Payment ID"
                  value={payment.paymentId}
                  copyable
                  copiedField={copiedField}
                  onCopy={handleCopy}
                />

                <InfoRow
                  label="Transaction Ref"
                  value={payment.pgPaymentId}
                  copyable
                  copiedField={copiedField}
                  onCopy={handleCopy}
                />
              </div>
            </section>
          </div>

          {/* 5. TOTAL PAID SUMMARY BAR */}
          <section className="flex items-center justify-between rounded-2xl border border-blue-200/80 bg-gradient-to-r from-blue-50/90 to-indigo-50/70 p-4 sm:px-5">
            <div>
              <span className="text-sm font-bold text-slate-900">
                Total Amount Paid
              </span>

              <p className="text-[11px] text-slate-500">
                Inclusive of all applicable taxes & shipping
              </p>
            </div>

            <span className="text-xl font-extrabold tracking-tight text-blue-600">
              {formatCurrency(order?.totalAmount)}
            </span>
          </section>
        </div>

        {/* 6. ACTION FOOTER */}
        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 bg-white px-4 py-3.5 sm:px-7">
          <a
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <HelpCircle size={14} />
            Need Help?
          </a>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-blue-600 px-7 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 hover:shadow-md"
          >
            Done
          </button>
        </footer>
      </div>
    </div>
  );
}
