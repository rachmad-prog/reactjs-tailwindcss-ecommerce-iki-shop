import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-white dark:bg-zinc-900 shadow-sm sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wider text-red-500 uppercase">
          Iki-Shop
        </div>

        {/* Links Menu */}
        <div className="hidden md:flex space-x-6 text-gray-600 dark:text-gray-300 font-semibold">
          <a href="#home" className="text-red-500">
            Home
          </a>
          <a href="#shop" className="hover:text-red-500 transition-colors">
            Shop
          </a>
          <a href="#about" className="hover:text-red-500 transition-colors">
            About
          </a>
          <a href="#blogs" className="hover:text-red-500 transition-colors">
            Blogs
          </a>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Search..."
              className="w-48 focus:w-60 bg-gray-100 dark:bg-zinc-800 text-sm px-4 py-1.5 rounded-full outline-none border border-transparent focus:border-red-500 transition-all text-gray-800 dark:text-white"
            />
          </div>

          {/* Cart Icon */}
          <button className="relative p-2 text-gray-600 dark:text-gray-300">
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
