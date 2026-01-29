import React from "react";
import { Routes, Route } from "react-router-dom";
import NumChecker from "../components/NumChecker";
import RangeValidation from "../components/RangeValidation";
const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<NumChecker />} />
      <Route path="/rangevalidation" element={<RangeValidation/>}/>
    </Routes>
  );
};

export default Approutes;
