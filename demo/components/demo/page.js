"use client";
import React, { useState } from "react";
import Navbar from "../frontend/ui/Navbar";

const Page = () => {
  return (
    // <div className="min-h-screen bg-[#cfdfff]  mx-auto grid grid-cols-12 gap-2">
    <div className="min-h-screen mx-auto grid grid-cols-12 gap-2 items-start bg-gray-200" >
        {/* // <div className="col-span-2 bg-red-500">
        //   <h1>asdasd</h1>
        // </div>
        // <div className="col-span-10 sm:col-span-6 bg-red-500">
        //   <h1>asdasd</h1>
        // </div>
        // <div className="col-span-4 bg-red-500 hidden sm:block">
        //   <h1>asdasd</h1>
        // </div> */}
      
        <Navbar></Navbar>
    </div>
  );
};

export default Page;
