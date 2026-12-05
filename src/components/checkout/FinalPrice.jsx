
import React from "react";
import { MdSecurity } from "react-icons/md";
import formatPrice from "../../utils/priceFormat";

const FinalPrice = ({
  subtotal = 0,
  deliveryCharge = 0,
  finalAmount = 0,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
      <h2 className="text-2xl font-bold mb-6">
        Order Summary
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Delivery charge</span>
          {deliveryCharge === 0 ? (
            <span className="text-green-600 font-medium">
              FREE
            </span>
          ) : (
            <span className="font-medium">
              {formatPrice(deliveryCharge)}
            </span>
          )}
        </div>

        {subtotal < 499 && (
          <p className="text-xs text-gray-500">
            Add {formatPrice(499 - subtotal)} more to get free delivery.
          </p>
        )}

        <hr />

        <div className="flex justify-between text-lg font-bold">
          <span>Total payable</span>
          <span className="text-blue-600">
            {formatPrice(finalAmount)}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500 pt-2">
          <MdSecurity className="text-green-600" size={18} />
          Secure checkout
        </div>
      </div>
    </div>
  );
};

export default FinalPrice;
