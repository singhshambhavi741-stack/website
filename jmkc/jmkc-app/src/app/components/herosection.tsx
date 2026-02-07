"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const slides = [
    {
      image: "/stylish-display-various-washed-denim-260nw-2705735725.webp",
      title: "Clean & Modern",
      subtitle: "Wear What Moves You",
    },
    {
      image: "/2f6fab611c2f2e58dc7d781ccc68593e.jpg",
      title: "Bold & Fashion-Forward",
      subtitle: "Style That speaks Before You Do",
    },
    {
      image: "/istockphoto-1321448269-612x612.jpg",
      title: "Warm & Lifestyle-focused",
      subtitle: "Everyday Looks. Elevated",
    },
  ];

  const [mounted, setMounted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ ensure client-only rendering
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(() => {
      setCurrentIndex((p) => (p + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [mounted, slides.length]);

  if (!mounted) return null;

  return (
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
            priority={i === 0}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 h-full flex flex-col justify-end pb-28 pl-8 text-white max-w-3xl">
        <h1 className="text-6xl font-bold">
          {slides[currentIndex].title}
        </h1>
        <p className="text-2xl mt-3">
          {slides[currentIndex].subtitle}
        </p>

        <div className="mt-8 flex gap-5">
          <button className="px-7 py-3 rounded-full bg-white text-black font-semibold">
            Get Started
          </button>
         
        </div>
      </div>
    </section>
  );
}
