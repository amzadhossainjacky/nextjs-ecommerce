"use client";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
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


const Slider = dynamic(() => import("./Slider"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[200px] md:h-[380px] bg-gray-200 animate-pulse rounded-sm my-2" />
  ),
});

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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

  if (!mounted) return null;

  return (
    <div className="w-full bg-[#f1f2f4] min-h-screen">
      {/* --- Overlay & Mobile Sidebar --- */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[100]"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white z-[101] transform transition-transform duration-300 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="bg-[#2874f0] text-white p-4 flex items-center justify-between font-bold">
          <div className="flex items-center gap-2">
            <UserCircle2 size={24} /> Login & Signup
          </div>
          <button onClick={() => setIsMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <div className="py-2 overflow-y-auto h-[calc(100vh-60px)]">
          <ul className="text-sm font-medium text-gray-700">
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <Zap size={18} /> SuperCoin Zone
            </li>
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <LayoutGrid size={18} /> All Categories
            </li>
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <Gift size={18} /> Coupons
            </li>
            <hr className="my-2 border-gray-100" />
            <li className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100">
              <CircleHelp size={18} /> Help Center
            </li>
          </ul>
        </div>
      </div>

      {/* --- Main Grid Container --- */}
      <div className="flex flex-col gap-2">
        {/* --- First Row: Main Navbar --- */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <nav className="max-w-[1248px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4 md:gap-8">
            <div className="flex items-center gap-4">
              <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
                <Menu size={24} />
              </button>
              <div className="flex flex-col shrink-0">
                <img
                  src="/fk-mp-c815b6.svg"
                  alt="Flipkart"
                  className="h-6 md:h-10 object-contain"
                />
                <span className="text-[10px] italic text-gray-400">
                  Explore{" "}
                  <span className="text-yellow-500 font-bold">Plus ✨</span>
                </span>
              </div>
            </div>

            <div className="hidden md:flex flex-grow max-w-[600px] relative items-center">
              <Search className="absolute left-4 text-gray-400" size={19} />
              <input
                type="text"
                placeholder="Search for Products, Brands and More"
                className="w-full bg-[#f0f5ff] py-2.5 pl-12 pr-4 rounded-lg outline-none focus:bg-white border border-transparent focus:border-[#2874f0] transition-all"
              />
            </div>

            <div className="flex items-center gap-4 lg:gap-8 shrink-0">
              <div className="flex items-center gap-2 hover:bg-[#2874f0] hover:text-white px-3 py-2 rounded-lg group transition-all cursor-pointer">
                <UserCircle2 size={20} />{" "}
                <span className="hidden md:block">Login</span>{" "}
                <ChevronDown
                  size={14}
                  className="group-hover:rotate-180 transition-transform"
                />
              </div>
              <div className="flex items-center gap-2 cursor-pointer">
                <ShoppingCart size={20} />{" "}
                <span className="hidden md:block font-normal">Cart</span>
              </div>
              <div className="hidden lg:flex items-center gap-2 cursor-pointer font-normal">
                <Store size={20} /> Become a Seller
              </div>
            </div>
          </nav>
          {/* Mobile Search */}
          <div className="md:hidden px-4 pb-3">
            <div className="relative">
              <Search
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-[#f0f5ff] py-2 pl-10 pr-4 rounded-md outline-none text-sm"
              />
            </div>
          </div>
        </header>

        {/* --- Second Row: Categories Grid --- */}
        <section className="bg-white shadow-sm overflow-x-auto scrollbar-hide mx-auto w-full max-w-[1248px] md:rounded-sm">
          <div className="flex items-center justify-between gap-6 px-4 py-3 min-w-max md:min-w-0">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="flex flex-col items-center group cursor-pointer shrink-0">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-16 h-16 object-contain group-hover:scale-105 transition-transform"
                />
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[12px] md:text-[14px] font-semibold text-gray-800">
                    {cat.name}
                  </span>
                  {cat.hasDropdown && (
                    <ChevronDown
                      size={12}
                      className="text-gray-400 group-hover:rotate-180 transition-transform"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Third Row: Slider Grid */}
        <main className="max-w-[1248px] mx-auto w-full">
          <Slider />
        </main>
      </div>
    </div>
  );
};

export default Navbar;
