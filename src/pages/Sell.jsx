import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Sell = () => {
  const navigate = useNavigate();
  const primaryColor = "#5CFB93";

  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [uploadedItems, setUploadedItems] = useState([]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemName || !description || !price || !image) return;
    setUploadedItems([...uploadedItems, { id: Date.now(), itemName, description, price, image }]);
    setItemName("");
    setDescription("");
    setPrice("");
    setImage(null);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-4 py-8">
      <h1 className="text-4xl font-bold mb-6 text-center" style={{ color: primaryColor }}>
        Sell Items
      </h1>

      {/* Navigation button to Buy page */}
      <button
        className="bg-gray-500 text-white px-6 py-2 rounded hover:opacity-90 mb-6"
        onClick={() => navigate("/buy")}
      >
        Go to Buy
      </button>

      {/* Upload Form */}
      <form
        className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 mb-8 flex flex-col items-center"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          placeholder="Item Name"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          style={{ borderColor: primaryColor }}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          style={{ borderColor: primaryColor }}
          required
        />
        <input
          type="text"
          placeholder="Price (in coins)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-2 border rounded mb-4"
          style={{ borderColor: primaryColor }}
          required
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="mb-4"
          required
        />
        <button
          type="submit"
          className="w-full text-white p-2 rounded hover:opacity-90"
          style={{ backgroundColor: primaryColor }}
        >
          Upload Item
        </button>
      </form>

      {/* Display Uploaded Items */}
      {uploadedItems.length > 0 && (
        <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          {uploadedItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <img
                src={item.image}
                alt={item.itemName}
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h2 className="font-bold text-lg mb-2">{item.itemName}</h2>
              <p className="text-gray-600 mb-2">{item.description}</p>
              <span className="font-semibold text-gray-800">{item.price}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sell;
