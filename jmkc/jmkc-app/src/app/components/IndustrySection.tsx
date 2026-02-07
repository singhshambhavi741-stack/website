"use client";

import Image from "next/image";
import Link from "next/link";

export default function IndustrySection() {
  const items = [
    {
      title: "Women",
      image: "/comfy-feminine-women-dresses-2138672293-uasekadv.avif",
    },
    { title: "Men", image: "/images.jpg" },
    { title: "Kids", image: "/images (1).jpg" },
    {
      title: "kids",
      image:
        "/Ethnic-Kids-Girl-Lehenga-Choli-Dupatta-mahezon-47167055_450x577_crop_center.webp",
    },
  ];

  return (
    <section className="py-12">
      <div className="flex gap-6 justify-center">
        {items.map((item, index) => (
          <Link href="/collections" key={index}>
            <div className="cursor-pointer rounded-2xl overflow-hidden shadow">
              <Image
                src={item.image}
                width={260}
                height={380}
                alt={item.title}
                className="h-[380px] w-[260px] object-cover hover:scale-105 transition"
              />
              <p className="text-center mt-2 font-medium">{item.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
