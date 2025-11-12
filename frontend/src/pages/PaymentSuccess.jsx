import React from "react";
import { useNavigate } from "react-router-dom";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow text-center">
        <h2 className="text-2xl font-bold text-green-700 mb-4">Payment Successful!</h2>
        <p className="mb-4">Your booking is confirmed. Thank you for renting with us!</p>
        <button
          className="bg-blue-700 text-white py-2 px-6 rounded font-bold hover:bg-blue-800 transition"
          onClick={() => navigate("/dashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}