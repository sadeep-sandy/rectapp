import React from "react";

const Header = () => (
  <header className="bg-white shadow p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold text-gray-800">Clothing & Branding</h1>
    <nav>
      <a href="/" className="mx-2 text-gray-600 hover:text-blue-600">Home</a>
      <a href="/clothing" className="mx-2 text-gray-600 hover:text-blue-600">Clothing</a>
      <a href="/shoes" className="mx-2 text-gray-600 hover:text-blue-600">Shoes</a>
      <a href="/cart" className="mx-2 text-gray-600 hover:text-blue-600">Cart</a>
      <a href="/admin" className="mx-2 text-gray-600 hover:text-blue-600">Admin</a>
    </nav>
  </header>
);

export default Header;
