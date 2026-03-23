export default function CTA() {
  return (
    <section className="relative overflow-hidden py-16 text-center text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-pink-400 to-[#c8a97e]" />

      {/* SOFT OVERLAY GLOW */}
      <div className="absolute inset-0 bg-black/10" />

      <div className="relative max-w-3xl mx-auto px-6">

        {/* TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Order Your Dream Cake? 🍰
        </h2>

        {/* SUBTEXT */}
        <p className="text-white/90 mb-8 text-sm md:text-base">
          Handcrafted cakes, chocolates & custom designs made with love in every bite.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">

          {/* PRIMARY CTA */}
          <a
            href="/order"
            className="bg-white text-pink-600 font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
          >
            Place an Order
          </a>

          {/* WHATSAPP CTA */}
          <a
            href="https://wa.me/27827728114"
            target="_blank"
            className="bg-green-500 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
          >
            WhatsApp Us
          </a>
        </div>

        {/* SMALL TRUST LINE */}
        <p className="mt-6 text-xs text-white/80">
          Fast replies • Custom designs • Made fresh daily
        </p>

      </div>
    </section>
  );
}