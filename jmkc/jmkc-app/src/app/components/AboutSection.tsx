"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Eye, Target, Gem } from "lucide-react";



export default function AboutSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const images = [
    "/Commentary Asia renewables finance.jpg",
    "/ai-generated-fields-of-solar-panels-and-systems-to-produce-green-electricity-ai-generated-photo.jpg",
    "/building-construction-site-background_1308-102833.avif",
    "/factory-automation-benefits-900x450.jpg",
    "/360_F_260128861_Q2ttKHoVw2VrmvItxyCVBnEyM1852MoJ.jpg",
    "/0100ffa2-71ec-4371-a035-f612253f3fa3.81843175e48a9129.webp",
    "/78575b348d4045ae4bfa01fdd994bb1690719d34-1600x800.avif",
  ];

  /* Auto scrolling images */
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let rafId: number;
    const speed = 1;

    const step = () => {
      container.scrollLeft += speed;
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const cards = [
    {
      title: "VISION",
      icon: Eye,
      description:
        "To be an engineering consultant offering technically excellent and innovative solutions.",
    },
    {
      title: "MISSION",
      icon: Target,
      description:
        "Build a trusted center that offers renewable energy and industrial engineering services, from consultancy and design to complete project execution.",
    },
    {
      title: "VALUE",
      icon: Gem,
      description: (
        <>
          <p>• Give our customers great value</p>
          <p>• Work efficiently and professionally</p>
          <p>• Build win-win relationships with customers</p>
        </>
      ),
    },
  ];

  return (
    <section
      className="py-14 transition-colors"
      style={{ backgroundColor: "var(--bg-color)" }}
    >
      {/* 🔹 OUTER WRAPPER (controls white card width) */}
      <div className="max-w-[300%] mx-auto px-0 py-0">
        {/* 🔹 WHITE CARD */}
        <div
          className="relative rounded-3xl px-12 pt-16 pb-12 shadow-sm"
          style={{ backgroundColor: "var(--card-bg)" }}
        >
          {/* 🔘 ABOUT JMKC BUTTON */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10">
            <span
              className="px-15 py-10 rounded-full shadow-md text-sm font-semibold tracking-wide"
              style={{
                backgroundColor: "var(--card-bg)",
                color: "var(--text-color)",
              }}
            >
              ABOUT JMKC
            </span>
          </div>

          {/* DESCRIPTION */}
          <p
            className="text-center max-w-6xl mx-auto leading-relaxed mb-10"
            style={{ color: "var(--muted-text)" }}
          >
            Fusce sollicitudin vitae mauris eget finibus. Aliquam neque nisl,
            lacinia nec finibus varius, varius nec nisi. Vestibulum quis arcu
            libero. Quisque metus libero, cursus vel velit porta, vulputate
            dictum tortor.
          </p>

          {/* AUTO SCROLLING IMAGES */}
          <div className="overflow-x-hidden py-6">
            <div
              ref={scrollRef}
              className="flex gap-8 w-max"
              style={{ scrollBehavior: "auto" }} // disable smooth scroll for immediate changes
            >
              {[...images, ...images].map((src, index) => (
                <div
                  key={index}
                  className="min-w-[220px] h-[340px] relative rounded-2xl overflow-hidden shadow-md flex-shrink-0"
                >
                  <Image src={src} alt="About JMKC" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* VISION / MISSION / VALUE */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {cards.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-blue-200 px-10 py-8 text-center hover:shadow-md transition"
                  style={{ backgroundColor: "var(--card-bg)" }}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={26} />
                    </div>
                  </div>

                  <h3
                    className="font-semibold tracking-wide mb-3"
                    style={{ color: "var(--text-color)" }}
                  >
                    {item.title}
                  </h3>

                  <div
                    className="text-sm leading-relaxed space-y-1"
                    style={{ color: "var(--muted-text)" }}
                  >
                    {item.description}
                  </div>
                </div>
              );
            })}
          </div>

          {/* HISTORY BUTTON at boundary line */}
          <div
            className="absolute left-1/2 -bottom-6 -translate-x-1/2"
          >
            <button
              type="button"
              className="px-10 py-6 bg-white text-black rounded-full shadow-md  "
            >
              <h1 className="bold">History Of JMKC</h1>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
