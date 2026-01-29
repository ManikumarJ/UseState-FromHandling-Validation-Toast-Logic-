import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const NumChecker = () => {
  const [number, setNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = Number(number);

    if (value >= 10 && value <= 100 && value % 10 === 0) toast.success("Good Number");
    else toast.error("Not a Good Number");

    setNumber("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white border p-6 w-80">
        <h2 className="text-lg font-semibold text-center mb-4">Number Checker</h2>

        <form onSubmit={handleSubmit}>
          <input type="number" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="Enter a number" className="w-full p-2 border mb-3" required />
          <button type="submit" className="w-full bg-gray-700 text-white p-2 rounded">Check</button>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
};

export default NumChecker;
