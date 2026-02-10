"use client";
import React, { useState } from "react";
import Navbar from "../frontend/ui/Navbar";
import BottomNav from "../frontend/ui/BottomNav";
import HeroSlider from "../frontend/ui/HeroSlider";
import FeatureCard from "../frontend/ui/FeatureCard";


const Page = () => {
  return (
      // <div className="min-h-screen bg-[#cfdfff]  mx-auto grid grid-cols-12 gap-2">
      <div className="min-h-screen bg-gray-100 justify-center max-w-full">
          <div className="mx-auto grid grid-cols-12 gap-2 ">
              <Navbar></Navbar>
              <BottomNav></BottomNav>
              <HeroSlider></HeroSlider>
              <FeatureCard></FeatureCard>

              
          </div>
      </div>
  );
};

export default Page;
