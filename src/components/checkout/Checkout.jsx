import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiLock,
  FiShoppingBag,
} from "react-icons/fi";
import { Link } from "react-router-dom";

import EmptyCart from "../cart/EmptyCart";
import OrderSummary from "./OrderSummary";
import Address from "./Address";
import Payment from "./Payment";
import PlaceOrder from "./PlaceOrder";

import { selectUserCheckoutAddress } from "../../store/action";

const STEP_ADDRESS = 0;
const STEP_PAYMENT = 1;
const STEP_CONFIRM = 2;

const STEPS = [
  { id: STEP_ADDRESS, label: "Address" },
  { id: STEP_PAYMENT, label: "Payment" },
  { id: STEP_CONFIRM, label: "Confirm" },
];

function Checkout() {
  const dispatch = useDispatch();

  const {
    cart = [],
    totalPrice = 0,
    deliveryCharge = 0,
    finalAmount = 0,
  } = useSelector((state) => state.carts);

  const { paymentMethod } = useSelector((state) => state.payment);

  const [step, setStep] = useState(STEP_ADDRESS);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [addressError, setAddressError] = useState("");
  const [paymentError, setPaymentError] = useState("");

  const handleSelectAddress = (address) => {
    setSelectedAddress(address);
    setAddressError("");
    dispatch(selectUserCheckoutAddress(address));
  };

  if (!cart.length) {
    return <EmptyCart />;
  }

  const subtotal = Number(totalPrice);
  const shippingCharge = Number(deliveryCharge);
  const total = Number(finalAmount);

  const isAddressValid = Boolean(selectedAddress?.addressId);
  const isPaymentValid = ["stripe", "razorpay"].includes(paymentMethod);

  const goNext = () => {
    if (step === STEP_ADDRESS) {
      if (!isAddressValid) {
        setAddressError("Please select a delivery address before continuing.");
        return;
      }
      setAddressError("");
    }

    if (step === STEP_PAYMENT) {
      if (!isPaymentValid) {
        setPaymentError("Please select a payment method to continue.");
        return;
      }
      setPaymentError("");
    }

    setStep((current) => Math.min(current + 1, STEP_CONFIRM));
  };

  const goBack = () => {
    setAddressError("");
    setPaymentError("");
    setStep((current) => Math.max(current - 1, STEP_ADDRESS));
  };

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        {/* Soft Ice-Blue Header & Custom Stepper */}
        <section className="mb-8 rounded-3xl border border-blue-100/80 bg-gradient-to-br from-[#F2F6FF] via-[#F7FAFF] to-[#EEF4FF] px-6 py-8 sm:px-10">
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-100/80 px-3.5 py-1 text-xs font-semibold text-blue-600">
              <FiLock size={13} />
              <span>Secure Checkout</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Complete your order
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              Confirm your delivery address, choose a payment method, and review your items
            </p>

            {/* Custom Theme-Matched Stepper */}
            <nav
              aria-label="Checkout progress"
              className="mt-7 flex w-full max-w-md items-center justify-between"
            >
              {STEPS.map((item, index) => {
                const isCompleted = step > item.id;
                const isActive = step === item.id;

                return (
                  <React.Fragment key={item.id}>
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all ${
                          isCompleted
                            ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                            : isActive
                            ? "border-2 border-blue-600 bg-white text-blue-600 shadow-sm"
                            : "border border-slate-200 bg-white text-slate-400"
                        }`}
                      >
                        {isCompleted ? <FiCheck size={17} /> : item.id + 1}
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isActive || isCompleted
                            ? "text-slate-900"
                            : "text-slate-400"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>

                    {index < STEPS.length - 1 && (
                      <div
                        className={`mb-6 h-0.5 flex-1 mx-3 rounded-full transition-colors ${
                          step > item.id ? "bg-blue-600" : "bg-slate-200"
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>
        </section>

        {/* Main 2-Column Layout: Left = Active Step Card, Right = Sticky Order Summary */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {/* Left Column: Step Content & Navigation */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs sm:p-7">
              {step === STEP_ADDRESS && (
                <Address
                  selectedAddress={selectedAddress}
                  handleSelectAddress={handleSelectAddress}
                  validationError={addressError}
                />
              )}

              {step === STEP_PAYMENT && (
                <div className="space-y-4">
                  <Payment />

                  {paymentError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm font-medium text-rose-600"
                    >
                      <FiAlertCircle size={17} className="shrink-0" />
                      <span>{paymentError}</span>
                    </div>
                  )}
                </div>
              )}

              {step === STEP_CONFIRM && (
                <PlaceOrder
                  shipping={selectedAddress}
                  cart={cart}
                  total={total}
                  onEditAddress={() => setStep(STEP_ADDRESS)}
                  onEditPayment={() => setStep(STEP_PAYMENT)}
                />
              )}
            </div>

            {/* Bottom Step Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200/80 bg-[#F4F7FF]/60 px-5 py-4">
              {/* Left Action: "Back to Cart" at Stage 1, "Back" at Stages 2 & 3 */}
              {step === STEP_ADDRESS ? (
                <Link
                  to="/cart"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-blue-200 hover:bg-[#F4F7FF] hover:text-blue-600"
                >
                  <FiArrowLeft size={16} />
                  <FiShoppingBag size={15} className="text-blue-600" />
                  <span>Back to Cart</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-blue-200 hover:bg-[#F4F7FF] hover:text-blue-600 cursor-pointer"
                >
                  <FiArrowLeft size={16} />
                  <span>Previous Step</span>
                </button>
              )}

              {/* Right Action: Continue Pill */}
              {step < STEP_CONFIRM && (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-blue-600 px-7 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98] cursor-pointer"
                >
                  <span>
                    {step === STEP_ADDRESS
                      ? "Continue to Payment"
                      : "Review Order"}
                  </span>
                  <FiArrowRight size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="lg:sticky lg:top-6">
            <OrderSummary
              cart={cart}
              subtotal={subtotal}
              deliveryCharge={shippingCharge}
              finalAmount={total}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Checkout;