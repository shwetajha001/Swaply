import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const primaryColor = "#5CFB93";
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Navigate back to Home page
    navigate("/");
  };

  return (
    <nav
      className="w-full p-4 shadow-md flex justify-between items-center"
      style={{ backgroundColor: primaryColor }}
    >
      <h1 className="text-white text-xl font-bold">Swaply</h1>
      <div className="space-x-6 flex items-center">
        <Link to="/" className="text-white hover:text-gray-200">
          Home
        </Link>
        <a href="#about" className="text-white hover:text-gray-200">
          About
        </a>
        <a href="#contact" className="text-white hover:text-gray-200">
          Contact
        </a>
        <Link to="/profile" className="text-white hover:text-gray-200">
          Profile
        </Link>

        {/* Show Logout button only on Profile page */}
        {location.pathname === "/profile" && (
          <button
            onClick={handleLogout}
            className="ml-4 bg-white text-black px-3 py-1 rounded hover:opacity-90"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
