"use client";

import React from "react";
import Link from "next/link";
import {
  Facebook,
  Twitter,
  Youtube,
  Briefcase,
  HelpCircle,
  Gift,
  Store,
} from "lucide-react";
import { FOOTER_DATA } from "@/app/Data/FooterData";


const BottomBarItem = ({ href, icon, label }) => (
  <Link
    href={href}
    className="flex items-center gap-2 hover:text-[#2874f0] transition-colors">
    {icon}
    <span>{label}</span>
  </Link>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#212121] text-white font-sans text-[12px] border-t border-[#3a3a3a]">
    
      <div className="max-w-[1280px] mx-auto px-4 py-10 grid grid-cols-12 gap-y-8 md:gap-x-4">
 
        <div className="col-span-12 lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {FOOTER_DATA.map((section) => (
            <div key={section.title}>
              <h3 className="text-[#878787] font-medium mb-3 uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-1.5 font-semibold">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="hover:underline transition-all duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ADDRESS SECTION */}
        <div className="col-span-12 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t lg:border-t-0 lg:border-l border-[#454d5e] pt-8 lg:pt-0 lg:pl-8">
          <div>
            <h3 className="text-[#878787] font-medium mb-3 uppercase">
              Mail Us:
            </h3>
            <address className="not-italic leading-5 text-gray-200">
              Flipkart Internet Private Limited,
              <br />
              Buildings Alyssa, Begonia & Clove,
              <br />
              Embassy Tech Village, Outer Ring Road,
              <br />
              Devarabeesanahalli Village, Bengaluru, 560103,
              <br />
              Karnataka, India
            </address>
            <div className="mt-4">
              <h3 className="text-[#878787] font-medium mb-2 uppercase">
                Social:
              </h3>
              <div className="flex gap-4">
                <Link
                  href="#"
                  className="hover:text-blue-500 transition-colors">
                  <Facebook size={18} />
                </Link>
                <Link href="#" className="hover:text-sky-400 transition-colors">
                  <Twitter size={18} />
                </Link>
                <Link href="#" className="hover:text-red-600 transition-colors">
                  <Youtube size={18} />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-[#878787] font-medium mb-3 uppercase">
              Registered Office:
            </h3>
            <address className="not-italic leading-5 text-gray-200">
              Flipkart Internet Private Limited,
              <br />
              CIN : U51109KA2012PTC066107
              <br />
              Telephone:{" "}
              <Link
                href="tel:044-45614700"
                className="text-[#2874f0] font-bold">
                044-45614700
              </Link>
            </address>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-[#454d5e] bg-[#212121]">
        <div className="max-w-[1280px] mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center md:justify-start gap-4 lg:gap-8 font-medium">
            <BottomBarItem
              href="/seller"
              icon={<Store size={14} className="text-[#ff9f00]" />}
              label="Become a Seller"
            />
            <BottomBarItem
              href="/ads"
              icon={<Briefcase size={14} className="text-[#ff9f00]" />}
              label="Advertise"
            />
            <BottomBarItem
              href="/gift"
              icon={<Gift size={14} className="text-[#ff9f00]" />}
              label="Gift Cards"
            />
            <BottomBarItem
              href="/help"
              icon={<HelpCircle size={14} className="text-[#ff9f00]" />}
              label="Help Center"
            />
            <span className="text-[#878787]">
              © 2007-{currentYear} Flipkart.com
            </span>
          </div>
          <img
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-c454fb.svg"
            alt="Payments"
            className="h-6"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
