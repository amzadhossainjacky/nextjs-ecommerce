"use client";
import React, { useState } from "react";
import {
  Search,
  ShoppingCart,
  UserCircle2,
  ChevronDown,
  Store,
  MoreVertical,
  Menu,
  X,
  Zap,
  LayoutGrid,
  Gift,
  Languages,
  CircleHelp,
  TrendingUp,
  Bell,
} from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    { name: "Minutes", img: "/nav-minutes.webp" },
    { name: "Mobiles & Tablets", img: "/nav-mobiles.webp" },
    { name: "Fashion", img: "/nav-fashion.webp", hasDropdown: true },
    { name: "Electronics", img: "/nav-electronics.webp", hasDropdown: true },
    { name: "TVs & Appliances", img: "/nav-appliances.webp" },
    { name: "Home & Furniture", img: "/nav-home.webp", hasDropdown: true },
    { name: "Flight Bookings", img: "/nav-travel.webp" },
    { name: "Beauty, Food...", img: "/nav-beauty.webp", hasDropdown: true },
    { name: "Grocery", img: "/nav-grocery.webp" },
  ];

  return (
      <div className="col-span-12 bg-amber-200 px-16 grid grid-cols-12 gap-2 h-12 justify-center items-center align-middle">
          {/* --- Overlay for Mobile Sidebar --- */}
          {/* {isMenuOpen && (
        <div
              className="fixed inset-0 bg-black/50  transition-opacity"
              onClick={() => setIsMenuOpen(false)}
            />
          )} */}
          <div className="col-span-2 items-center">
              <button
                  className="md:hidden align-middle flex"
                  onClick={() => setIsMenuOpen(true)}
              >
                  <Menu size={24} className="text-gray-700" />
              </button>
              <div className="flex flex-col cursor-pointer shrink-0 md:block hidden">
                  <img
                      src="/fk-mp-c815b6.svg"
                      alt="Flipkart"
                      className="h-6 md:h-10 object-contain"
                  />
              </div>
          </div>

          <div className="col-span-6 md:col-span-6 lg:col-span-6 flex items-center gap-4">
              <div className="flex flex-grow relative items-center">
                  <Search
                      className="absolute left-4 text-gray-500"
                      size={19}
                      strokeWidth={1.5}
                  />
                  <input
                      type="text"
                      placeholder="Search for Products, Brands and More"
                      className="w-full bg-[#f0f5ff] py-1 pl-12 pr-4 rounded-lg outline-none focus:bg-white border border-transparent focus:border-gray-300 transition-all text-[15px]"
                  />
              </div>
          </div>

          <div className="col-span-4 md:col-span-4 lg:col-span-4 flex relative gap-1 justify-around items-center">
              <div className="flex items-center gap-2 cursor-pointer hover:bg-[#2874f0] hover:text-white px-3 py-2 rounded-lg group transition-all duration-300">
                  <UserCircle2 size={22} strokeWidth={1.5} />
                  <span className="font-normal hidden sm:block">Login</span>
                  <ChevronDown
                      size={14}
                      className="group-hover:rotate-180 transition-transform"
                  />
              </div>

              <div className="flex items-center gap-2 cursor-pointer relative">
                  <ShoppingCart size={22} strokeWidth={1.5} />
                  <span className="hidden sm:block font-normal">Cart</span>
              </div>

              <div className="hidden xl:flex items-center gap-2 cursor-pointer">
                  <Store size={22} strokeWidth={1.5} />
                  <span className="font-normal">Become a Seller</span>
              </div>

              <MoreVertical
                  size={20}
                  className="text-gray-500 cursor-pointer hidden md:block"
              />
          </div>

          {/* --- Main Top Navbar --- */}

          {/* <nav className="bg-white w-full border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4"></div>

          <div className="flex items-center gap-2 md:gap-6 lg:gap-10 shrink-0"></div>
        </div>

        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <Search
              className="absolute left-3 top-2.5 text-gray-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search for Products..."
              className="w-full bg-[#f0f5ff] py-2 pl-10 pr-4 rounded-md outline-none text-sm"
            />
          </div>
        </div>
      </nav> */}
      </div>
  );
};

export default Navbar;
