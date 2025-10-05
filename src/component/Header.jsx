import React from "react";

const Header = () => {
  return (
    <>
<div className="flex items-center justify-between px-6 py-4 bg-orange-500 text-white shadow-md">
  {/* Logo Section */}
  <div className="logo-container">
    <h1 className="text-2xl font-bold">Swiggy</h1>
  </div>

  {/* Navigation Section */}
  <div className="nav-items">
    <ul className="flex items-center gap-6">
      <li className="hover:text-gray-200 cursor-pointer">Home</li>
      <li className="hover:text-gray-200 cursor-pointer">About</li>
      <li className="hover:text-gray-200 cursor-pointer">Contact Us</li>
      <li className="hover:text-gray-200 cursor-pointer">Cart</li>
      <button className="btn bg-white text-orange-500 px-4 py-1 rounded-lg font-medium hover:bg-gray-100 transition">
        Login
      </button>
    </ul>
  </div>
</div>

    </>
  );
};

export default Header;
