
import { useEffect, useRef, useState } from "react";

import {
  X,
  UserRound,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Package,
  CalendarDays,
  Hash,
  Truck,
  AlertCircle,
  LoaderCircle,
  Copy,
  Check,
} from "lucide-react";

import { formatOrderDateTime } from "../../../../utils/orderDateTime";

const STATUS_STYLES = {
  PENDING: "bg-amber-100 text-amber-800 ring-amber-200",
  PROCESSING: "bg-blue-100 text-blue-800 ring-blue-200",
  SHIPPED: "bg-violet-100 text-violet-800 ring-violet-200",
  DELIVERED: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  CANCELLED: "bg-red-100 text-red-800 ring-red-200",
};

const STATUS_LABELS = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const formatAmount = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

const DetailCard = ({ icon: Icon, label, children }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="mb-3 flex items-center gap-2 text-slate-500">
      <Icon className="h-4 w-4" />
      <span className="text-[11px] font-semibold uppercase tracking-wider">
        {label}
      </span>
    </div>
    {children}
  </div>
);

// Reuses the same copy-button appearance as the customer order details modal.
function CopyButton({ value, label, copiedField, onCopy }) {
  const isCopied = copiedField === label;

  return (
    <button
      type="button"
      onClick={() => onCopy(value, label)}
      aria-label={`Copy ${label}`}
      title={isCopied ? "Copied!" : `Copy ${label}`}
      className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-600"
    >
      {isCopied ? (
        <Check size={14} className="text-emerald-600" />
      ) : (
        <Copy size={14} />
      )}
    </button>
  );
}

