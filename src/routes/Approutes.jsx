import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import NumChecker from "../components/NumChecker";
import RangeValidation from "../components/RangeValidation";
import AttemptLimit from "../components/AttemptLimit";

const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/numchecker" element={<NumChecker />} />
      <Route path="/rangevalidation" element={<RangeValidation />} />
      <Route path="/attemptlimit" element={<AttemptLimit />} />
    </Routes>
  );
};

export default Approutes;
