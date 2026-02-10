"use client";
import React, { useState } from "react";
import {
    ChevronDown,
} from "lucide-react";

const BottomNav = () => {

    const categories = [
        { name: "Minutes", img: "/nav-minutes.webp" },
        { name: "Mobiles & Tablets", img: "/nav-mobiles.webp" },
        { name: "Fashion", img: "/nav-fashion.webp", hasDropdown: true },
        {
            name: "Electronics",
            img: "/nav-electronics.webp",
            hasDropdown: true,
        },
        { name: "TVs & Appliances", img: "/nav-appliances.webp" },
        { name: "Home & Furniture", img: "/nav-home.webp", hasDropdown: true },
        { name: "Flight Bookings", img: "/nav-travel.webp" },
        { name: "Beauty, Food...", img: "/nav-beauty.webp", hasDropdown: true },
    ];

    return (
        <div className="col-span-10 px-4 py-4 my-1 col-start-2 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between overflow-x-auto scrollbar-hide">
                {categories.map((cat, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center group cursor-pointer shrink-0 min-w-[100px] px-2"
                    >
                        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 mb-1">
                            <img
                                src={cat.img}
                                alt={cat.name}
                                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                            />
                        </div>

                        <div className="flex items-center gap-1">
                            <span className="text-[12px] md:text-[14px] font-semibold text-[#212121] group-hover:text-[#2874f0]">
                                {cat.name}
                            </span>

                            {cat.hasDropdown && (
                                <ChevronDown
                                    size={12}
                                    className="text-gray-400 group-hover:text-[#2874f0] transition-transform duration-300 group-hover:rotate-180"
                                />
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BottomNav;

