import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiLock,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";
import toast from "react-hot-toast";

import ItemContent from "./ItemContent";
import formatPrice from "../../utils/priceFormat";
import EmptyCart from "./EmptyCart";
import { getUserCart } from "../../store/action";

const FREE_DELIVERY_THRESHOLD = 499;

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    cart = [],
    totalPrice = 0,
    deliveryCharge = 0,
    finalAmount = 0,
  } = useSelector((state) => state.carts);

  const { user } = useSelector((state) => state.auth);

  const isCartEmpty = !cart || cart.length === 0;

  useEffect(() => {
    if (user) {
      dispatch(getUserCart());
    }
  }, [dispatch, user]);

  const handleCheckout = () => {
    if (!user) {
      toast.error("Please login to proceed with checkout.");
      navigate("/login");
      return;
    }

    if (!cart || cart.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }

    navigate("/checkout");
  };

  if (isCartEmpty) {
    return <EmptyCart />;
  }

  const subtotalNumber = Number(totalPrice) || 0;
  const remainingForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - subtotalNumber
  );
  const progressPercent = Math.min(
    100,
    Math.round((subtotalNumber / FREE_DELIVERY_THRESHOLD) * 100)
  );
  const totalItems = cart.reduce(
    (sum, item) => sum + (Number(item?.quantity) || 1),
    0
  );

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        {/* Soft Ice-Blue Cart Header */}
        <section className="mb-8 rounded-3xl border border-blue-100/80 bg-gradient-to-br from-[#F2F6FF] via-[#F7FAFF] to-[#EEF4FF] px-6 py-8 text-center sm:px-10">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100/80 px-4 py-1.5 text-xs font-semibold text-blue-600">
            <FiShoppingBag size={14} />
            <span>
              {totalItems} {totalItems === 1 ? "Item" : "Items"} in Your Bag
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Shopping Cart
          </h1>

          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
            Review your selected products, adjust quantities, and head to checkout
          </p>
        </section>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* Left: Cart Items Table/List + Continue Shopping */}
          <div className="space-y-5 lg:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xs">
              {/* Desktop Column Header */}
              <div className="hidden grid-cols-5 border-b border-slate-100 bg-[#F4F7FF]/80 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-slate-500 md:grid">
                <div className="col-span-2">Product</div>
                <div className="text-center">Price</div>
                <div className="text-center">Quantity</div>
                <div className="text-center">Total</div>
              </div>

              {/* Cart Item Rows */}
              <div className="divide-y divide-slate-100">
                {cart.map((item, index) => (
                  <ItemContent
                    key={item?.productId ?? index}
                    {...item}
                    formatPrice={formatPrice}
                  />
                ))}
              </div>
            </div>

            {/* Continue Shopping Pill Link */}
            <div>
              <Link
                to="/products"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-blue-200 hover:bg-[#F4F7FF] hover:text-blue-600"
              >
                <FiArrowLeft size={16} className="text-blue-600" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Right: Sticky Order Summary Card */}
          <aside className="lg:sticky lg:top-6">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-blue-950/[0.03] sm:p-7">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                Order Summary
              </h2>

              {/* Free Delivery Progress Banner */}
              <div className="mt-4 rounded-2xl border border-blue-100/80 bg-[#F4F7FF] p-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                  {remainingForFreeDelivery === 0 ? (
                    <>
                      <FiCheckCircle
                        size={15}
                        className="shrink-0 text-emerald-600"
                      />
                      <span className="text-emerald-700">
                        You've unlocked Free Delivery!
                      </span>
                    </>
                  ) : (
                    <>
                      <FiTruck size={15} className="shrink-0 text-blue-600" />
                      <span>
                        Add{" "}
                        <strong className="tabular-nums text-slate-900">
                          {formatPrice(remainingForFreeDelivery)}
                        </strong>{" "}
                        more for Free Delivery (₹{FREE_DELIVERY_THRESHOLD}+)
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-blue-100">
                  <div
                    style={{ width: `${progressPercent}%` }}
                    className={`h-full rounded-full transition-all duration-300 ${
                      remainingForFreeDelivery === 0
                        ? "bg-emerald-500"
                        : "bg-blue-600"
                    }`}
                  />
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="mt-6 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-semibold tabular-nums text-slate-900">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Delivery</span>
                  {Number(deliveryCharge) === 0 ? (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-600">
                      Free
                    </span>
                  ) : (
                    <span className="font-semibold tabular-nums text-slate-900">
                      {formatPrice(deliveryCharge)}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline justify-between border-t border-slate-100 pt-4">
                  <span className="text-base font-bold text-slate-900">
                    Total
                  </span>
                  <span className="text-2xl font-extrabold tabular-nums text-blue-600">
                    {formatPrice(finalAmount)}
                  </span>
                </div>
              </div>

              {/* Primary Pill Checkout CTA */}
              <button
                type="button"
                onClick={handleCheckout}
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-[0.98] cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <FiArrowRight size={16} />
              </button>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-400">
                <FiLock size={13} className="text-blue-600" />
                <span>Secure Payment &amp; Checkout</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;