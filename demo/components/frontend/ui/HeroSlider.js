"use client";
import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

const HeroSlider = () => {
    const slides = [
        { id: 1, img: "/img-1.webp" },
        { id: 2, img: "/img-2.png" },
        { id: 3, img: "/img-3.webp" },
    ];
    return (
        <div className="col-span-12 px-2">
            <div className="relative group w-full px-2 py-3 bg-[#f1f2f4]">
                <Swiper
                    modules={[Navigation, Autoplay, Pagination]}
                    spaceBetween={10}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{ delay: 3500, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    navigation={{
                        nextEl: ".button-next",
                        prevEl: ".button-prev",
                    }}
                    className="rounded-sm overflow-hidden"
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            <div className="w-full aspect-[16/6] md:aspect-[16/3] cursor-pointer">
                                <img
                                    src={slide.img}
                                    alt={`Slide ${slide.id}`}
                                    className="w-full h-full object-cover md:object-fill"
                                />
                            </div>
                        </SwiperSlide>
                    ))}

                    {/* --- Custom Navigation Buttons--- */}
                    <button className="button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white py-8 px-2 shadow-md rounded-r-md hidden group-hover:flex items-center justify-center transition-all">
                        <ChevronLeft size={30} className="text-gray-800" />
                    </button>

                    <button className="button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white py-8 px-2 shadow-md rounded-l-md hidden group-hover:flex items-center justify-center transition-all">
                        <ChevronRight size={30} className="text-gray-800" />
                    </button>
                </Swiper>

                {/* --- Custom Pagination Styles --- */}
                <style jsx global>{`
                    .swiper-pagination-bullet {
                        background: #fff !important;
                        opacity: 0.5;
                        width: 8px;
                        height: 8px;
                    }
                    .swiper-pagination-bullet-active {
                        background: #2874f0 !important;
                        opacity: 1;
                        width: 20px;
                        border-radius: 4px;
                        transition: width 0.3s ease;
                    }
                    .swiper-button-disabled {
                        display: none !important;
                    }
                `}</style>
            </div>
        </div>
    );
};

export default HeroSlider;
