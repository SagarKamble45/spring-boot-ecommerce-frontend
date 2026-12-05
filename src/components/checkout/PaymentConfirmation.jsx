
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, Link } from "react-router-dom";
import Spinner from "../Spinner";
import { stripePaymentConfirmation } from "../../store/action";
import toast from "react-hot-toast";
import {
  MdCheckCircle,
  MdContentCopy,
  MdErrorOutline,
} from "react-icons/md";
import { formatOrderDateTime } from "../../utils/orderDateTime";

const readCheckoutAddress = () => {
  try {
    const savedAddress = localStorage.getItem("CHECKOUT_ADDRESS");
    return savedAddress ? JSON.parse(savedAddress) : null;
  } catch (error) {
    console.error("Unable to read checkout address:", error);
    return null;
  }
};

const formatINR = (value) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

function PaymentConfirmation() {
  const location = useLocation();
  const dispatch = useDispatch();

  const searchParams = new URLSearchParams(location.search);

  const {
    orderConfirmation,
  } = useSelector((state) => state.order);

  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Preserve the address even if the payment action clears localStorage.
  const [checkoutAddress] = useState(readCheckoutAddress);

  const confirmationStarted = useRef(false);

  const provider = searchParams.get("provider");
  const isRazorpay = provider === "razorpay";

  const paymentIntent = searchParams.get("payment_intent");
  const clientSecret = searchParams.get("payment_intent_client_secret");
  const redirectStatus = searchParams.get("redirect_status");

  // Only accept a valid order object.
  const confirmedOrder =
    orderConfirmation &&
    !Array.isArray(orderConfirmation) &&
    orderConfirmation.orderId
      ? orderConfirmation
      : null;

  useEffect(() => {
    // Razorpay creates the order before navigating to this page.
    // Its order response is already stored in Redux.
    if (isRazorpay) {
      if (!confirmedOrder) {
        setErrorMessage(
          "Your order details could not be loaded. Please check My Orders before attempting another payment."
        );
      }
      return;
    }

    // Stripe redirects back with PaymentIntent information.
    if (!paymentIntent || !clientSecret || !redirectStatus) {
      setErrorMessage(
        "Payment confirmation details are missing. Please check your orders before trying again."
      );
      return;
    }

    if (redirectStatus !== "succeeded") {
      setErrorMessage(
        redirectStatus === "failed"
          ? "Your payment was declined. Please try a different payment method."
          : "Your payment was not completed."
      );
      return;
    }

    if (!checkoutAddress?.addressId) {
      setErrorMessage(
        "Your delivery address could not be found. Please check your orders before attempting another payment."
      );
      return;
    }

    if (confirmationStarted.current) return;

    confirmationStarted.current = true;

    const sendData = {
      addressId: checkoutAddress.addressId,
      pgName: "Stripe",
      pgPaymentId: paymentIntent,
      pgStatus: "succeeded",
      pgResponseMessage: "Stripe payment completed",
    };

    const confirmOrder = async () => {
      setLoading(true);
      setErrorMessage("");

      try {
        const result = await dispatch(
          stripePaymentConfirmation(
            sendData,
            setErrorMessage,
            setLoading,
            toast
          )
        );

        if (!result) {
          setErrorMessage(
            "Payment was completed, but we could not load your order confirmation. Please check My Orders."
          );
        }
      } catch (error) {
        console.error("Order confirmation error:", error);
        setErrorMessage(
          "Payment was completed, but order confirmation could not be loaded. Please check My Orders."
        );
      }
    };

    confirmOrder();
  }, [
    dispatch,
    isRazorpay,
    paymentIntent,
    clientSecret,
    redirectStatus,
    checkoutAddress,
    confirmedOrder,
  ]);

  const handleCopy = async (text) => {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error("Unable to copy transaction ID:", error);
      toast.error("Unable to copy transaction ID");
    }
  };

  const getImageUrl = (imageName) => {
    if (!imageName) {
      return "https://placehold.co/56x56?text=No+Image";
    }

    return `${import.meta.env.VITE_BACK_END_URL}/images/${imageName}`;
  };

  const deliveryAddress =
    confirmedOrder?.shippingAddress || checkoutAddress;

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="flex flex-col items-center gap-3">
          <Spinner />
          <p className="text-sm text-gray-500 font-medium">
            Confirming your order...
          </p>
        </div>
      </div>
    );
  }

  if (errorMessage || !confirmedOrder) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <MdErrorOutline size={56} className="text-red-500" />

            <h2 className="text-xl font-semibold text-slate-900">
              {errorMessage ? "Confirmation Unavailable" : "Loading Order"}
            </h2>

            <p className="text-sm text-gray-500">
              {errorMessage || "Preparing your order confirmation..."}
            </p>

            <p className="text-xs text-gray-400">
              If your payment was successful, please check your order history
              before attempting another payment.
            </p>

            <Link
              to="/my-orders"
              className="mt-4 inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 py-3 font-semibold transition"
            >
              View My Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const payment = confirmedOrder.payment;
  const orderItems = confirmedOrder.orderItems || [];

  return (
    <div className="min-h-[70vh] bg-gray-50 px-4 py-10">
      <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

        {/* Success header */}
        <div className="px-6 py-8 text-center border-b border-gray-100">
          <MdCheckCircle
            size={58}
            className="text-green-500 mx-auto mb-3"
          />

          <h1 className="text-2xl font-bold text-slate-900">
            Order Placed Successfully!
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Thank you for shopping with us. Your payment has been confirmed.
          </p>

          <div className="mt-5 inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-4 bg-gray-50 rounded-xl px-5 py-3">
            <span className="text-sm font-semibold text-slate-800">
              Order #{confirmedOrder.orderId}
            </span>

            <span className="hidden sm:block text-gray-300">|</span>

            <span className="text-xs text-gray-500">
              {formatOrderDateTime(confirmedOrder.orderDate)}
            </span>
          </div>
        </div>

        <div className="p-6 space-y-6">

          {/* Order progress */}
          <section>
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Order Progress
            </h3>

            <div className="flex items-center justify-between">
              {["Placed", "Processing", "Shipped", "Delivered"].map(
                (step, index) => (
                  <div
                    key={step}
                    className="flex-1 flex flex-col items-center relative"
                  >
                    <div
                      className={`w-3 h-3 rounded-full z-10 ${
                        index === 0
                          ? "bg-blue-600"
                          : "bg-gray-200"
                      }`}
                    />

                    <span
                      className={`text-[10px] mt-2 ${
                        index === 0
                          ? "text-blue-600 font-semibold"
                          : "text-gray-400"
                      }`}
                    >
                      {step}
                    </span>

                    {index < 3 && (
                      <div className="absolute top-1.5 left-1/2 w-full h-[2px] bg-gray-200" />
                    )}
                  </div>
                )
              )}
            </div>
          </section>

          {/* Ordered products */}
          <section className="border-t border-gray-100 pt-5">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">
              Items Ordered ({orderItems.length})
            </h3>

            <div className="space-y-4">
              {orderItems.map((item) => (
                <div
                  key={item.orderItemId}
                  className="flex items-center gap-3"
                >
                  <img
                    src={getImageUrl(item.product?.image)}
                    alt={item.product?.productName || "Product"}
                    className="w-16 h-16 rounded-xl object-cover border border-gray-100 bg-gray-50"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://placehold.co/56x56?text=No+Image";
                    }}
                  />

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900">
                      {item.product?.productName}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Qty: {item.quantity}
                    </p>

                    {item.discount > 0 && (
                      <p className="text-xs text-green-600 mt-1">
                        {item.discount}% discount
                      </p>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-slate-900 whitespace-nowrap">
                    ₹
                    {formatINR(
                      Number(item.orderedProductPrice || 0) *
                        Number(item.quantity || 1)
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Delivery address */}
          {deliveryAddress && (
            <section className="border-t border-gray-100 pt-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-2">
                Delivering To
              </h3>

              <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
                <p className="font-semibold text-slate-900">
                  {deliveryAddress.fullName}
                </p>

                <p className="mt-1">
                  {deliveryAddress.phone}
                </p>

                <p className="mt-1">
                  {deliveryAddress.address},{" "}
                  {deliveryAddress.city},{" "}
                  {deliveryAddress.state} -{" "}
                  {deliveryAddress.pincode}
                </p>
              </div>
            </section>
          )}

          {/* Order total */}
          <section className="border-t border-gray-100 pt-5 space-y-2">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>₹{formatINR(confirmedOrder.subtotal)}</span>
            </div>

            <div className="flex justify-between text-sm text-gray-500">
              <span>Delivery Charge</span>
              <span>
                {Number(confirmedOrder.deliveryCharge || 0) === 0
                  ? "FREE"
                  : `₹${formatINR(confirmedOrder.deliveryCharge)}`}
              </span>
            </div>

            <div className="flex justify-between items-center border-t border-gray-100 pt-3">
              <span className="font-semibold text-slate-900">
                Total Paid
              </span>

              <span className="text-xl font-bold text-slate-900">
                ₹{formatINR(confirmedOrder.totalAmount)}
              </span>
            </div>
          </section>

          {/* Payment details */}
          <section className="bg-gray-50 rounded-xl p-4 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Payment Details
            </h3>

            <div className="flex justify-between gap-3 text-xs">
              <span className="text-gray-500">Payment Provider</span>
              <span className="font-medium text-slate-800">
                {payment?.pgName || "Online Payment"}
              </span>
            </div>

            <div className="flex justify-between gap-3 text-xs">
              <span className="text-gray-500">Payment Status</span>
              <span className="font-semibold text-green-600">
                {payment?.pgStatus || "succeeded"}
              </span>
            </div>

            <div className="flex justify-between items-start gap-3 text-xs">
              <span className="text-gray-500 shrink-0">
                Transaction ID
              </span>

              <div className="flex items-center gap-2 min-w-0">
                <span className="font-medium text-slate-700 break-all text-right">
                  {payment?.pgPaymentId || "Not available"}
                </span>

                {payment?.pgPaymentId && (
                  <button
                    type="button"
                    onClick={() => handleCopy(payment.pgPaymentId)}
                    className="shrink-0 text-gray-400 hover:text-blue-600"
                    title="Copy Transaction ID"
                  >
                    <MdContentCopy size={15} />
                  </button>
                )}
              </div>
            </div>

            {copied && (
              <p className="text-xs text-green-600 text-right">
                Transaction ID copied!
              </p>
            )}
          </section>

          {/* Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <Link
              to="/products"
              className="inline-flex items-center justify-center border border-gray-200 hover:bg-gray-50 text-slate-700 rounded-xl px-5 py-3 text-sm font-semibold transition"
            >
              Continue Shopping
            </Link>

            <Link
              to="/my-orders"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-5 py-3 text-sm font-semibold transition"
            >
              View My Orders
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentConfirmation;
