import React from "react";

export default function ThankYou() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-orange-100 via-yellow-100 to-orange-200">
      <h1 className="text-5xl font-bold text-green-600 mb-6">🎉 Congratulations!</h1>
      <p className="text-xl text-gray-800 mb-6">
        Your order has been placed successfully.
      </p>
      <p className="text-lg text-gray-700">
        We have received your order and will contact you for payment/delivery.
      </p>
    </div>
  );
}