function SellerOrderDetailsModal({
  open,
  onClose,
  orderDetails,
  loading = false,
  error = null,
}) {
  const [copiedField, setCopiedField] = useState("");
  const copyTimeoutRef = useRef(null);

  // Copy the payment ID and briefly show a success checkmark.
  const handleCopy = async (value, label) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(String(value));

      setCopiedField(label);

      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }

      copyTimeoutRef.current = window.setTimeout(() => {
        setCopiedField("");
        copyTimeoutRef.current = null;
      }, 1800);
    } catch (error) {
      console.error("Unable to copy value:", error);
      setCopiedField("");
    }
  };

  // Clean up the copy feedback timer when the modal unmounts.
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  if (!open) return null;

  // The API may return a list of this seller's items for the order.
  const items = Array.isArray(orderDetails)
    ? orderDetails
    : orderDetails
      ? [orderDetails]
      : [];

  const firstItem = items[0] || {};
  const address = firstItem.shippingAddress || {};
  const status = firstItem.fulfillmentStatus || "PENDING";
  const paymentId = firstItem.paymentId;

  const total = items.reduce(
    (sum, item) => sum + Number(item.itemTotal || 0),
    0,
  );

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-slate-950/50 backdrop-blur-[3px]"
      onMouseDown={closeOnBackdrop}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="seller-order-details-title"
        className="flex h-full w-full max-w-5xl flex-col overflow-hidden bg-slate-50 shadow-2xl animate-in slide-in-from-right duration-300"
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 to-teal-700 px-5 py-6 text-white sm:px-8">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
          <div className="absolute -bottom-28 right-32 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative flex items-start justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">
                <Package className="h-4 w-4" />
                Order overview
              </div>

              <h2
                id="seller-order-details-title"
                className="text-2xl font-bold tracking-tight sm:text-3xl"
              >
                Order #{firstItem.orderId || "—"}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-emerald-300" />
                  {formatOrderDateTime(firstItem.orderDate)}
                </span>

                <span className="inline-flex items-center gap-2">
                  <Hash className="h-4 w-4 text-emerald-300" />
                  {items.length} {items.length === 1 ? "product" : "products"}
                </span>
              </div>

              <div className="mt-5">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${
                    STATUS_STYLES[status] ||
                    "bg-slate-100 text-slate-700 ring-slate-200"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {STATUS_LABELS[status] || status}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close order details"
              className="rounded-xl border border-white/15 bg-white/10 p-2.5 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7">
          {loading ? (
            <div className="flex min-h-[350px] flex-col items-center justify-center gap-3 text-slate-500">
              <LoaderCircle className="h-8 w-8 animate-spin text-emerald-600" />
              <p className="text-sm font-medium">Loading order details...</p>
            </div>
          ) : error ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
              <div className="rounded-2xl bg-red-50 p-4 text-red-600">
                <AlertCircle className="h-7 w-7" />
              </div>
              <p className="font-semibold text-slate-800">
                Couldn't load order details
              </p>
              <p className="max-w-md text-sm text-slate-500">
                {String(error)}
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex min-h-[300px] items-center justify-center text-sm text-slate-500">
              No order details found.
            </div>
          ) : (
            <div className="space-y-6">
              {/* Customer and payment */}
              <div className="grid gap-4 md:grid-cols-2">
                <DetailCard icon={UserRound} label="Customer information">
                  <p className="font-semibold text-slate-900">
                    {firstItem.customerName || "Customer"}
                  </p>

                  <p className="mt-2 flex items-center gap-2 break-all text-sm text-slate-500">
                    <Mail className="h-4 w-4 shrink-0" />
                    {firstItem.customerEmail || "Email unavailable"}
                  </p>
                </DetailCard>

                <DetailCard icon={CreditCard} label="Payment information">
                  <p className="font-semibold capitalize text-slate-900">
                    {(firstItem.paymentMethod || "Not specified").toLowerCase()}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-slate-500">
                      Payment status:
                    </span>

                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {firstItem.paymentStatus || "—"}
                    </span>
                  </div>

                  {/* Payment ID with copy functionality */}
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="mb-2 text-xs font-medium text-slate-500">
                      Payment ID
                    </p>

                    {paymentId ? (
                      <div className="flex min-w-0 items-center justify-between gap-2 ">
                        <span className="min-w-0 break-all font-mono text-sm font-medium text-slate-700">
                          {paymentId}
                        </span>

                        <CopyButton
                          value={paymentId}
                          label="Payment ID"
                          copiedField={copiedField}
                          onCopy={handleCopy}
                        />
                      </div>
                    ) : (
                      <p className="text-sm text-slate-400">
                        Payment ID unavailable
                      </p>
                    )}
                  </div>
                </DetailCard>
              </div>

              {/* Delivery address */}
              <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-emerald-100 bg-emerald-50/70 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Delivery address
                      </h3>
                      <p className="text-xs text-slate-500">
                        Customer shipping destination
                      </p>
                    </div>
                  </div>
                  <Truck className="h-5 w-5 text-emerald-600" />
                </div>

                <div className="p-5">
                  <p className="font-semibold text-slate-900">
                    {address.fullName || firstItem.customerName || "Customer"}
                  </p>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                    {[
                      address.address,
                      address.city,
                      address.state,
                      address.pincode,
                      address.country,
                    ]
                      .filter(Boolean)
                      .join(", ") || "Delivery address unavailable"}
                  </p>

                  {address.phone && (
                    <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm font-medium text-slate-600">
                      <Phone className="h-4 w-4 text-emerald-600" />
                      {address.phone}
                    </div>
                  )}
                </div>
              </div>

              {/* Products */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      Products in this order
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Only products belonging to your store are shown
                    </p>
                  </div>

                  <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    {items.length} items
                  </span>
                </div>

                <div className="divide-y divide-slate-100">
                  {items.map((item) => (
                    <div
                      key={item.orderItemId}
                      className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-4">
                        {item.productImage ? (
                          <img
                            src={item.productImage}
                            alt={item.productName || "Product"}
                            className="h-16 w-16 shrink-0 rounded-xl border border-slate-100 bg-slate-50 object-cover"
                          />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                            <Package className="h-6 w-6" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-800">
                            {item.productName || "Product"}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            Product ID: {item.productId || "—"}
                          </p>
                          <p className="mt-2 text-sm text-slate-500">
                            Qty:{" "}
                            <span className="font-semibold text-slate-700">
                              {item.quantity ?? 0}
                            </span>
                            <span className="mx-2 text-slate-300">·</span>
                            Unit price: {formatAmount(item.unitPrice)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
                        <span className="text-xs text-slate-400 sm:block">
                          Item total
                        </span>
                        <p className="font-bold text-slate-900">
                          {formatAmount(item.itemTotal)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-4">
                  <div className="ml-auto flex max-w-sm items-center justify-between">
                    <span className="text-sm font-medium text-slate-500">
                      Your products total
                    </span>
                    <span className="text-xl font-bold text-slate-900">
                      {formatAmount(total)}
                    </span>
                  </div>
                  <p className="mt-1 text-right text-[11px] text-slate-400">
                    Total for items sold by your store
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-4 sm:px-7">
          <p className="hidden text-xs text-slate-400 sm:block">
            Order information is provided by your store's order records.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Close details
          </button>
        </div>
      </section>
    </div>
  );
}

export default SellerOrderDetailsModal;
