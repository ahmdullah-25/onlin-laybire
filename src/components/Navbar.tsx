import React, { useState } from "react";
import LoginModal from "./LoginModal";
import SignupModal from "./SignupModal";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const menuItems = [
    { name: "প্রশ্নব্যাংক", color: "from-pink-500 to-red-500" },
    { name: "ক্লাস", color: "from-indigo-500 to-purple-500" },
    { name: "পরীক্ষা", color: "from-green-400 to-teal-500" },
    { name: "PDF", color: "from-yellow-400 to-orange-500" },
    { name: "তথ্য", color: "from-blue-400 to-cyan-500" },
    { name: "কোর্স", color: "from-purple-400 to-pink-500" },
    { name: "কেয়ার", color: "from-red-400 to-pink-500" },
  ];

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold text-blue-600 animate-bounce cursor-pointer">
                MyLibrary
              </h1>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-3 items-center">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href="#"
                  className={`px-3 py-1 font-semibold rounded-lg bg-gradient-to-r ${item.color} bg-clip-text text-transparent transform transition hover:scale-110 hover:rotate-1 hover:shadow-lg duration-300`}
                >
                  {item.name}
                </a>
              ))}

              {/* Log In / Sign Up */}
              <button
                onClick={() => setShowLogin(true)}
                className="px-4 py-1 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transform hover:scale-105 transition"
              >
                Log In
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="px-4 py-1 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-105 transform transition"
              >
                Sign Up
              </button>
            </nav>

            {/* Mobile Hamburger */}
            <div className="md:hidden flex items-center">
              <button
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
                onClick={() => setIsOpen(!isOpen)}
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      isOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-md">
            <nav className="px-2 pt-2 pb-4 space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href="#"
                  className={`block px-3 py-2 rounded-lg font-semibold bg-gradient-to-r ${item.color} text-white hover:scale-105 transform transition`}
                >
                  {item.name}
                </a>
              ))}
              <button
                onClick={() => setShowLogin(true)}
                className="block px-3 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:scale-105 transform transition"
              >
                Log In
              </button>
              <button
                onClick={() => setShowSignup(true)}
                className="block px-3 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-105 transform transition"
              >
                Sign Up
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Modals */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} />}
    </>
  );
};

export default Navbar;
