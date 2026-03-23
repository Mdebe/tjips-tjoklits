"use client";

import { useEffect, useState } from "react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Nicolaas Hattingh",
      text:
        "Blown away by the quality of ingredients. Every bite is nostalgic and premium.",
      rating: 5,
    },
    {
      name: "Megan Prinsloo",
      text:
        "The cake came out exactly like the picture and tasted amazing!",
      rating: 5,
    },
    {
      name: "GreenClaw Pty Ltd",
      text:
        "Always delivers exactly what we order. Amazing talent and consistency.",
      rating: 5,
    },
    {
      name: "tr3300 oogimook",
      text:
        "Very inconsistent quality. Last cake was dry.",
      rating: 1,
    },
    {
      name: "Nosipho Mseleje",
      text:
        "Cake collapsed shortly after collection. Not happy.",
      rating: 1,
    },
    {
      name: "Leoni le Roux",
      text:
        "Best shop in town! Everything under one roof.",
      rating: 5,
    },

    // 🔥 NEW DATA ADDED
    {
      name: "Nick Schoonwinkel",
      text: "The best cakes in Africa.",
      rating: 5,
    },
    {
      name: "Liesl",
      text: "You pay for what you receive.",
      rating: 5,
    },
    {
      name: "Jabu Ntuli",
      text: "Excellent service.",
      rating: 5,
    },
    {
      name: "Pauline Hibbert Photography",
      text: "Awesome classes and baker.",
      rating: 5,
    },
    {
      name: "Mario van Wyk",
      text: "Home made AWESOMENESS.",
      rating: 5,
    },
    {
      name: "Thembelihle Ngobese",
      text: "Best.",
      rating: 5,
    },
    {
      name: "Simon Shabangu",
      text: "Cool place 👊",
      rating: 5,
    },
    {
      name: "Hankie Venter",
      text: "Excellent.",
      rating: 5,
    },
    {
      name: "Ilze Jansen van Vuuren",
      text: "Decadent treats!",
      rating: 5,
    },
  ];

  const [index, setIndex] = useState(0);

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section className="bg-gradient-to-b from-pink-50 to-white py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-pink-500">
          Google Reviews
        </h2>

        <p className="text-center text-gray-600 mt-2 mb-10">
          Real customer feedback from our bakery ⭐
        </p>

        {/* CAROUSEL */}
        <div className="relative overflow-hidden">
          <div
            className="flex gap-5 transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * 240}px)`,
            }}
          >
            {reviews.map((r, i) => (
              <div
                key={i}
                className="
                  min-w-[220px]
                  max-w-[220px]
                  bg-white
                  rounded-2xl
                  p-4
                  shadow-md
                  border border-pink-100
                  hover:shadow-xl
                  transition
                "
              >
                {/* AVATAR */}
                <div className="flex justify-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-pink-300 flex items-center justify-center font-bold text-white">
                    {r.name.charAt(0)}
                  </div>
                </div>

                {/* STARS */}
                <div className="text-center text-yellow-400 text-sm mb-2">
                  {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)}
                </div>

                {/* TEXT */}
                <p className="text-sm text-gray-700 text-center italic">
                  “{r.text}”
                </p>

                {/* NAME */}
                <p className="text-xs text-gray-500 text-center mt-3 font-medium">
                  {r.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-8">
          <a
            href="https://www.google.com"
            target="_blank"
            className="inline-block bg-pink-500 text-white px-6 py-2 rounded-full shadow hover:bg-pink-600 transition"
          >
            View More Reviews on Google
          </a>
        </div>

      </div>
    </section>
  );
}