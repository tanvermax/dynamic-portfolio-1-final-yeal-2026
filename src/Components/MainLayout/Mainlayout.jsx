import React from "react";
import Home from "../Home/Home";
import { Outlet } from "react-router-dom";

const Mainlayout = () => {
  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      <Outlet /> 
    </div>
  );
};

export default Mainlayout;