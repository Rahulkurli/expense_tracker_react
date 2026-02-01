import React from "react";
import { FaPowerOff } from "react-icons/fa";
import { Navigate } from "react-router-dom";

const Header = () => {
  // const logout = () => {
  //   localStorage.removeItem("authToken");
  //   localStorage.removeItem("authUser");
  //   Navigate("/login");
  // };
  return (
    <>
      <div className="bg-blue-600 text-white p-4 text-center font-semibold text-lg">
        Expense Tracker
      </div>
    </>
  );
};

export default Header;
