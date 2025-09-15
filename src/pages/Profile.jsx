import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Profile = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const initialUser = location.state || { 
    name: "User", 
    email: "user@example.com",
    photo: "" // start with empty photo
  };

  const [user, setUser] = useState(initialUser);

  const swappedItems = [
    { id: 1, name: "Used Laptop", type: "Sold", date: "2025-08-10" },
    { id: 2, name: "Headphones", type: "Bought", date: "2025-08-12" },
    { id: 3, name: "Smartphone", type: "Sold", date: "2025-08-14" },
  ];

  const primaryColor = "#5CFB93";

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center p-6">
      {/* Profile Card */}
      <div className="w-full max-w-xl bg-white shadow-md rounded-lg p-6 mb-6 flex flex-col items-center">
        {/* User Photo */}
        <div className="w-32 h-32 mb-4 rounded-full border-4 flex items-center justify-center overflow-hidden" style={{ borderColor: primaryColor }}>
          {user.photo ? (
            <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-400">No Photo</span>
          )}
        </div>

        {/* Upload Button */}
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="mb-4"
        />

        <h2 className="text-3xl font-bold mb-2" style={{ color: primaryColor }}>
          {user.name}
        </h2>
        <p className="text-gray-700 mb-1">Email: {user.email}</p>

        {/* Buy & Sell Buttons */}
        <div className="flex space-x-4 mt-4 w-full">
          <button
            onClick={() => navigate("/buy")}
            className="flex-1 text-white py-2 rounded hover:opacity-90 font-semibold"
            style={{ backgroundColor: primaryColor }}
          >
            Buy
          </button>
          <button
            onClick={() => navigate("/sell")}
            className="flex-1 text-white py-2 rounded hover:opacity-90 font-semibold"
            style={{ backgroundColor: primaryColor }}
          >
            Sell
          </button>
        </div>
      </div>

      {/* Swapped Items List */}
      <div className="w-full max-w-xl">
        <h3 className="text-2xl font-bold mb-4" style={{ color: primaryColor }}>
          Your Swapped Items
        </h3>
        <div className="space-y-4">
          {swappedItems.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-white rounded-lg shadow-md flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-500 text-sm">{item.date}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-white text-sm ${
                  item.type === "Bought" ? "bg-blue-500" : "bg-red-500"
                }`}
              >
                {item.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
