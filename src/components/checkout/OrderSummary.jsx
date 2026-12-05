import React from "react";
import { FiLock, FiShoppingBag } from "react-icons/fi";
import ProductCard from "./ProductItems";
import FinalPrice from "./FinalPrice";

function OrderSummary({
  cart = [],
  subtotal,
  deliveryCharge,
  finalAmount,
}) {
  // Fallback calculation from cart items (falls back to regular price if specialPrice isn't set).
  const calculatedSubtotal = cart.reduce((total, item) => {
    const unitPrice =
      Number(item?.specialPrice) > 0
        ? Number(item.specialPrice)
        : Number(item?.price || 0);
    return total + unitPrice * Number(item?.quantity || 0);
  }, 0);

  const actualSubtotal =
    Number(subtotal) > 0 ? Number(subtotal) : calculatedSubtotal;

  // Use backend delivery charge when available.
  const actualDeliveryCharge =
    deliveryCharge !== undefined && deliveryCharge !== null
      ? Number(deliveryCharge)
      : actualSubtotal >= 499
      ? 0
      : actualSubtotal > 0
      ? 40
      : 0;

  const actualFinalAmount =
    Number(finalAmount) > 0
      ? Number(finalAmount)
      : actualSubtotal + actualDeliveryCharge;

  const totalItems = cart.reduce(
    (sum, item) => sum + (Number(item?.quantity) || 1),
    0
  );

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm shadow-blue-950/[0.03]">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-[#F4F7FF]/70 px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100/80 text-blue-600">
            <FiShoppingBag size={15} />
          </span>
          <h2 className="text-base font-extrabold tracking-tight text-slate-900">
            Order Summary
          </h2>
        </div>

        <span className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-semibold text-blue-600 shadow-2xs">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        {/* Scrollable Product List */}
        <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
          {cart.map((item, index) => (
            <ProductCard
              key={item?.productId ?? index}
              {...item}
            />
          ))}
        </div>

        {/* Price Breakdown */}
        <div className="mt-5 border-t border-slate-100 pt-5">
          <FinalPrice
            subtotal={actualSubtotal}
            deliveryCharge={actualDeliveryCharge}
            finalAmount={actualFinalAmount}
          />
        </div>

        {/* Security Footer Note */}
        <div className="mt-5 flex items-center justify-center gap-1.5 rounded-full bg-[#F4F7FF] py-2 text-xs font-medium text-slate-500">
          <FiLock size={13} className="text-blue-600" />
          <span>SSL Encrypted &amp; Secure Checkout</span>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;