import OrderForm from "@/components/OrderForm";

export default function OrderPage() {
  return (
    <div className="bg-[#fffaf5] min-h-screen">

      {/* HERO SECTION */}
      <div className="text-center py-12 px-6 bg-gradient-to-br from-pink-100 to-[#fffaf5]">

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Order Your Dream Cake 🍰
        </h1>

        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          Custom cakes, Belgian chocolates & baked goods made fresh for your special moments.
        </p>

        <div className="mt-4 text-sm text-gray-500">
          📍 9 Drongo Domain, Birdswood, Richards Bay
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 flex flex-col md:flex-row gap-3 justify-center">

          <a
            href="#order-form"
            className="bg-pink-500 text-white px-6 py-2 rounded-full shadow hover:bg-pink-600 transition"
          >
            Start Order
          </a>

          <a
            href="https://wa.me/27827728114"
            target="_blank"
            className="bg-green-500 text-white px-6 py-2 rounded-full shadow hover:scale-105 transition"
          >
            WhatsApp Us
          </a>

          {/* 🧁 NEW: IMAGE GENERATOR BUTTON */}
          <a
            href="/BakeImageGenerator"
            className="bg-black text-white px-6 py-2 rounded-full shadow hover:scale-105 transition"
          >
            🎨 Try Cake Designer AI
          </a>

        </div>
      </div>

      {/* TRUST BAR */}
      <div className="max-w-5xl mx-auto px-6 py-6 grid md:grid-cols-3 gap-4 text-center">

        <div className="bg-white shadow-sm rounded-xl p-4">
          <p className="text-yellow-500">★★★★★</p>
          <p className="text-sm text-gray-600">Highly rated bakery</p>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-4">
          <p className="font-semibold text-gray-800">Fresh Daily</p>
          <p className="text-sm text-gray-600">Made to order only</p>
        </div>

        <div className="bg-white shadow-sm rounded-xl p-4">
          <p className="font-semibold text-gray-800">Custom Designs</p>
          <p className="text-sm text-gray-600">Any theme or style</p>
        </div>

      </div>

      {/* ORDER FORM SECTION */}
      <div id="order-form" className="max-w-2xl mx-auto px-6 py-10">

        <div className="bg-white shadow-lg rounded-2xl p-6 border border-pink-100">

          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Place Your Order
          </h2>

          <p className="text-sm text-gray-500 mb-6">
            Fill in your details and we’ll confirm your order via WhatsApp.
          </p>

          <OrderForm />

        </div>
      </div>

      {/* FOOTER NOTE */}
      <div className="text-center text-xs text-gray-400 pb-10 px-6">
        Orders are confirmed manually • Response within 24 hours • Made with ❤️ in South Africa
      </div>

    </div>
  );
}