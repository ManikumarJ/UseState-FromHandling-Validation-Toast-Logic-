import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const NumChecker = () => {
  const [number, setNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = Number(number);

    if (value >= 10 && value <= 100 && value % 10 === 0) {
      toast.success("Good Number");
    } else {
      toast.error("Not a Good Number ");
    }

    setNumber("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-300  from-indigo-500 to-purple-600">
      <div className="bg-white p-8 rounded-xl shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
          Number Checker
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="number" value={number} onChange={(e) => setNumber(e.target.value)}
            placeholder="Enter a number" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" required
          />

          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300" >
            Check Number
          </button>
        </form>
      </div>

      <ToastContainer/>
    </div>
  );
};

export default NumChecker;
