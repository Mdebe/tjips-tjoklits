"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "/cakes/cake1.jpg",
    subtitle: "Custom Birthday Cakes",
  },
  {
    image: "/cakes/cake2.jpg",
    subtitle: "Luxury Wedding Cakes",
  },
  {
    image: "/cakes/cake3.jpg",
    subtitle: "Belgian Chocolate Gift Packs",
  },
  {
    image: "/cakes/cake5.jpg",
    subtitle: "Baking Classes (Mon & Tues)",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

      {/* BACKGROUND SLIDER */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={slide.image}
            src={slide.image}
            initial={{ opacity: 0, x: 40, scale: 1.03 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -40, scale: 1.03 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-pink-500/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative z-20 max-w-2xl px-6 py-8 bg-white/90 rounded-3xl shadow-xl">

        {/* BRAND BADGE */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-sm tracking-widest uppercase text-pink-500"
        >
          Premium Bakery Studio
        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-gray-900 mb-3"
        >
          Tjips & Tjoklits
        </motion.h1>

        {/* TAGLINE */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gray-600 text-sm mb-4"
        >
          Crafted with passion. Designed to impress.
        </motion.p>

        {/* SUBTITLE */}
        <AnimatePresence mode="wait">
          <motion.p
            key={slide.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="text-lg text-gray-700"
          >
            {slide.subtitle}
          </motion.p>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 flex justify-center gap-4"
        >
          <a
            href="/order"
            className="bg-pink-500 text-white px-6 py-3 rounded-xl hover:scale-105 hover:bg-pink-600 transition font-medium shadow-md"
          >
            Order Now
          </a>

          <a
            href="/classes"
            className="border border-gray-300 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            View Classes
          </a>
        </motion.div>

      </div>

      {/* SLIDE INDICATORS */}
      <div className="absolute bottom-6 flex gap-2 z-20">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>

    </section>
  );
}