import React, { useEffect, useState } from "react";
import { FiImage } from "react-icons/fi";
import formatPrice from "../../utils/priceFormat";

function ProductItems({
  productName,
  name,
  title,
  image,
  images,
  quantity = 1,
  specialPrice,
  price,
}) {
  const [imageError, setImageError] = useState(false);

  const displayName = productName || title || name || "Product";
  const productImage = image || images?.[0] || "";

  useEffect(() => {
    setImageError(false);
  }, [productImage]);

  const numericQty = Number(quantity) || 1;
  const regularPrice = Number(price) || 0;
  const discountedPrice = Number(specialPrice) || 0;
  const unitPrice = discountedPrice > 0 ? discountedPrice : regularPrice;
  const hasDiscount = discountedPrice > 0 && regularPrice > discountedPrice;
  const lineTotal = unitPrice * numericQty;

  const hasValidImage = Boolean(
    productImage && productImage.trim() !== "" && !imageError
  );

  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/70 bg-white p-3 transition-all hover:border-blue-200 hover:bg-[#F4F7FF]/40">
      {/* Nested Soft Ice-Blue Thumbnail with Quantity Pill */}
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-blue-100/80 bg-[#F4F7FF] p-1.5">
        {hasValidImage ? (
          <img
            src={productImage}
            alt={displayName}
            onError={() => setImageError(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <FiImage size={18} className="text-blue-500" />
        )}

        <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[10px] font-bold text-white shadow-2xs">
          ×{numericQty}
        </span>
      </div>

      {/* Product Title & Unit Pricing */}
      <div className="min-w-0 flex-1">
        <h3
          title={displayName}
          className="truncate text-sm font-bold text-slate-900"
        >
          {displayName}
        </h3>

        <div className="mt-1 flex flex-wrap items-baseline gap-1.5 tabular-nums">
          <span className="text-xs font-semibold text-slate-600">
            {formatPrice(unitPrice)}
          </span>

          {hasDiscount && (
            <span className="text-[11px] text-slate-400 line-through">
              {formatPrice(regularPrice)}
            </span>
          )}

          <span className="text-[11px] text-slate-400">
            • Qty {numericQty}
          </span>
        </div>
      </div>

      {/* Line Item Total */}
      <div className="shrink-0 text-right">
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Total
        </span>
        <span className="mt-0.5 block text-sm font-extrabold tabular-nums text-blue-600">
          {formatPrice(lineTotal)}
        </span>
      </div>
    </div>
  );
}

export default ProductItems;