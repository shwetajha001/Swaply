import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const Home = () => {
  const [signedUp, setSignedUp] = useState(false);
  const navigate = useNavigate();
  const primaryColor = "#5CFB93";

  const handleSignup = (e) => {
    e.preventDefault();
    setSignedUp(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center">
      <div className="w-full flex flex-col items-center px-4 py-6 max-w-4xl">
        {/* Logo */}
        <img src={logo} alt="Swaply Logo" className="w-32 h-32 mb-4" />

        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4">Welcome to Swaply</h1>
          <p className="text-xl text-gray-700">
            Swap and barter your products easily with our secure platform.
          </p>
        </div>

        {/* Signup / Login Section */}
        <div className="w-full max-w-md flex flex-col items-center">
          {/* Signup Form */}
          {!signedUp && (
            <div className="bg-white p-8 rounded-lg shadow-md w-full mb-4">
              <h2
                className="text-2xl font-bold mb-6 text-center"
                style={{ color: primaryColor }}
              >
                Sign Up
              </h2>
              <form
                onSubmit={handleSignup}
                className="space-y-4 flex flex-col items-center"
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full p-2 border rounded"
                  style={{ borderColor: primaryColor }}
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-2 border rounded"
                  style={{ borderColor: primaryColor }}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-2 border rounded"
                  style={{ borderColor: primaryColor }}
                  required
                />
                <button
                  type="submit"
                  className="w-full text-white p-2 rounded hover:opacity-90"
                  style={{ backgroundColor: primaryColor }}
                >
                  Sign Up
                </button>
              </form>
            </div>
          )}

          {/* Success & Login Form */}
          {signedUp && (
            <div className="bg-white p-8 rounded-lg shadow-md text-center w-full mb-4">
              <p
                className="mb-4 font-semibold text-lg"
                style={{ color: primaryColor }}
              >
                Signed up successfully!
              </p>
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: primaryColor }}
              >
                Login
              </h2>
              <form
                onSubmit={handleLogin}
                className="space-y-4 flex flex-col items-center"
              >
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-2 border rounded"
                  style={{ borderColor: primaryColor }}
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-2 border rounded"
                  style={{ borderColor: primaryColor }}
                  required
                />
                <button
                  type="submit"
                  className="w-full text-white p-2 rounded hover:opacity-90"
                  style={{ backgroundColor: primaryColor }}
                >
                  Login
                </button>
              </form>
            </div>
          )}
        </div>

        {/* About Section */}
        <section
          id="about"
          className="w-full text-center my-16 px-4"
        >
          <h2
            className="text-3xl font-bold mb-4"
            style={{ color: primaryColor }}
          >
            About Swaply
          </h2>
          <p className="text-gray-700 text-lg mb-4">
            Swaply is a secure platform designed specifically for students, allowing
            them to swap and barter their items with each other easily. Whether it's
            books, gadgets, or accessories, students can exchange items in a
            trustworthy environment.
          </p>
          <p className="text-gray-700 text-lg">
            Users earn coins by swapping their items, which can then be redeemed to
            buy other products at lower rates. This system encourages recycling,
            sharing, and helps students save money while making the swapping process
            fun and rewarding.
          </p>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="w-full text-center my-16 px-4"
        >
          <h2
            className="text-3xl font-bold mb-4"
            style={{ color: primaryColor }}
          >
            Contact Us
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            Have any questions or queries? Fill out the form below and we will get back to you.
          </p>
          <form className="bg-white shadow-md rounded-lg p-6 space-y-4 mx-auto max-w-md flex flex-col items-center">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-2 border rounded"
              style={{ borderColor: primaryColor }}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-2 border rounded"
              style={{ borderColor: primaryColor }}
              required
            />
            <textarea
              placeholder="Your Message or Query"
              className="w-full p-2 border rounded"
              style={{ borderColor: primaryColor }}
              rows="5"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full text-white p-2 rounded hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              Submit
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="w-full bg-gray-100 text-center py-6 mt-auto">
          <p className="text-gray-600">&copy; 2025 Swaply. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default Home;
