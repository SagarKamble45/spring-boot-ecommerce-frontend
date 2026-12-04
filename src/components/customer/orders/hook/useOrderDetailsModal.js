
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { formatOrderDate } from "../../../../utils/orderDateTime";

// -----------------------------------------------------------------------------
// Formatting & Visual Token Helpers
// -----------------------------------------------------------------------------

export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

// Keep the existing export available for other components.
// It now uses the shared India-timezone-aware formatter.
export const formatDate = formatOrderDate;

const BACKEND_URL = (import.meta.env.VITE_BACK_END_URL || "").replace(
  /\/$/,
  ""
);

export const getImageUrl = (image) => {
  if (!image) return "";

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  return `${BACKEND_URL}/images/${image}`;
};

/**
 * Consistent status pill styles across My Orders & Order Details Modal.
 */
export const getStatusBadgeStyle = (status = "") => {
  const value = String(status).toLowerCase();

  if (value.includes("deliver")) {
    return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80";
  }

  if (value.includes("cancel")) {
    return "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80";
  }

  if (value.includes("ship")) {
    return "bg-blue-50 text-blue-700 ring-1 ring-blue-200/80";
  }

  if (
    value.includes("process") ||
    value.includes("progress") ||
    value.includes("pending")
  ) {
    return "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80";
  }

  return "bg-slate-100 text-slate-600 ring-1 ring-slate-200/80";
};

export const getPaymentBadgeStyle = (status = "") => {
  const value = String(status).toLowerCase();

  if (value === "succeeded" || value === "success" || value === "paid") {
    return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80";
  }

  if (value === "failed" || value === "cancelled") {
    return "bg-rose-50 text-rose-700 ring-1 ring-rose-200/80";
  }

  return "bg-amber-50 text-amber-700 ring-1 ring-amber-200/80";
};

export const getPaymentMethodLabel = (method = "") => {
  const value = String(method).toLowerCase();

  if (value === "online" || value === "stripe") return "Online Payment";
  if (value === "cod") return "Cash on Delivery";

  return method ? String(method).replaceAll("_", " ") : "Not available";
};

// -----------------------------------------------------------------------------
// Custom Hook
// -----------------------------------------------------------------------------

export default function useOrderDetailsModal({ order, onClose }) {
  const [copiedField, setCopiedField] = useState("");
  const copyTimeoutRef = useRef(null);

  // ---------------------------------------------------------------------------
  // Order metadata
  // ---------------------------------------------------------------------------

  const orderStatus =
    order?.customerOrderStatus || order?.orderStatus || "Pending";

  const orderItems = order?.orderItems || [];
  const payment = order?.payment || {};
  const address = order?.shippingAddress;

  const totalUnits = useMemo(
    () =>
      orderItems.reduce(
        (sum, item) => sum + (Number(item.quantity) || 1),
        0
      ),
    [orderItems]
  );

  // ---------------------------------------------------------------------------
  // Payment status
  // ---------------------------------------------------------------------------

  const paymentStatus = payment.pgStatus || "Pending";

  const normalizedPaymentStatus = String(paymentStatus)
    .trim()
    .toLowerCase();

  const isPaymentSuccess = [
    "success",
    "succeeded",
    "paid",
  ].includes(normalizedPaymentStatus);

  const paymentBadgeStyle = getPaymentBadgeStyle(paymentStatus);

  const isCancelled = String(orderStatus)
    .toLowerCase()
    .includes("cancel");

  // ---------------------------------------------------------------------------
  // Format delivery address
  // ---------------------------------------------------------------------------

  const formattedAddress = useMemo(() => {
    if (!address) return "";

    return [
      address.address,
      address.city,
      address.state,
      address.country,
      address.pincode,
    ]
      .filter(Boolean)
      .join(", ");
  }, [address]);

  // ---------------------------------------------------------------------------
  // Close on Escape and lock background scroll
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;

      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, [onClose]);

  // ---------------------------------------------------------------------------
  // Copy payment/order references with auto-reset feedback
  // ---------------------------------------------------------------------------

  const handleCopy = useCallback(async (value, label) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(String(value));

      setCopiedField(label);

      if (copyTimeoutRef.current) {
        window.clearTimeout(copyTimeoutRef.current);
      }

      copyTimeoutRef.current = window.setTimeout(() => {
        setCopiedField("");
      }, 1800);
    } catch (error) {
      console.error("Unable to copy value:", error);
      setCopiedField("");
    }
  }, []);

  // ---------------------------------------------------------------------------
  // Return hook values
  // ---------------------------------------------------------------------------

  return {
    orderStatus,
    orderItems,
    totalUnits,

    payment,
    address,

    paymentStatus,
    normalizedPaymentStatus,
    isPaymentSuccess,
    paymentBadgeStyle,

    isCancelled,
    formattedAddress,

    copiedField,
    handleCopy,
  };
}
