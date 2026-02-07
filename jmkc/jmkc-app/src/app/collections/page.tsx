import Image from "next/image";

export default function CollectionsPage() {
  const images = [
    "/shopping.webp",
    "/shopping (1).webp",
    "/shopping (3).webp",
    "/shopping (2).webp",
  ];
  [
    "/comfy-feminine-women-dresses-2138672293-uasekadv.avif",
    "/images.jpg",
    "/images (1).jpg",
    "/Ethnic-Kids-Girl-Lehenga-Choli-Dupatta-mahezon-47167055_450x577_crop_center.webp",
  ];
  [
    "/comfy-feminine-women-dresses-2138672293-uasekadv.avif",
    "/images.jpg",
    "/images (1).jpg",
    "/Ethnic-Kids-Girl-Lehenga-Choli-Dupatta-mahezon-47167055_450x577_crop_center.webp",
  ];
  [
    "/comfy-feminine-women-dresses-2138672293-uasekadv.avif",
    "/images.jpg",
    "/images (1).jpg",
    "/Ethnic-Kids-Girl-Lehenga-Choli-Dupatta-mahezon-47167055_450x577_crop_center.webp",
  ];

  // ✅ added only because they were already being used
  const slides = [
    {
      image: "/stylish-display-various-washed-denim-260nw-2705735725.webp",
      title: "Clean & Modern",
      subtitle: "Wear What Moves You",
    },
  ];

  const currentIndex = 0;

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative w-full h-[500px] overflow-hidden">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 h-full flex flex-col justify-end pb-24 pl-8 text-white max-w-3xl">
          <h1 className="text-6xl font-bold">
            {slides[currentIndex].title}
          </h1>
          <p className="text-2xl mt-3">
            {slides[currentIndex].subtitle}
          </p>

          <button className="mt-8 px-7 py-3 rounded-full bg-white text-black font-semibold w-fit">
            Get Started
          </button>
        </div>
      </section>

      {/* ================= COLLECTION SECTION ================= */}
      <section className="px-8 py-12">
        <h1 className="text-3xl font-semibold text-center mb-10">
          Our Collection
        </h1>

        <div className="mx-auto max-w-[1300px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center pr-[10px]">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative w-[300px] h-[355px] rounded-lg overflow-hidden shadow group"
              >
                <Image
                  src={img}
                  width={300}
                  height={355}
                  alt="collection"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 z-10 bg-black/40 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition flex items-center justify-center">
                  <button className="px-3 py-1 text-sm bg-white text-black rounded-full font-medium">
                    Shop Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
