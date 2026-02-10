"use client";
import React, { useState } from "react";
import {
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

const FeatureCard = () => {
  return (
    <div className="col-span-12 grid grid-cols-12 gap-2 p-2  mx-2">
      <div className="col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-4 p-2  grid grid-cols-12 gap-2 bg-white">
        <div className="col-span-12 rounded-sm flex justify-between items-center px-2 py-4">
          <h2 className="text-3xl font-semibold text-gray-800">
            Feature Card 1
          </h2>
          <div className="w-8 h-8 rounded-full  bg-blue-500 flex items-center justify-center">
            <TrendingUp size={20} className="text-white" />
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
        
        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
        
        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
      </div>
      <div className="col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-4 p-2  grid grid-cols-12 gap-2 bg-white">
        <div className="col-span-12 rounded-sm flex justify-between items-center px-2 py-4">
          <h2 className="text-3xl font-semibold text-gray-800">
            Feature Card 2
          </h2>
          <div className="w-8 h-8 rounded-full  bg-blue-500 flex items-center justify-center">
            <TrendingUp size={20} className="text-white" />
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
        
        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
        
        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
      </div>
      <div className="col-span-12 sm:col-span-12 md:col-span-6 lg:col-span-6 xl:col-span-4 p-2  grid grid-cols-12 gap-2 bg-white">
        <div className="col-span-12 rounded-sm flex justify-between items-center px-2 py-4">
          <h2 className="text-3xl font-semibold text-gray-800">
            Feature Card 3
          </h2>
          <div className="w-8 h-8 rounded-full  bg-blue-500 flex items-center justify-center">
            <TrendingUp size={20} className="text-white" />
          </div>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>

        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
        
        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
        
        <div className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-6 rounded-sm p-4 border-2 border-gray-300 ">
          <div className="w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
            <img
              src="/product1.webp"
              alt="Feature 1"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-lg font-bold text-gray-700 mt-2">
            Amazing Product 1
          </h4>
          <p className="text-sm text-gray-500">Best in class features</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
