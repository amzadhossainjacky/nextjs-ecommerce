"use client";

import React, { useState } from "react";
import {
  IoSearchOutline,
  IoChevronDownOutline,
  IoCartOutline,
  IoMenuOutline,
} from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white w-full shadow-sm sticky top-0 z-50">
      {/* Upper Section: Logo & Desktop Menu */}
      <div className="max-w-[1248px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Hamburger (Mobile) & Logo */}
        <div className="flex items-center gap-3">
          {/* Mobile Hamburger Menu */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}>
            <IoMenuOutline />
          </button>

          {/* Logo Box */}
          <div className="bg-[#ffe11b] px-3 py-1.5 rounded-md flex items-center h-[32px] md:h-[36px] cursor-pointer">
            <img
              src="/fk-mp-c815b6.svg"
              alt="Flipkart Logo"
              className="h-full w-auto object-contain"
            />
          </div>
        </div>

        {/* Center: Search Bar (Desktop Only) */}
        <div className="hidden md:flex flex-grow max-w-[600px] relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl font-light">
            <IoSearchOutline />
          </div>
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
            className="w-full bg-[#f0f5ff] border border-transparent focus:border-blue-400 focus:bg-white outline-none py-2 pl-11 pr-4 rounded-lg text-black placeholder-gray-500 transition-all"
          />
        </div>

        {/* Right: Actions (Desktop) */}
        <div className="flex items-center gap-2 md:gap-8 text-[15px] md:text-[16px]">
          {/* Login - Desktop */}
          <div className="hidden md:flex items-center gap-2 cursor-pointer hover:bg-[#2874f0] hover:text-white px-4 py-1.5 rounded-lg group transition-all">
            <FaRegUserCircle className="text-xl" />
            <span className="font-normal">Login</span>
            <IoChevronDownOutline className="text-[10px] group-hover:rotate-180 transition-transform" />
          </div>

          {/* User Icon - Mobile Only */}
          <div className="md:hidden text-2xl text-gray-700">
            <FaRegUserCircle />
          </div>

          {/* Cart Section */}
          <div className="flex items-center gap-1.5 cursor-pointer">
            <IoCartOutline className="text-2xl md:text-2xl" />
            <span className="hidden md:inline font-normal">Cart</span>
          </div>

          {/* More - Desktop Only */}
          <div className="hidden md:flex items-center gap-1 cursor-pointer group">
            <span>More</span>
            <IoChevronDownOutline className="text-[10px] group-hover:rotate-180 transition-transform" />
          </div>
        </div>
      </div>

      {/* Lower Section: Search Bar (Mobile Only) */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg">
            <IoSearchOutline />
          </div>
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
            className="w-full bg-[#f0f5ff] outline-none py-2 pl-10 pr-4 rounded-md text-sm text-black placeholder-gray-400"
          />
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-[60] md:hidden"
          onClick={() => setIsOpen(false)}>
          <div
            className="w-[280px] h-full bg-white p-5 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 border-b pb-4">
              <FaRegUserCircle className="text-3xl text-gray-500" />
              <span className="font-bold text-lg">Login & Signup</span>
            </div>
            <ul className="flex flex-col gap-5 text-gray-700 font-medium">
              <li>All Categories</li>
              <li>More on Flipkart</li>
              <li>Choose Language</li>
              <li>Offer Zone</li>
              <li>Sell on Flipkart</li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
