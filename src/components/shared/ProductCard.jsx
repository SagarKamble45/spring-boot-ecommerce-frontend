import React, { useState } from "react";
import { FiShoppingCart, FiEye, FiAlertCircle, FiImage } from "react-icons/fi";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import ProductViewModel from "./ProductViewModel";
import truncateText from "../../utils/truncateText";
import { addToCart } from "../../store/action";

const formatINR = (value) =>
  Number(value).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

function ProductCard({
  productId,
  productName,
  image,
  description,
  quantity,
  price,
  discount,
  specialPrice,
}) {
  const [openProductViewModel, setOpenProductViewModel] = useState(false);
  const [selectedViewProduct, setSelectedViewProduct] = useState("");
  const [imageError, setImageError] = useState(false);
  const btnLoader = false;

  const numericQty = Number(quantity) || 0;
  const isAvailable = numericQty > 0;
  const isLowStock = isAvailable && numericQty <= 5;
  const hasDiscount = Number(discount) > 0 && specialPrice;
  const hasValidImage = Boolean(image && image.trim() !== "" && !imageError);

  const dispatch = useDispatch();

  const handleProductView = () => {
    setSelectedViewProduct({
      id: productId,
      productName,
      image,
      description,
      quantity,
      price,
      discount,
      specialPrice,
    });
    setOpenProductViewModel(true);
  };

  const addToCartHandler = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart(
        {
          image,
          productName,
          description,
          specialPrice,
          price,
          productId,
          quantity,
        },
        1,
        toast
      )
    );
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">
      {/* Soft Ice-Blue Nested Image Container */}
      <div
        onClick={handleProductView}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#F4F7FF] p-4"
      >
        {hasValidImage ? (
          <img
            src={image}
            alt={productName}
            loading="lazy"
            onError={() => setImageError(true)}
            className={`h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105 ${
              !isAvailable ? "opacity-50 grayscale" : ""
            }`}
          />
        ) : (
          /* Styled Empty Image Fallback */
          <div
            className={`flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-blue-200/80 bg-white/60 px-4 text-center transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
              !isAvailable ? "opacity-55" : ""
            }`}
          >
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-blue-100/80 text-blue-600 shadow-2xs">
              <FiImage size={20} />
            </div>
            <span className="text-xs font-semibold text-slate-600">
              No image available
            </span>
            <span className="mt-0.5 line-clamp-1 max-w-[180px] text-[11px] text-slate-400">
              {productName}
            </span>
          </div>
        )}

        {/* Top Pill Badges */}
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          {hasDiscount ? (
            <span className="inline-flex items-center rounded-full bg-blue-600 px-3 py-1 text-[11px] font-bold text-white shadow-xs">
              {Math.round(Number(discount))}% OFF
            </span>
          ) : (
            <span />
          )}

          {isLowStock && (
            <span className="inline-flex items-center gap-1 rounded-full border border-blue-100 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-amber-600 shadow-2xs">
              <FiAlertCircle size={12} />
              Only {numericQty} left
            </span>
          )}
        </div>

        {/* Hover Quick View Pill */}
        {isAvailable && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-blue-600 shadow-md backdrop-blur-sm">
              <FiEye size={13} />
              Quick View
            </span>
          </div>
        )}

        {/* Out of Stock Overlay */}
        {!isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/65 backdrop-blur-[1px]">
            <span className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-xs">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
        <h3
          onClick={handleProductView}
          title={productName}
          className="line-clamp-1 cursor-pointer text-base font-bold text-slate-900 transition-colors duration-200 group-hover:text-blue-600"
        >
          {productName}
        </h3>

        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-xs leading-5 text-slate-500">
          {truncateText(description, 85)}
        </p>

        {/* Price & Signature Blue Pill CTA */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
          <div className="flex flex-col">
            {hasDiscount ? (
              <>
                <span className="text-[11px] font-medium text-slate-400 line-through tabular-nums">
                  {formatINR(price)}
                </span>
                <span className="text-lg font-extrabold text-slate-900 tabular-nums leading-tight">
                  {formatINR(specialPrice)}
                </span>
              </>
            ) : (
              <span className="text-lg font-extrabold text-slate-900 tabular-nums">
                {formatINR(price)}
              </span>
            )}
          </div>

          <button
            disabled={!isAvailable || btnLoader}
            type="button"
            onClick={addToCartHandler}
            aria-label={isAvailable ? `Add ${productName} to cart` : "Out of stock"}
            className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
              isAvailable
                ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-600/25 cursor-pointer"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            <FiShoppingCart size={14} />
            <span>{isAvailable ? "Add to Cart" : "Sold Out"}</span>
          </button>
        </div>
      </div>

      <ProductViewModel
        open={openProductViewModel}
        setOpen={setOpenProductViewModel}
        product={selectedViewProduct}
        isAvailable={isAvailable}
      />
    </article>
  );
}

export default ProductCard;