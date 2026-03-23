export default function Gallery() {
  const images = [
    "/cakes/s.jpg",
    "/cakes/cust.jpg",
    "/cakes/cust2.jpg",
    "/cakes/wedding.jpg",
  ];

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Our Creations
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className="h-40 rounded-xl overflow-hidden"
          >
            <img
              src={img}
              className="w-full h-full object-cover hover:scale-110 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
}