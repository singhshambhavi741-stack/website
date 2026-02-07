"use client";

import { useState } from "react";
import Image from "next/image";

import dynamic from"next/dynamic";


const Timeline = dynamic(
  () => import("../components/ui/timeline").then((mod) => mod.Timeline),
  { ssr: false }
);

const timelineData = [
  {
    year: "2011 - 2012",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/gettyimages-1405880267-612x612.jpg",
      "/Jobs-2021-1-e1641998694229.jpg",
      "/renewable-energy-workers.webp",
    ],
  },
  {
    year: "2012 - 2013",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/green-energy-experts-collaborating-on-260nw-2647181995.webp",
      "/0292EB71-CF1D-4C06-BF0D-4741293C28BB-1024x619.jpeg",
      "/istockphoto-943067460-612x612.jpg",
    ],
  },
  {
    year: "2013 - 2014",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/istockphoto-1448503443-612x612.jpg",
      "/Untitled-3-55.jpg",
      "/indian-robotics.webp",
    ],
  },
  {
    year: "2014 - 2015",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/istockphoto-1448503443-612x612.jpg",
      "/Untitled-3-55.jpg",
      "/indian-robotics.webp",
    ],
  },
  {
    year: "2015 - 2016",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/istockphoto-1448503443-612x612.jpg",
      "/Untitled-3-55.jpg",
      "/indian-robotics.webp",
    ],
  },
  {
    year: "2016 - 2017",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/istockphoto-1448503443-612x612.jpg",
      "/Untitled-3-55.jpg",
      "/indian-robotics.webp",
    ],
  },
  {
    year: "2017 - 2018",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/istockphoto-1448503443-612x612.jpg",
      "/Untitled-3-55.jpg",
      "/indian-robotics.webp",
    ],
  },
  {
    year: "2018 - 2019",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/222572-0-05965500-1758792790-robot_gear_automation_thinkstock_606703118_3x2-100732427-orig.jpg",
      "/indian-robotics.webp",
      "/picnic-party-celebration-scene_24877-51150.avif",
    ],
  },
   {
    year: "2019 - 2020",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/222572-0-05965500-1758792790-robot_gear_automation_thinkstock_606703118_3x2-100732427-orig.jpg",
      "/indian-robotics.webp",
      "/picnic-party-celebration-scene_24877-51150.avif",
    ],
  },
   {
    year: "2020 - 2021",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/222572-0-05965500-1758792790-robot_gear_automation_thinkstock_606703118_3x2-100732427-orig.jpg",
      "/indian-robotics.webp",
      "/picnic-party-celebration-scene_24877-51150.avif",
    ],
  },
   {
    year: "2021 - 2022",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/222572-0-05965500-1758792790-robot_gear_automation_thinkstock_606703118_3x2-100732427-orig.jpg",
      "/indian-robotics.webp",
      "/picnic-party-celebration-scene_24877-51150.avif",
    ],
  },
   {
    year: "2022 - 2023",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/222572-0-05965500-1758792790-robot_gear_automation_thinkstock_606703118_3x2-100732427-orig.jpg",
      "/indian-robotics.webp",
      "/picnic-party-celebration-scene_24877-51150.avif",
    ],
  },
   {
    year: "2023 - 2024",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/222572-0-05965500-1758792790-robot_gear_automation_thinkstock_606703118_3x2-100732427-orig.jpg",
      "/indian-robotics.webp",
      "/picnic-party-celebration-scene_24877-51150.avif",
    ],
  },
   {
    year: "2024 - 2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum malesuada porta elit, vel dignissim nisl finibus placerat.",
    images: [
      "/222572-0-05965500-1758792790-robot_gear_automation_thinkstock_606703118_3x2-100732427-orig.jpg",
      "/indian-robotics.webp",
      "/picnic-party-celebration-scene_24877-51150.avif",
    ],
  },
];

export default function History() {
  const [showAll, setShowAll] = useState(false);

  const visibleData = showAll ? timelineData : timelineData.slice(0, 3);

  const aceternityData = visibleData.map((item) => ({
    title: item.year,
    content: (
      <div>
        <p className="mb-8 text-xs md:text-sm text-neutral-700 dark:text-neutral-300 max-w-3xl">
          {item.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {item.images.map((img, index) => (
            <div
              key={index}
              className="relative h-40 w-full overflow-hidden rounded-xl shadow-lg"
            >
              <Image
                src={img}
                alt="Timeline Image"
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <section className="w-full py-12 pb-6 pt-6 bg-background">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        
        {/* Aceternity Timeline */}
        <div className="relative w-full overflow-hidden">
          <Timeline data={aceternityData} />
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-16">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-full bg-card text-foreground shadow-md hover:scale-105 transition"
          >
            {showAll ? "View Less" : "View All"}
          </button>
        </div>

      </div>
    </section>
  );
}
