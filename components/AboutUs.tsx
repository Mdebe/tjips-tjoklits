export default function AboutUs() {
  return (
    <section className="bg-[#fffaf5] py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* IMAGE */}
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img
            src="/about.jpg"
            alt="About Tjips & Tjoklits"
            className="w-full h-[400px] object-cover hover:scale-105 transition duration-700"
          />
        </div>

        {/* CONTENT */}
        <div>
          <h2 className="text-4xl font-bold mb-4 text-[#2c1810]">
            About Us
          </h2>

          <p className="text-gray-600 mb-4 leading-relaxed">
            At <span className="font-semibold text-black">Tjips & Tjoklits</span>,
            we believe every celebration deserves something extraordinary.
            Our passion is crafting luxury cakes, elegant wedding masterpieces,
            and premium Belgian chocolate gifts that create unforgettable moments.
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            We work on order only to ensure every creation is fresh, detailed,
            and made with perfection. From beginners baking classes to custom
            luxury designs — we bring creativity and taste together.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-4 text-center">

            <div className="p-4 bg-white rounded-xl shadow">
              <h3 className="text-2xl font-bold text-[#c8a97e]">100+</h3>
              <p className="text-sm text-gray-500">Cakes Made</p>
            </div>

            <div className="p-4 bg-white rounded-xl shadow">
              <h3 className="text-2xl font-bold text-[#c8a97e]">50+</h3>
              <p className="text-sm text-gray-500">Weddings</p>
            </div>

            <div className="p-4 bg-white rounded-xl shadow">
              <h3 className="text-2xl font-bold text-[#c8a97e]">10+</h3>
              <p className="text-sm text-gray-500">Classes</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}