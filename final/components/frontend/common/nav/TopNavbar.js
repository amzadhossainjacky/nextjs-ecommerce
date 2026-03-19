"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  Search,
  ShoppingCart,
  UserCircle2,
  ChevronDown,
  Store,
  MoreVertical,
  Menu,
  X,
} from "lucide-react";

const Logo = () => (
  <div className="flex items-center cursor-pointer shrink-0 md:block hidden">
    <Image
      src="/frontend/images/logo/fk-mp-c815b6.svg"
      alt="Flipkart"
      width={120}
      height={40}
      className="h-6 md:h-10 object-contain"
    />
  </div>
);

const SearchBar = () => (
  <div className="col-span-6 md:col-span-6 lg:col-span-6 flex items-center gap-4">
    <div className="flex flex-grow relative items-center">
      <Search className="absolute left-4 text-gray-500" size={19} strokeWidth={1.5} />
      <input
        type="text"
        placeholder="Search for Products, Brands and More"
        className="w-full bg-[#f0f5ff] py-2 pl-12 pr-4 rounded-lg outline-none focus:bg-white border border-transparent focus:border-gray-300 transition-all text-[15px]"
      />
    </div>
  </div>
);

const Actions = () => (
  <div className="col-span-4 md:col-span-4 lg:col-span-4 flex relative gap-1 justify-around items-center">
    <div className="flex items-center gap-2 cursor-pointer hover:bg-[#2874f0] hover:text-white px-3 py-2 rounded-lg group transition-all duration-300">
      <UserCircle2 size={22} strokeWidth={1.5} />
      <span className="font-normal hidden sm:block">Login</span>
      <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
    </div>

    <div className="flex items-center gap-2 cursor-pointer relative">
      <ShoppingCart size={22} strokeWidth={1.5} />
      <span className="hidden sm:block font-normal">Cart</span>
    </div>

    <div className="hidden xl:flex items-center gap-2 cursor-pointer">
      <Store size={22} strokeWidth={1.5} />
      <span className="font-normal">Become a Seller</span>
    </div>

    <MoreVertical size={20} className="text-gray-500 cursor-pointer hidden md:block" />
  </div>
);

const TopNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 transition-opacity z-40"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="fixed left-0 top-0 bottom-0 w-64 bg-white z-50 p-4">
            <div className="flex items-center justify-between mb-4">
              <Logo />
              <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col gap-3">
              <a href="/login" className="px-2 py-2 rounded hover:bg-gray-100">Login</a>
              <a href="/cart" className="px-2 py-2 rounded hover:bg-gray-100">Cart</a>
              <a href="/seller" className="px-2 py-2 rounded hover:bg-gray-100">Become a Seller</a>
            </nav>
          </div>
        </>
      )}

      <div className="col-span-12 bg-white px-6 md:px-16 grid grid-cols-12 gap-2 h-16 justify-center items-center align-middle">
        <div className="col-span-2 flex items-center gap-3">
          <button className="md:hidden align-middle flex" onClick={() => setIsMenuOpen(true)}>
            <Menu size={24} className="text-gray-700" />
          </button>
          <Logo />
        </div>

        <SearchBar />

        <Actions />
      </div>
    </>
  );
};

export default TopNavbar;
