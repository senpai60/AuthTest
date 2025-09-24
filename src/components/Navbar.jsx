import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-gray-800 shadow-md">
      {/* Logo Section */}
      <div className="text-2xl font-bold tracking-wide">MySite</div>

      {/* Navigation Links */}
      <div className="hidden md:flex space-x-8">
        <a href="/" className="hover:text-blue-400 transition">
          Home
        </a>
        
        <a href="/signup" className="hover:text-blue-400 transition">
          Signup
        </a>
        <a href="/login" className="hover:text-blue-400 transition">
          Login
        </a>
        <a href="/profile" className="hover:text-blue-400 transition">
          Profile
        </a>
      </div>

      {/* Profile Icon */}
      <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="white"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 7.5a3.75 3.75 0 11-7.5 
              0 3.75 3.75 0 017.5 0zM4.5 
              20.25a8.25 8.25 0 1115 0v.75H4.5v-.75z"
          />
        </svg>
      </div>
    </nav>
  );
};

export default Navbar;
