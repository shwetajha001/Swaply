import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Buy = () => {
  const [showItems, setShowItems] = useState(false);
  const navigate = useNavigate();

  const items = [
    { id: 1, name: "Textbook - Mathematics", price: "50 coins", description: "Second-hand but in good condition.", image: "/textbook.jpg" },
    { id: 2, name: "Laptop Bag", price: "150 coins", description: "Durable and stylish.", image: "/laptop-bag.jpg" },
    { id: 3, name: "Stationery Kit", price: "30 coins", description: "Includes pens, pencils, erasers.", image: "/stationery_kit.jpg" },
    { id: 4, name: "Headphones", price: "200 coins", description: "Over-ear, good sound quality.", image: "/headphone.jpg" },
  ];

  const primaryColor = "#5CFB93";

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-4 py-8">
      <h1 className="text-4xl font-bold mb-6 text-center" style={{ color: primaryColor }}>
        Buy Items
      </h1>

      <div className="flex space-x-4 mb-6">
        <button
          className="bg-[#5CFB93] text-white px-6 py-2 rounded hover:opacity-90"
          onClick={() => setShowItems(!showItems)}
        >
          {showItems ? "Hide Items" : "Show Items"}
        </button>

        <button
          className="bg-gray-500 text-white px-6 py-2 rounded hover:opacity-90"
          onClick={() => navigate("/sell")}
        >
          Go to Sell
        </button>
      </div>

      {showItems && (
        <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-lg p-4 flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h2 className="font-bold text-lg mb-2">{item.name}</h2>
              <p className="text-gray-600 mb-2">{item.description}</p>
              <span className="font-semibold text-gray-800">{item.price}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Buy;
