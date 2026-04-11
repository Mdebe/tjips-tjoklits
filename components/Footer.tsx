"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#fffaf5] border-t border-pink-100 pt-14 pb-8">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div className="md:col-span-1 flex flex-col items-start">

          <Image
            src="/logo.png"
            alt="Tjips & Tjoklits Logo"
            width={140}
            height={140}
            className="mb-4 object-contain"
          />

          <h2 className="text-lg font-bold text-gray-800">
            Tjips & Tjoklits
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mt-2">
            Handmade cakes, Belgian chocolates & custom creations baked with love in every bite.
          </p>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-3 text-pink-500">Contact</h3>

          <p className="text-sm text-gray-600">
            📞 082 772 8114
          </p>

          <a
            href="https://wa.me/27827728114"
            target="_blank"
            className="inline-block mt-3 bg-green-500 text-white text-sm px-4 py-2 rounded-full hover:scale-105 transition"
          >
            WhatsApp Us
          </a>
        </div>

        {/* ADDRESS */}
        <div>
          <h3 className="font-semibold mb-3 text-pink-500">Visit Us</h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            Tjips & Tjoklits Bakery<br />
            9 Drongo Domain<br />
            Birdswood<br />
            Richards Bay<br />
            3900<br />
            South Africa
          </p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=9+Drongo+Domain+Birdswood+Richards+Bay+3900"
            target="_blank"
            className="text-sm text-pink-500 mt-2 inline-block hover:underline"
          >
            View on Google Maps →
          </a>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-3 text-pink-500">Quick Links</h3>

          <ul className="space-y-2 text-sm text-gray-600">
            <li><a href="/" className="hover:text-pink-500">Home</a></li>
            <li><a href="/order" className="hover:text-pink-500">Order Cakes</a></li>
            <li><a href="/gallery" className="hover:text-pink-500">Gallery</a></li>
            <li><a href="/classes" className="hover:text-pink-500">Baking Classes</a></li>
            <li><a href="/contact" className="hover:text-pink-500">Contact</a></li>

            {/* 🔐 ADMIN LOGIN */}
            <li>
              <a
                href="/admin/login"
                className="text-xs text-gray-400 hover:text-pink-500"
              >
                Admin Login
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-pink-100 mt-10 pt-6 text-center">

        <p className="text-sm text-gray-500">
          © 2026 Tjips & Tjoklits. All rights reserved.
        </p>

        <p className="text-xs text-gray-400 mt-1">
          Made with ❤️ in South Africa
        </p>

        {/* 🔐 OPTIONAL SECOND ADMIN LINK (MORE HIDDEN STYLE) */}
        <div className="mt-2">
          <a
            href="/admin/login"
            className="text-[10px] text-gray-300 hover:text-pink-400"
          >
            Admin
          </a>
        </div>

      </div>

    </footer>
  );
}