import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-4xl p-4">
        <h1 className="text-2xl font-semibold text-center mb-6">
          React Validation Tasks
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="border p-4 bg-white">
            <h2 className="font-medium mb-2">Task 1</h2>
            <p className="text-sm mb-3">Number between 10–100 and multiple of 10 </p>
            <Link to="/numchecker" className="text-blue-600 ">
              Open Task
            </Link>
          </div>

          <div className="border p-4 bg-white">
            <h2 className="font-medium mb-2">Task 2</h2>
            <p className="text-sm mb-3">Range 50–150 and multiple of 5 </p>
            <Link to="/rangevalidation" className="text-blue-600 ">
              Open Task
            </Link>
          </div>

          <div className="border p-4 bg-white">
            <h2 className="font-medium mb-2">Task 3</h2>
            <p className="text-sm mb-3">Submit allowed only 3 times</p>
            <Link to="/attemptlimit" className="text-blue-600 ">
              Open Task
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
