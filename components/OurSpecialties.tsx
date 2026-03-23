"use client";

import CakeCard from "@/components/CakeCard";

export default function OurSpecialties() {
  const specialties = [
    {
      title: "Wedding Cakes",
      image: "/cakes/wedding1.jpg",
    },
    {
      title: "Custom Cakes",
      image: "/cakes/custom.jpg",
    },
    {
      title: "Belgian Chocolates",
      image: "/cakes/chocolate.jpg",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">

      {/* TITLE WRAPPER WITH PINK BACKGROUND */}
      <div className="text-center mb-10 bg-pink-50 py-8 px-4 rounded-2xl shadow-sm border border-pink-100">
        
        <h2 className="text-3xl md:text-4xl font-bold text-pink-500">
          Our Specialties
        </h2>

        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Handcrafted cakes and chocolates made with love 🍰✨
        </p>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-6">
        {specialties.map((item) => (
          <CakeCard
            key={item.title}
            title={item.title}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
}