import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AttemptLimit = () => {
  const [value, setValue] = useState("");
  const [count, setCount] = useState(0);

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (count >= 3) {
      toast.error("Limit Reached");
      return;
    }

    setCount(count + 1);
    toast.success("Submitted");
    setValue("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center  bg-green-100">
      <div className="bg-white border p-6 w-80">
        <h2 className="text-lg font-semibold text-center mb-2">
          Attempt Limit
        </h2>

        <p className="text-center text-sm mb-4">
          Attempts left: {3 - count}
        </p>

        <form onSubmit={handleSubmit}>
          <input type="text" value={value} onChange={handleChange} placeholder="Enter value" className="w-full p-2 border mb-3" required />
          <button type="submit" className="w-full p-2 bg-gray-700 text-white">
            Submit
          </button>
        </form>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AttemptLimit;
