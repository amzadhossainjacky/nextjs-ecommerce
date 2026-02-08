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
    <div className="w-full bg-[#f1f2f4]">
      {/* --- Overlay for Mobile Sidebar --- */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[100] transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* --- Mobile Sidebar (Drawer) --- */}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white z-[101] transform transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="bg-[#2874f0] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <UserCircle2 size={24} />
            <span className="font-bold">Login & Signup</span>
          </div>
          <button onClick={() => setIsMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-60px)] py-2">
          {/* Dummy Menu Items */}
          <ul className="text-sm font-medium text-gray-700">
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <Zap size={18} className="text-gray-500" /> SuperCoin Zone
            </li>
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <LayoutGrid size={18} className="text-gray-500" /> All Categories
            </li>
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <TrendingUp size={18} className="text-gray-500" /> Trending Stores
            </li>
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <Gift size={18} className="text-gray-500" /> Coupons & Offers
            </li>
            <hr className="my-2" />
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <Languages size={18} className="text-gray-500" /> Choose Language
            </li>
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <Bell size={18} className="text-gray-500" /> Notifications
            </li>
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <CircleHelp size={18} className="text-gray-500" /> Help Center
            </li>
          </ul>
        </div>
      </div>

      {/* --- Main Top Navbar --- */}
      <nav className="bg-white w-full border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
              <Menu size={24} className="text-gray-700" />
            </button>
            <div className="flex flex-col cursor-pointer shrink-0">
              <img
                src="/fk-mp-c815b6.svg"
                alt="Flipkart"
                className="h-6 md:h-10 object-contain"
              />
              <div className="flex items-center gap-1 text-[11px] italic text-gray-400 -mt-0.5">
                <span>Explore</span>
                <span className="text-yellow-500 font-bold flex items-center gap-0.5">
                  Plus ✨
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex flex-grow max-w-[700px] relative items-center">
            <Search
              className="absolute left-4 text-gray-500"
              size={19}
              strokeWidth={1.5}
            />
            <input
              type="text"
              placeholder="Search for Products, Brands and More"
              className="w-full bg-[#f0f5ff] py-2.5 pl-12 pr-4 rounded-lg outline-none focus:bg-white border border-transparent focus:border-gray-300 transition-all text-[15px]"
            />
          </div>

          <div className="flex items-center gap-2 md:gap-6 lg:gap-10 shrink-0">
            <div className="flex items-center gap-2 cursor-pointer hover:bg-[#2874f0] hover:text-white px-3 py-2 rounded-lg group transition-all duration-300">
              <UserCircle2 size={22} strokeWidth={1.5} />
              <span className="font-normal hidden md:block">Login</span>
              <ChevronDown
                size={14}
                className="group-hover:rotate-180 transition-transform"
              />
            </div>

            <div className="flex items-center gap-2 cursor-pointer relative">
              <ShoppingCart size={22} strokeWidth={1.5} />
              <span className="hidden md:block font-normal">Cart</span>
            </div>

            <div className="hidden lg:flex items-center gap-2 cursor-pointer group">
              <Store size={22} strokeWidth={1.5} />
              <span className="font-normal">Become a Seller</span>
            </div>

            <MoreVertical
              size={20}
              className="text-gray-500 cursor-pointer hidden md:block"
            />
          </div>
        </div>

        {/* Mobile Search Bar */}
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
      </nav>

      {/* --- Second Nav: Category Bar --- */}
      <div className="bg-white shadow-sm overflow-x-auto scrollbar-hide py-3 md:py-4">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between gap-8 min-w-max md:min-w-0">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="flex flex-col items-center group cursor-pointer shrink-0">
              <div className="w-16 h-16 md:w-18 md:h-18 mb-1 overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[13px] md:text-[14px] font-semibold text-[#212121] group-hover:text-[#2874f0]">
                  {cat.name}
                </span>
                {cat.hasDropdown && (
                  <ChevronDown
                    size={12}
                    className="text-gray-400 group-hover:text-[#2874f0] transition-transform group-hover:rotate-180"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
