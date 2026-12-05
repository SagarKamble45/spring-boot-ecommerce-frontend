import { useEffect, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import {
  FiCheck,
  FiImage,
  FiMinus,
  FiPlus,
  FiRotateCcw,
  FiShield,
  FiShoppingCart,
  FiTruck,
  FiX,
} from "react-icons/fi";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/action";
import toast from "react-hot-toast";

const formatINR = (value) =>
  Number(value).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

function ProductViewModel({ open, setOpen, product, isAvailable }) {
  const {
    id,
    productName = "",
    image = "",
    description = "",
    price = 0,
    discount = 0,
    specialPrice = 0,
    quantity = 0,
  } = product || {};

  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);
  const [imageError, setImageError] = useState(false);

  const maxStock = Math.max(1, Number(quantity) || 1);
  const hasDiscount = Number(discount) > 0 && Number(specialPrice) > 0;
  const hasValidImage = Boolean(image && image.trim() !== "" && !imageError);

  // Reset quantity and image error state whenever modal opens for a product
  useEffect(() => {
    if (open) {
      setQty(1);
      setImageError(false);
    }
  }, [open, id]);

  const addToCartHandler = () => {
    dispatch(
      addToCart(
        {
          image,
          productName,
          description,
          specialPrice,
          price,
          productId: id,
          quantity,
        },
        qty,
        toast
      )
    );
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      as="div"
      className="relative z-50"
      onClose={() => setOpen(false)}
    >
      <DialogBackdrop className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs transition-opacity" />

      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
          <DialogPanel className="relative grid w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl shadow-blue-950/15 transition-all md:grid-cols-2">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close product preview"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-[#F4F7FF] hover:text-blue-600 cursor-pointer"
            >
              <FiX size={18} />
            </button>

            {/* Left: Nested Soft Ice-Blue Image Stage */}
            <div className="p-3 sm:p-4">
              <div className="relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F4F7FF] p-8 md:min-h-[480px]">
                {hasDiscount && (
                  <span className="absolute left-4 top-4 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-bold text-white shadow-xs">
                    {Math.round(Number(discount))}% OFF
                  </span>
                )}

                {hasValidImage ? (
                  <img
                    src={image}
                    alt={productName}
                    onError={() => setImageError(true)}
                    className={`max-h-[240px] w-auto object-contain transition-transform duration-500 hover:scale-105 md:max-h-[380px] ${
                      !isAvailable ? "opacity-55 grayscale" : ""
                    }`}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-blue-200 bg-white/70 px-6 py-10 text-center">
                    <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100/80 text-blue-600">
                      <FiImage size={22} />
                    </div>
                    <span className="text-xs font-semibold text-slate-600">
                      No image available
                    </span>
                    <span className="mt-0.5 max-w-[180px] truncate text-[11px] text-slate-400">
                      {productName}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Product Details Panel */}
            <div className="flex flex-col p-6 md:max-h-[85vh] md:py-7 md:pl-4 md:pr-8">
              <div className="flex-1 overflow-y-auto pr-1">
                {/* Availability Pill */}
                <div className="flex flex-wrap items-center gap-2">
                  {isAvailable ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200/80">
                      <FiCheck size={13} />
                      In Stock
                      {Number(quantity) <= 5 && ` (${quantity} left)`}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600 ring-1 ring-inset ring-rose-200/80">
                      <FiX size={13} />
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Title */}
                <DialogTitle className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[26px] sm:leading-tight">
                  {productName}
                </DialogTitle>

                {/* Price Block */}
                <div className="mt-4 flex flex-wrap items-baseline gap-2.5 tabular-nums">
                  {hasDiscount ? (
                    <>
                      <span className="text-3xl font-extrabold text-slate-900">
                        {formatINR(specialPrice)}
                      </span>
                      <span className="text-base font-medium text-slate-400 line-through">
                        {formatINR(price)}
                      </span>
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-600">
                        Save {formatINR(price - specialPrice)}
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-extrabold text-slate-900">
                      {formatINR(price)}
                    </span>
                  )}
                </div>

                {/* Homepage Trust Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#F4F7FF] px-3 py-1 text-[11px] font-semibold text-blue-600">
                    <FiTruck size={12} />
                    Free Delivery
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#F4F7FF] px-3 py-1 text-[11px] font-semibold text-blue-600">
                    <FiRotateCcw size={12} />
                    Easy Returns
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#F4F7FF] px-3 py-1 text-[11px] font-semibold text-blue-600">
                    <FiShield size={12} />
                    Best Quality
                  </span>
                </div>

                {/* Description */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Product Description
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {description || "No description provided for this item."}
                  </p>
                </div>
              </div>

              {/* Sticky Bottom Action Bar */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-3">
                  {/* Quantity Pill Stepper */}
                  <div className="inline-flex h-12 items-center rounded-full border border-slate-200 bg-[#F4F7FF]/60 p-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      disabled={!isAvailable || qty <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-white hover:text-blue-600 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                    >
                      <FiMinus size={14} />
                    </button>

                    <span className="w-9 text-center text-sm font-bold tabular-nums text-slate-900">
                      {qty}
                    </span>

                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(maxStock, q + 1))}
                      disabled={!isAvailable || qty >= maxStock}
                      aria-label="Increase quantity"
                      className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-white hover:text-blue-600 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer"
                    >
                      <FiPlus size={14} />
                    </button>
                  </div>

                  {/* Primary Pill Add to Cart CTA */}
                  <button
                    type="button"
                    disabled={!isAvailable}
                    onClick={addToCartHandler}
                    className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all active:scale-[0.98] ${
                      isAvailable
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20 hover:bg-blue-700 cursor-pointer"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <FiShoppingCart size={16} />
                    <span>{isAvailable ? "Add to Cart" : "Out of Stock"}</span>
                  </button>
                </div>
              </div>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}

export default ProductViewModel;