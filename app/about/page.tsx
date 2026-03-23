export default function AboutPage() {
  return (
    <div className="bg-[#fffaf5] min-h-screen">

      {/* HERO */}
      <div className="text-center py-14 px-6 bg-gradient-to-br from-pink-100 to-[#fffaf5]">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          About Tjips & Tjoklits 🧁
        </h1>

        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          A passion-driven bakery creating handcrafted cakes, chocolates, and unforgettable sweet experiences.
        </p>
      </div>

      {/* STORY */}
      <div className="max-w-5xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8 items-center">

        <div className="h-64 bg-pink-100 rounded-2xl flex items-center justify-center">
          <p className="text-gray-400 text-sm">Bakery Image Placeholder</p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Our Story
          </h2>

          <p className="text-gray-600 text-sm leading-relaxed">
            Tjips & Tjoklits started as a small home baking passion and grew into a
            trusted local bakery in Richards Bay. We believe every cake tells a story,
            and every celebration deserves something special.
          </p>

          <p className="text-gray-600 text-sm mt-3">
            From birthdays to weddings and custom gift boxes, everything we create is
            made with love, precision, and premium ingredients.
          </p>
        </div>
      </div>

      {/* MISSION / VISION */}
      <div className="max-w-5xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-6">

        <div className="bg-white border border-pink-100 shadow-sm rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-800">Our Mission 🎯</h3>
          <p className="text-gray-600 text-sm mt-2">
            To create high-quality baked goods that bring joy, celebrate life moments,
            and deliver unforgettable taste experiences.
          </p>
        </div>

        <div className="bg-white border border-pink-100 shadow-sm rounded-2xl p-6">
          <h3 className="text-xl font-bold text-gray-800">Our Vision 🌍</h3>
          <p className="text-gray-600 text-sm mt-2">
            To become one of South Africa’s most loved boutique bakeries,
            known for creativity, quality, and customer happiness.
          </p>
        </div>

      </div>

      {/* WHY CHOOSE US */}
      <div className="max-w-5xl mx-auto px-6 py-10">

        <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
          Why Choose Us 💗
        </h2>

        <div className="grid md:grid-cols-3 gap-4 text-center">

          <div className="bg-white p-5 rounded-xl border border-pink-100">
            <p className="text-2xl">🎂</p>
            <p className="font-semibold mt-2">Handcrafted Cakes</p>
            <p className="text-sm text-gray-500">Every order is made fresh with care</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-pink-100">
            <p className="text-2xl">⭐</p>
            <p className="font-semibold mt-2">Premium Quality</p>
            <p className="text-sm text-gray-500">Only the finest ingredients used</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-pink-100">
            <p className="text-2xl">💬</p>
            <p className="font-semibold mt-2">Personal Service</p>
            <p className="text-sm text-gray-500">We design everything to your vision</p>
          </div>

        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="text-center py-12 px-6 bg-gradient-to-t from-pink-100 to-[#fffaf5]">

        <h2 className="text-xl font-bold text-gray-800">
          Visit or Contact Us 📍
        </h2>

        <p className="text-gray-600 mt-2 text-sm">
          9 Drongo Domain, Birdswood, Richards Bay, 3900
        </p>

        <p className="text-gray-600 text-sm mt-1">
          📞 082 772 8114
        </p>

        <a
          href="https://wa.me/27827728114"
          target="_blank"
          className="inline-block mt-5 bg-green-500 text-white px-6 py-2 rounded-full hover:scale-105 transition"
        >
          WhatsApp Us
        </a>

      </div>

    </div>
  );
}