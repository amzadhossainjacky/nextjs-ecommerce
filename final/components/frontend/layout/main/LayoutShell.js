"use client";
import React from "react";
import { usePathname } from "next/navigation";
import TopNavbar from "@/components/frontend/common/nav/TopNavbar";
import Footer from "@/components/frontend/common/footer/Footer";

import HeroSlider from "@/components/frontend/shared/slider/HeroSlider";

function GuestShell({ children }) {
  return (
    <>
      <TopNavbar />
      {children}
      <Footer />
    </>
  );
}

function CustomerShell({ children }) {
  return (
    <>
      <header>Customer Header</header>
      <main>{children}</main>
      <footer>Customer Footer</footer>
    </>
  );
}

export default function AppShell({ user, children }) {
  const pathname = usePathname();

  const isCustomerRoute = pathname.startsWith("/customer");

  const shouldUseCustomerShell = user?.role === "customer" && isCustomerRoute;

  if (shouldUseCustomerShell) {
    return <CustomerShell>{children}</CustomerShell>;
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 justify-center max-w-full">
        <div className="mx-auto grid grid-cols-12 gap-2">
          <GuestShell>{children}</GuestShell>
        </div>
      </div>
      
    </>
  );
}
