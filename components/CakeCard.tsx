"use client";

import { motion } from "framer-motion";

type CakeCardProps = {
  title: string;
  image: string;
};

export default function CakeCard({ title, image }: CakeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="rounded-2xl overflow-hidden shadow-lg bg-white"
    >
      {/* IMAGE */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800">{title}</h3>

        <button className="mt-3 text-sm text-[#c8a97e] hover:underline">
          Explore →
        </button>
      </div>
    </motion.div>
  );
}