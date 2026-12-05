
import React, { useState } from "react";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { MdCheckCircle } from "react-icons/md";

function PaymentForm({ clientSecret, finalAmount }) {
  const stripe = useStripe();
  const elements = useElements();

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isReady = Boolean(stripe && elements && clientSecret);

  const paymentElementOptions = {
    layout: {
      type: "tabs",
    },
    wallets: {
      applePay: "auto",
      googlePay: "auto",
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isReady || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      // Validate the Payment Element before confirmation.
      const { error: submitError } = await elements.submit();

      if (submitError) {
        setErrorMessage(
          submitError.message || "Please check your payment details."
        );
        setIsSubmitting(false);
        return;
      }

      // Stripe handles payment confirmation and redirects
      // to the order-success route after successful payment.
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${import.meta.env.VITE_FRONTEND_URL}/order-success`,
        },
      });

      if (error) {
        setErrorMessage(
          error.message || "An unexpected payment error occurred."
        );
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error("STRIPE PAYMENT ERROR:", error);

      setErrorMessage(
        error?.message || "Unable to process payment. Please try again."
      );

      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <p className="text-sm font-semibold text-slate-900">
          Payment Information
        </p>
      </div>

      <div className="stripe-element-container min-h-[150px]">
        <PaymentElement options={paymentElementOptions} />
      </div>

      {errorMessage && (
        <div className="text-sm text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={!isReady || isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl px-6 py-3.5 font-semibold transition cursor-pointer shadow-xs mt-2"
      >
        <MdCheckCircle size={20} />

        {isSubmitting ? (
          "Processing Payment..."
        ) : (
          <>
            Pay ₹
            {Number(finalAmount).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </>
        )}
      </button>

      <p className="text-xs text-center text-gray-400">
        Your payment is processed securely by Stripe.
      </p>
    </form>
  );
}

export default PaymentForm;
