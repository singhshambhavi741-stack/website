"use client";

import Image from "next/image";

const clients = [
  { src: "/BarbequeFallback.webp", alt: "Barbeque Nation" },
  { src: "/indian-army-logo-png-11553950722lrzr5ykzjw.png", alt: "Indian Army" },
  { src: "/NPIC-202392516240.jpg", alt: "Dept of Agriculture Rajasthan" },
  { src: "/drdo.png", alt: "DRDO" },
  { src: "/Indian_Institute_of_Technology_Delhi_Logo.svg.png", alt: "IIT" },
  { src: "/Indian-Oil-Emblem.png", alt: "Indian Oil" },
  { src: "/LNMIIT-Logo-Transperant-Background.png", alt: "LNMIT" },
  { src: "/IMG_20220526_203716-777x437.jpg", alt: "Larsen & Toubro" },
  { src: "/1742284430029.jpg", alt: "Institute" },
  { src: "/Jawahar_Navodaya_Vidyalaya_logo.png", alt: "RSLBC" },
  { src: "/patanjali-aims-to-reach-one-lakh-dadedea498.gif", alt: "Patanjali" },
  { src: "/PHED Logo.jpg", alt: "PHED Rajasthan" },
  { src: "/11688642544.jpg", alt: "PWD Rajasthan" },
  { src: "/HeCJ1gfY.jpg", alt: "RSLBC Alternate" },
  { src: "/Tezpur_University_logo.png", alt: "University" },
];

export default function OurClients() {
  return (
    <section className="relative bg-[var(--bg-color)] py-16">
      <div className="max-w-[2000px] mx-auto px-8 sm:px-20 pt-16 pb-10 bg-[var(--bg-color)] rounded-3xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-md dark:shadow-black/50">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-10">
          <div className="bg-[var(--bg-color)] px-12 py-3 rounded-full shadow-md border border-gray-200 dark:border-gray-700 text-sm font-semibold tracking-wide text-[var(--text-color)] select-none">
            OUR CLIENTS
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-0">
          {clients.map((client) => (
            <div
              key={client.src}
              className="flex items-center justify-center p-10 border border-gray-50 dark:border-gray-50 bg-[var(--bg-color)] hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              <Image
                src={client.src}
                alt={client.alt}
                width={130}
                height={130}
                className="object-contain"
                loading="lazy"
                unoptimized={false} // You can try true if you suspect Next.js Image optimization causing mismatch
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
