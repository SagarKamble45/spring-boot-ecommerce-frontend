import React from "react";
import { FiMinus, FiPlus } from "react-icons/fi";

function SetQuantity({
  quantity,
  cardCounter,
  handleQtyIncrease,
  handleQtyDecrease,
}) {
  const isMinQty = Number(quantity) <= 1;

  return (
    <div className="inline-flex items-center gap-3">
      {!cardCounter && (
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Quantity
        </span>
      )}

      <div className="inline-flex h-10 items-center rounded-full border border-slate-200/90 bg-[#F4F7FF]/80 p-1">
        <button
          type="button"
          disabled={isMinQty}
          onClick={handleQtyDecrease}
          aria-label="Decrease quantity"
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition hover:bg-white hover:text-blue-600 hover:shadow-2xs disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-600 disabled:hover:shadow-none cursor-pointer disabled:cursor-not-allowed"
        >
          <FiMinus size={14} />
        </button>

        <span
          aria-live="polite"
          className="min-w-9 px-1.5 text-center text-sm font-bold tabular-nums text-slate-900 select-none"
        >
          {quantity}
        </span>

        <button
          type="button"
          onClick={handleQtyIncrease}
          aria-label="Increase quantity"
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition hover:bg-white hover:text-blue-600 hover:shadow-2xs active:scale-95 cursor-pointer"
        >
          <FiPlus size={14} />
        </button>
      </div>
    </div>
  );
}

export default SetQuantity;