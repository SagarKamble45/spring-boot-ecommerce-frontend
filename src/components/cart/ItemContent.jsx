import React, { useEffect, useState } from "react";
import { FiImage, FiTrash2 } from "react-icons/fi";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import SetQuantity from "./SetQuantity";
import truncateText from "../../utils/truncateText";
import {
  decreaseCartQuantity,
  increaseCartQuantity,
  removeFromCart,
} from "../../store/action";

function ItemContent({
  formatPrice,
  productId,
  productName,
  image,
  description,
  quantity,
  stock,
  price,
  discount,
  specialPrice,
  cartId,
}) {
  const [currentQuantity, setCurrentQuantity] = useState(quantity || 1);
  const [imageError, setImageError] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (quantity) {
      setCurrentQuantity(quantity);
    }
  }, [quantity]);

  useEffect(() => {
    setImageError(false);
  }, [image]);

  const unitPrice = Number(specialPrice) > 0 ? Number(specialPrice) : Number(price) || 0;
  const lineTotal = unitPrice * (Number(currentQuantity) || 1);
  const hasValidImage = Boolean(image && image.trim() !== "" && !imageError);

  const cartItemPayload = {
    image,
    productName,
    description,
    specialPrice,
    price,
    productId,
    quantity,
    stock,
    cartId,
  };

  const handleQtyIncrease = (cartItems) => {
    dispatch(
      increaseCartQuantity(
        cartItems,
        toast,
        currentQuantity,
        setCurrentQuantity
      )
    );
  };

  const handleQtyDecrease = (cartItems) => {
    if (currentQuantity > 1) {
      const newQuantity = currentQuantity - 1;
      dispatch(decreaseCartQuantity(cartItems, newQuantity));
      setCurrentQuantity(newQuantity);
    }
  };

  const removeItemFromCart = (cartItems) => {
    dispatch(removeFromCart(cartItems, toast));
  };

  return (
    <div className="grid grid-cols-1 gap-4 px-5 py-5 transition-colors hover:bg-[#F4F7FF]/40 sm:px-6 md:grid-cols-5 md:items-center md:gap-4">
      {/* Product Thumbnail + Details */}
      <div className="flex items-center gap-4 md:col-span-2">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-blue-100/80 bg-[#F4F7FF] p-2 sm:h-24 sm:w-24">
          {hasValidImage ? (
            <img
              src={image}
              alt={productName}
              onError={() => setImageError(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-blue-600">
              <FiImage size={20} />
              <span className="mt-1 text-[10px] font-semibold text-slate-400">
                No image
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3
            title={productName}
            className="truncate text-sm font-bold text-slate-900 sm:text-base"
          >
            {productName}
          </h3>

          {description && (
            <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
              {truncateText(description, 65)}
            </p>
          )}

          <button
            type="button"
            onClick={() => removeItemFromCart(cartItemPayload)}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
          >
            <FiTrash2 size={13} />
            <span>Remove</span>
          </button>
        </div>
      </div>

      {/* Unit Price */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-3 md:block md:border-0 md:pt-0 md:text-center">
        <span className="text-xs font-medium text-slate-400 md:hidden">
          Unit Price
        </span>
        <span className="text-sm font-semibold tabular-nums text-slate-700">
          {formatPrice(unitPrice)}
        </span>
      </div>

      {/* Quantity Stepper */}
      <div className="flex items-center justify-between md:justify-center">
        <span className="text-xs font-medium text-slate-400 md:hidden">
          Quantity
        </span>
        <SetQuantity
          quantity={currentQuantity}
          cardCounter={true}
          handleQtyIncrease={() => handleQtyIncrease(cartItemPayload)}
          handleQtyDecrease={() => handleQtyDecrease(cartItemPayload)}
        />
      </div>

      {/* Item Line Total */}
      <div className="flex items-center justify-between md:block md:text-center">
        <span className="text-xs font-medium text-slate-400 md:hidden">
          Subtotal
        </span>
        <span className="text-base font-extrabold tabular-nums text-blue-600">
          {formatPrice(lineTotal)}
        </span>
      </div>
    </div>
  );
}

export default ItemContent;