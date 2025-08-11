import React from "react";

const Home = () => (
  <div className="container mx-auto p-4">
    <div className="bg-blue-100 rounded-lg p-8 mb-8 text-center">
      <h2 className="text-3xl font-bold mb-2">Welcome to Clothing & Branding</h2>
      <p className="text-lg text-gray-700">Shop the latest in clothing and shoes!</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <a href="/clothing" className="block bg-white shadow rounded-lg p-6 hover:bg-blue-50 transition">
        <h3 className="text-xl font-semibold mb-2">Clothing</h3>
        <p>Browse our collection of clothing for all styles and seasons.</p>
      </a>
      <a href="/shoes" className="block bg-white shadow rounded-lg p-6 hover:bg-blue-50 transition">
        <h3 className="text-xl font-semibold mb-2">Shoes</h3>
        <p>Find the perfect pair of shoes for any occasion.</p>
      </a>
    </div>
  </div>
);

export default Home;
