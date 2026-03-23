"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);

  const whatsappNumber: string = "0829229081";

  const navItems: string[] = [
    "Home",
    "Order",
    "Classes",
    "Shop",
    "About Us",
    "Contact Us",
  ];

  const getHref = (item: string): string => {
    switch (item) {
      case "Home":
        return "/";
      case "About Us":
        return "/about";
      case "Contact Us":
        return "/contact";
      case "Order":
        return "/order";
      case "Classes":
        return "/classes";
      case "Shop":
        return "/shop";
      default:
        return "/";
    }
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/80 border-b border-pink-100"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        {/* BRAND */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="Tjips & Tjoklits Logo"
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover shadow-md"
          />

          <div className="leading-tight">
            <h1 className="font-bold text-lg text-pink-500 tracking-tight">
              Tjips & Tjoklits
            </h1>
            <p className="text-[11px] text-gray-500 hidden sm:block">
              Luxury Cakes & Chocolates
            </p>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-6 items-center">

          {navItems.map((item) => {
            const isOrder = item === "Order";

            return (
              <Link
                key={item}
                href={getHref(item)}
                className={`transition-all duration-300 font-medium ${
                  isOrder
                    ? "bg-pink-500 text-white px-5 py-2 rounded-full hover:bg-pink-600 hover:scale-105 shadow-md"
                    : "text-gray-700 hover:text-pink-500 hover:scale-105"
                }`}
              >
                {item}
              </Link>
            );
          })}

          {/* WhatsApp */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pink-500 text-white px-5 py-2 rounded-full font-medium shadow-md hover:bg-green-600 hover:scale-105 transition"
          >
            WhatsApp Us
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          aria-label="Toggle menu"
          className="md:hidden text-pink-500 text-3xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-pink-100 px-6 py-5 flex flex-col gap-5"
          >
            {navItems.map((item) => {
              const isOrder = item === "Order";

              return (
                <Link
                  key={item}
                  href={getHref(item)}
                  onClick={() => setOpen(false)}
                  className={`text-lg font-medium transition ${
                    isOrder
                      ? "bg-pink-500 text-white px-4 py-2 rounded-full w-fit"
                      : "text-gray-700 hover:text-pink-500"
                  }`}
                >
                  {item}
                </Link>
              );
            })}

            {/* WhatsApp Mobile */}
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-pink-500 text-white px-4 py-2 rounded-full w-fit font-medium shadow-md"
            >
              WhatsApp Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}