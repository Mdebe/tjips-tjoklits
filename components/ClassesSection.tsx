export default function ClassesSection() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-5xl mx-auto text-center px-6">

        {/* TITLE */}
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-pink-500">
          Baking Classes
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* BEGINNER */}
          <div className="relative group">

            {/* PINK OVAL BACKGROUND */}
            <div className="absolute inset-0 bg-pink-100 rounded-[60px] blur-0 scale-95 group-hover:scale-100 transition duration-300 shadow-md"></div>

            {/* CARD */}
            <div className="
              relative p-8 rounded-[40px]
              bg-white/80 backdrop-blur-md
              shadow-xl
              transform transition duration-300
              group-hover:-translate-y-3 group-hover:rotate-1
            ">
              <h3 className="text-xl font-semibold text-gray-800">
                Beginner
              </h3>

              <p className="text-gray-500 mt-1">Mondays</p>

              <button className="
                mt-5 bg-pink-500 text-white px-5 py-2 rounded-full
                hover:bg-pink-600 hover:scale-105 transition
              ">
                Book Now
              </button>
            </div>
          </div>

          {/* INTERMEDIATE */}
          <div className="relative group">

            {/* PINK OVAL BACKGROUND */}
            <div className="absolute inset-0 bg-pink-200 rounded-[60px] blur-0 scale-95 group-hover:scale-100 transition duration-300 shadow-md"></div>

            {/* CARD */}
            <div className="
              relative p-8 rounded-[40px]
              bg-white/80 backdrop-blur-md
              shadow-xl
              transform transition duration-300
              group-hover:-translate-y-3 group-hover:-rotate-1
            ">
              <h3 className="text-xl font-semibold text-gray-800">
                Intermediate
              </h3>

              <p className="text-gray-500 mt-1">Tuesdays</p>

              <button className="
                mt-5 bg-pink-500 text-white px-5 py-2 rounded-full
                hover:bg-pink-600 hover:scale-105 transition
              ">
                Book Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}