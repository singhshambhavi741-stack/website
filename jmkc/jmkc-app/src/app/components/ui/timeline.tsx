"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "../../utils/cn";

type TimelineItem = {
  title: string;
  content: React.ReactNode;
};

interface TimelineProps {
  data: TimelineItem[];
  className?: string;
}

export function Timeline({ data, className }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {/* Static Line (background) */}
      <div className="absolute left-6 top-0 h-full w-[3px] bg-neutral-200 dark:bg-neutral-800" />

      {/* 🌈 Animated Rainbow Line */}
      <motion.div
        style={{ height: lineHeight }}
        className="
          absolute left-6 top-0 w-[3px] origin-top
          bg-gradient-to-b
          from-pink-500 via-purple-500 via-indigo-500 via-blue-500
          via-cyan-400 via-emerald-400 to-yellow-400
        "
      />

      <div className="space-y-24">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative flex gap-12"
          >
            {/* Dot */}
            <div className="relative w-40 flex-shrink-0">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="
                  absolute left-[18px] top-1.5 h-4 w-4 rounded-full
                  bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500
                  ring-4 ring-background
                "
              />
              <h3 className="ml-12 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {item.title}
              </h3>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="rounded-2xl bg-white dark:bg-neutral-900
                              border border-neutral-200 dark:border-neutral-800
                              p-6 shadow-sm">
                {item.content}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
