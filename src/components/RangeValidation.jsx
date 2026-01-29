import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RangeValidation = () => {
  const [number, setNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const value = Number(number);

    if (value >= 50 && value <= 150 && value % 5 === 0) {
      toast.success("Valid Number ");
    } else {
      toast.error("Invalid Number ");
    }

    setNumber(""); // 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-500 to-teal-600">
      <div className="bg-white p-8 rounded-xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Range Validator
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="Enter number (50 - 150)"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            required
          />

          <button  type="submit" className="w-full bg-teal-600 text-white py-2 rounded-lg font-semibold hover:bg-teal-700 transition" >
            Validate
          </button>
        </form>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default RangeValidation;
