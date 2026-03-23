"use client";

import { useState } from "react";

export default function ClassesPage() {
  const [selectedClass, setSelectedClass] = useState<any>(null);
  const [tab, setTab] = useState("description");

  const classes = [
    {
      id: 1,
      title: "Beginner Class",
      day: "Mondays",
      short:
        "Perfect for beginners — learn baking basics, mixing, baking techniques & simple decoration.",
      description:
        "This class is designed for absolute beginners who want to start baking from scratch. You will learn essential techniques, ingredient handling, oven control, and simple cake decoration.",
      duration: "4 Weeks (1 class per week)",
      learn: [
        "Cake mixing basics",
        "Oven temperature control",
        "Simple icing techniques",
        "Basic cupcake decoration",
      ],
      requirements: "No experience needed. Just bring enthusiasm!",
    },
    {
      id: 2,
      title: "Intermediate Class",
      day: "Tuesdays",
      short:
        "Improve your skills with advanced cake designs, layering techniques & professional finishing.",
      description:
        "For bakers who already know the basics and want to upgrade their skills into professional-level baking and decorating.",
      duration: "6 Weeks (1 class per week)",
      learn: [
        "Layered cakes",
        "Fondant techniques",
        "Professional piping",
        "Cake structure building",
      ],
      requirements: "Basic baking knowledge required.",
    },
  ];

  return (
    <div className="bg-[#fffaf5] min-h-screen">

      {/* HERO */}
      <div className="text-center py-12 px-6 bg-gradient-to-br from-pink-100 to-[#fffaf5]">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Baking Classes 🍰
        </h1>

        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Learn the art of baking from scratch — cakes, desserts & decorating techniques.
        </p>

        <div className="mt-4 text-sm text-gray-500">
          📍 9 Drongo Domain, Birdswood, Richards Bay
        </div>

        <a
          href="https://wa.me/27827728114"
          target="_blank"
          className="inline-block mt-6 bg-green-500 text-white px-6 py-2 rounded-full shadow hover:scale-105 transition"
        >
          WhatsApp to Book
        </a>
      </div>

      {/* CLASSES */}
      <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-6">

        {classes.map((c) => (
          <div
            key={c.id}
            className="bg-white rounded-2xl shadow-lg p-6 border border-pink-100"
          >
            <h3 className="text-xl font-bold">{c.title}</h3>
            <p className="text-gray-500">{c.day}</p>

            <p className="text-sm text-gray-600 mt-3">{c.short}</p>

            <button
              onClick={() => {
                setSelectedClass(c);
                setTab("description");
              }}
              className="mt-5 bg-pink-500 text-white px-5 py-2 rounded-full hover:bg-pink-600 transition"
            >
              View Details
            </button>
          </div>
        ))}

      </div>

      {/* MODAL */}
      {selectedClass && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-2xl rounded-2xl p-6">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">
                {selectedClass.title}
              </h2>

              <button
                onClick={() => setSelectedClass(null)}
                className="text-gray-500"
              >
                ✕
              </button>
            </div>

            {/* TABS */}
            <div className="flex gap-3 mb-4 border-b pb-2 text-sm">
              <button
                onClick={() => setTab("description")}
                className={tab === "description" ? "font-bold text-pink-500" : ""}
              >
                Description
              </button>

              <button
                onClick={() => setTab("duration")}
                className={tab === "duration" ? "font-bold text-pink-500" : ""}
              >
                Duration
              </button>

              <button
                onClick={() => setTab("learn")}
                className={tab === "learn" ? "font-bold text-pink-500" : ""}
              >
                What You Learn
              </button>

              <button
                onClick={() => setTab("requirements")}
                className={tab === "requirements" ? "font-bold text-pink-500" : ""}
              >
                Requirements
              </button>
            </div>

            {/* CONTENT */}
            <div className="text-gray-700 text-sm space-y-3">

              {tab === "description" && (
                <p>{selectedClass.description}</p>
              )}

              {tab === "duration" && (
                <p>{selectedClass.duration}</p>
              )}

              {tab === "learn" && (
                <ul className="list-disc pl-5 space-y-1">
                  {selectedClass.learn.map((item: string, i: number) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {tab === "requirements" && (
                <p>{selectedClass.requirements}</p>
              )}
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/27827728114"
              target="_blank"
              className="mt-6 block text-center bg-green-500 text-white py-2 rounded-full"
            >
              Book on WhatsApp
            </a>

          </div>
        </div>
      )}

    </div>
  );
}