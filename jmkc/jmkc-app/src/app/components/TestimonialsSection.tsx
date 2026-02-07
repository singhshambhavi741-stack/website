"use client";

import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "John McIntyre",
    role: "CEO, TransTech",
    image: "/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
    rating: 5,
    text:
      "His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile samples lay spread out on the table samsa was a travelling salesman and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice , gilded frame",
  },
  {
    name: "John McIntyre",
    role: "CEO, TransTech",
    image: "/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
    rating: 4,
    text:
      "His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile samples lay spread out on the table samsa was a travelling salesman ",
  },
  {
    name: "John McIntyre",
    role: "CEO, TransTech",
    image: "/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
    rating: 3,
    text:
      "His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile samples lay spread out on the table samsa was a travelling salesman and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice , gilded frame",
  },
  {
    name: "John McIntyre",
    role: "CEO, TransTech",
    image: "/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
    rating: 3,
    text:
      "His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile samples lay spread out on the table samsa ",
  },
  {
    name: "John McIntyre",
    role: "CEO, TransTech",
    image: "/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
    rating: 3,
    text:
      "His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile samples lay spread out on the table samsa was a travelling salesman and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice , gilded frame",
  },
   {
    name: "John McIntyre",
    role: "CEO, TransTech",
    image: "/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
    rating: 3,
    text:
      "His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile ",
  },
   {
    name: "John McIntyre",
    role: "CEO, TransTech",
    image: "/pngtree-man-avatar-image-for-profile-png-image_13001882.png",
    rating: 3,
    text:
      "His room, a proper human room although a little too small, lay peacefully between its four familiar walls. A collection of textile samples lay spread out on the table samsa was a travelling salesman and above it there hung a picture that he had recently cut out of an illustrated magazine and housed in a nice , gilded frame",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      {/* Heading */}
      <div className="text-center mb-14">
        <span className="inline-block bg-[var(--bg-color)] px-10 py-4 rounded-full text-sm font-semibold shadow">
          WHAT OUR CLIENTS SAY
        </span>

        <p className="mt-6 text-slate-600 max-w-3xl mx-auto">
          We take pride in delivering quality solutions that exceed expectations.
          Here’s what our valued clients have to say about their experience.
        </p>
      </div>

      {/* ⬇️ pause-on-hover wrapper */}
      <div className="pause-on-hover relative h-[600px] overflow-hidden">
        {/* Animated Container */}
        <div className="animate-vertical-scroll">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...testimonials, ...testimonials].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-gradient-to-br from-[#0a2540] to-[#061a2f] p-6 text-white shadow-xl"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-sm text-slate-200 leading-relaxed mb-6">
                  {item.text}
                </p>

                {/* Profile */}
                <div className="flex items-center gap-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={44}
                    height={44}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-slate-300">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
