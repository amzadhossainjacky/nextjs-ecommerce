"use client";
import React, { useState } from "react";
import Navbar from "../frontend/ui/Navbar";
import BottomNav from "../frontend/ui/BottomNav";
import HeroSlider from "../frontend/ui/HeroSlider";

const Page = () => {
  return (
      // <div className="min-h-screen bg-[#cfdfff]  mx-auto grid grid-cols-12 gap-2">
      <div className="min-h-screen bg-[rgb(215,228,255)] justify-center max-w-full">
          <div className="mx-auto grid grid-cols-12 gap-2 ">
              <Navbar></Navbar>
              <BottomNav></BottomNav>
              <HeroSlider></HeroSlider>
          </div>
      </div>
  );
};

export default Page;
