
import React, { useRef, useState } from "react";
import {
  MdLocationOn,
  MdEdit,
  MdCheckCircle,
  MdLockOutline,
  MdErrorOutline,
  MdInfoOutline,
} from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import StripePayment from "./StripePayment";
import { getPaymentInfo } from "../../utils/paymentMethodFormatter";
import {
  createRazorpayCheckoutOrder,
  verifyRazorpayPayment,
} from "../../store/action";

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);

    document.body.appendChild(script);
  });
};

function PlaceOrder({
  shipping,
  total,
  onEditAddress,
  onEditPayment,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isPlacing, setIsPlacing] = useState(false);
  const [error, setError] = useState("");
  const [errorType, setErrorType] = useState("");
  const [paymentReference, setPaymentReference] = useState("");

  // Prevent popup dismissal from overwriting an actual payment failure.
  const paymentFailedRef = useRef(false);

  // Track whether Razorpay reported a successful payment.
  const paymentCompletedRef = useRef(false);

  const { paymentMethod } = useSelector((state) => state.payment);
  const { user } = useSelector((state) => state.auth);

  const activePayment = getPaymentInfo(paymentMethod);
  const PaymentIcon = activePayment.icon;

  const handleRazorpayPayment = async () => {
    if (!shipping?.addressId) {
      setError("Please select a saved delivery address.");
      setErrorType("setup");
      return;
    }

    // Never initiate another payment if the previous payment
    // succeeded but its backend verification needs attention.
    if (errorType === "verification") {
      return;
    }

    setIsPlacing(true);
    setError("");
    setErrorType("");
    setPaymentReference("");

    paymentFailedRef.current = false;
    paymentCompletedRef.current = false;

    try {
      // 1. Load Razorpay Checkout SDK.
      const scriptLoaded = await loadRazorpayScript();

      if (!scriptLoaded) {
        throw new Error(
          "Unable to load Razorpay Checkout. Please check your internet connection."
        );
      }

      // 2. Create Razorpay order through backend.
      const razorpayOrder = await dispatch(
        createRazorpayCheckoutOrder()
      );

      if (
        !razorpayOrder?.razorpayOrderId ||
        !razorpayOrder?.keyId ||
        !razorpayOrder?.amount
      ) {
        throw new Error(
          "Invalid Razorpay order response from server."
        );
      }

      // 3. Configure Razorpay Checkout.
      const options = {
        key: razorpayOrder.keyId,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency || "INR",
        name: "Spring Ecommerce",
        description: "Order payment",
        order_id: razorpayOrder.razorpayOrderId,

        prefill: {
          name: shipping.fullName || user?.username || "",
          email: user?.email || "",
          contact: shipping.phone || "",
        },

        notes: {
          addressId: String(shipping.addressId),
        },

        theme: {
          color: "#2563eb",
        },

        // 4. Razorpay payment success callback.
        handler: async (response) => {
          paymentCompletedRef.current = true;

          setIsPlacing(true);
          setError("");
          setErrorType("");

          const paymentData = {
            addressId: shipping.addressId,
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          };

          setPaymentReference(response.razorpay_payment_id || "");

          try {
            // 5. Verify payment and create ecommerce order.
            const confirmedOrder = await dispatch(
              verifyRazorpayPayment(paymentData)
            );

            if (!confirmedOrder?.orderId) {
              throw new Error(
                "Payment was received, but order confirmation could not be completed."
              );
            }

            // 6. Navigate only after backend confirmation.
            navigate("/order-success?provider=razorpay");
          } catch (verificationError) {
            console.error(
              "RAZORPAY VERIFICATION ERROR:",
              verificationError
            );

            // Payment has already succeeded.
            // Do not allow the customer to pay again.
            setErrorType("verification");
            setError(
              "Your payment was successful, but we could not complete the order confirmation. Please do not make another payment. Check My Orders first. If the order is missing, contact support with your transaction ID."
            );
          } finally {
            setIsPlacing(false);
          }
        },

        // 7. Customer closes the checkout popup.
        modal: {
          ondismiss: () => {
            setIsPlacing(false);

            if (
              !paymentFailedRef.current &&
              !paymentCompletedRef.current
            ) {
              setErrorType("dismissed");
              setError(
                "You closed the payment window before completing your payment. You can try again whenever you're ready."
              );
            }
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      // 8. Handle SDK payment failures.
      razorpay.on("payment.failed", (response) => {
        paymentFailedRef.current = true;

        const sdkError = response?.error;

        const description =
          sdkError?.description ||
          sdkError?.reason ||
          "Your payment could not be completed. Please try again.";

        setError(description);
        setErrorType("payment");
        setIsPlacing(false);
      });

      // 9. Open Razorpay Checkout.
      razorpay.open();
    } catch (paymentError) {
      console.error("RAZORPAY CHECKOUT ERROR:", paymentError);

      setError(
        paymentError?.message ||
          "Unable to start Razorpay payment. Please try again."
      );

      setErrorType("setup");
      setIsPlacing(false);
    }
  };

  const isVerificationPending = errorType === "verification";

  return (
    <div className="space-y-5">

      {/* Delivery address */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs">
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <MdLocationOn size={20} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">
                Deliver to
              </p>

              {shipping ? (
                <div className="text-sm text-gray-600 mt-1 leading-relaxed">
                  <p className="font-medium text-slate-800">
                    {shipping.fullName}
                  </p>

                  <p>
                    {shipping.address}, {shipping.city},{" "}
                    {shipping.state} - {shipping.pincode}
                  </p>

                  {shipping.country && <p>{shipping.country}</p>}

                  {shipping.phone && (
                    <p>Phone: {shipping.phone}</p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-red-500 mt-1">
                  No address selected
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onEditAddress}
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer shrink-0 transition-colors"
          >
            <MdEdit size={16} />
            Change
          </button>
        </div>
      </div>

      {/* Payment method */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <PaymentIcon size={20} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-semibold text-slate-900">
                  {activePayment.label}
                </p>

                {activePayment.badge && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {activePayment.badge}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-500 mt-0.5">
                {activePayment.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onEditPayment}
            disabled={isVerificationPending}
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 disabled:text-gray-400 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-colors"
          >
            <MdEdit size={16} />
            Change
          </button>
        </div>

        {/* Stripe payment form */}
        {paymentMethod === "stripe" && (
          <div className="pt-4 border-t border-gray-100">
            <StripePayment total={total} />
          </div>
        )}
      </div>

      {/* Security note */}
      <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 flex items-start gap-3">
        <MdLockOutline
          className="text-blue-600 mt-0.5 shrink-0"
          size={18}
        />

        <p className="text-xs text-gray-600 leading-relaxed">
          Your payment information is encrypted and processed securely.
          By placing this order, you agree to our{" "}
          <span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Refund Policy
          </span>
          .
        </p>
      </div>

      {/* Payment error / information */}
      {error && (
        <div
          className={`flex items-start gap-3 rounded-xl border px-4 py-3 ${
            isVerificationPending
              ? "bg-amber-50 border-amber-200"
              : errorType === "payment" || errorType === "setup"
              ? "bg-red-50 border-red-200"
              : "bg-blue-50 border-blue-200"
          }`}
        >
          {isVerificationPending ? (
            <MdInfoOutline
              size={20}
              className="text-amber-600 shrink-0 mt-0.5"
            />
          ) : errorType === "payment" || errorType === "setup" ? (
            <MdErrorOutline
              size={20}
              className="text-red-500 shrink-0 mt-0.5"
            />
          ) : (
            <MdInfoOutline
              size={20}
              className="text-blue-600 shrink-0 mt-0.5"
            />
          )}

          <div className="min-w-0">
            <p
              className={`text-sm font-semibold ${
                isVerificationPending
                  ? "text-amber-800"
                  : errorType === "payment" || errorType === "setup"
                  ? "text-red-700"
                  : "text-blue-800"
              }`}
            >
              {isVerificationPending
                ? "Payment received — confirmation pending"
                : errorType === "payment"
                ? "Payment unsuccessful"
                : errorType === "dismissed"
                ? "Payment window closed"
                : "Unable to start payment"}
            </p>

            <p className="text-sm text-gray-600 mt-1 break-words">
              {error}
            </p>

            {paymentReference && isVerificationPending && (
              <p className="text-xs text-gray-500 mt-2 break-all">
                Transaction ID: {paymentReference}
              </p>
            )}

            {isVerificationPending && (
              <Link
                to="/my-orders"
                className="inline-flex mt-3 text-sm font-semibold text-blue-700 hover:underline"
              >
                Check My Orders
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Razorpay button */}
      {paymentMethod === "razorpay" && (
        <button
          type="button"
          onClick={handleRazorpayPayment}
          disabled={
            isPlacing ||
            !shipping?.addressId ||
            isVerificationPending
          }
          className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl px-6 py-3.5 font-semibold transition cursor-pointer shadow-xs"
        >
          {isPlacing ? (
            <>
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : isVerificationPending ? (
            "Payment Verification Pending"
          ) : (
            <>
              <MdCheckCircle size={20} />
              Pay with Razorpay · ₹
              {Number(total).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
              })}
            </>
          )}
        </button>
      )}
    </div>
  );
}

export default PlaceOrder;
