"use client";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Slider = () => {
  const [mounted, setMounted] = useState(false);


  useEffect(() => {
    setMounted(true);
  }, []);

  const slides = [
    { id: 1, img: "/img-1.webp" },
    { id: 2, img: "/img-2.png" },
    { id: 3, img: "/img-3.webp" },
  ];

  
  if (!mounted) {
    return (
      <div className="w-full h-[180px] md:h-[300px] lg:h-[380px] bg-gray-200 animate-pulse m-2 rounded-sm" />
    );
  }

  return (
    <div className="relative group w-full px-2 py-2 bg-[#f1f2f4]">
      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        spaceBetween={8}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{
          clickable: true,
          dynamicBullets: false,
        }}
        navigation={{
          nextEl: ".button-next",
          prevEl: ".button-prev",
        }}
        className="rounded-sm overflow-hidden shadow-sm">
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="w-full h-[180px] md:h-[300px] lg:h-[380px] cursor-pointer">
              <img
                src={slide.img}
                alt={`Slide ${slide.id}`}
                className="w-full h-full object-cover md:object-fill"
                loading="eager"
              />
            </div>
          </SwiperSlide>
        ))}

        {/* --- Flipkart Style Navigation Buttons --- */}
        <button className="button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white py-6 md:py-10 px-2 shadow-md rounded-r-md hidden group-hover:flex items-center justify-center transition-opacity hover:bg-gray-50 border border-gray-100">
          <ChevronLeft size={24} className="text-gray-900" />
        </button>

        <button className="button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white py-6 md:py-10 px-2 shadow-md rounded-l-md hidden group-hover:flex items-center justify-center transition-opacity hover:bg-gray-50 border border-gray-100">
          <ChevronRight size={24} className="text-gray-900" />
        </button>
      </Swiper>

      {/* --- Optimized Pagination Styles --- */}
      <style jsx global>{`
        .swiper-pagination-bullet {
          background: #fff !important;
          opacity: 0.6;
          width: 7px;
          height: 7px;
          margin: 0 4px !important;
        }
        .swiper-pagination-bullet-active {
          background: #2874f0 !important;
          opacity: 1;
          width: 18px;
          border-radius: 4px;
          transition: all 0.3s ease;
        }
        .swiper-pagination {
          bottom: 15px !important;
        }
      `}</style>
    </div>
  );
};

export default Slider;
