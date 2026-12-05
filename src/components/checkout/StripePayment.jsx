
import React, { useEffect } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useDispatch, useSelector } from "react-redux";

import PaymentForm from "./PaymentForm";
import Spinner from "../Spinner";
import { createStripePaymentSecret } from "../../store/action";

const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
);

function StripePayment() {
  const dispatch = useDispatch();

  const {
    clientSecret,
    user,
    selectedUserCheckoutAddress,
  } = useSelector((state) => state.auth);

  const {
    totalPrice = 0,
    deliveryCharge = 0,
    finalAmount = 0,
    cart = [],
  } = useSelector((state) => state.carts);

  const { isLoading, errorMessage } = useSelector(
    (state) => state.errors
  );

  const totalAmount = Number(finalAmount);

  useEffect(() => {
    if (
      clientSecret ||
      !user?.email ||
      !selectedUserCheckoutAddress?.addressId ||
      !cart.length ||
      totalAmount <= 0
    ) {
      return;
    }

    const sendData = {
      amount: totalAmount,
      currency: "INR",
      email: user.email,
      name: user.username,
      address: selectedUserCheckoutAddress,
      description: `Order for ${user.email}`,
      metadata: {
        test: "1",
      },
    };

    dispatch(createStripePaymentSecret(sendData));
  }, [
    dispatch,
    clientSecret,
    user?.email,
    user?.username,
    selectedUserCheckoutAddress,
    cart.length,
    totalAmount,
  ]);

  if (isLoading && !clientSecret) {
    return (
      <div className="max-w-lg mx-auto py-6">
        <Spinner />
      </div>
    );
  }

  if (errorMessage && !clientSecret) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
        {errorMessage}
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <p className="text-sm text-gray-500 text-center py-4">
        Preparing secure payment...
      </p>
    );
  }

  return (
    <Elements
      stripe={stripePromise}
      options={{ clientSecret }}
    >
      <PaymentForm
        clientSecret={clientSecret}
        finalAmount={totalAmount}
      />
    </Elements>
  );
}

export default StripePayment;
