"use client";

import React, { useEffect, useRef } from "react";

interface Testimonial {
  quote: string;
  name: string;
  title: string;
}

interface InfiniteMovingCardsProps {
  items: Testimonial[];
  direction?: "left" | "right";
  speed?: "slow" | "normal" | "fast";
}

const speedMap = {
  slow: 20,
  normal: 10,
  fast: 5,
};

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
}: InfiniteMovingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scroll increment direction and speed
    const increment = direction === "left" ? 1 : -1;
    const speedValue = speedMap[speed] || speedMap.normal;

    function step() {
      if (!container) return;

      // Move scrollLeft by small increment based on speed and direction
      container.scrollLeft += increment / speedValue;

      // Reset scroll for infinite effect
      if (direction === "left") {
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      } else {
        if (container.scrollLeft <= 0) {
          container.scrollLeft = container.scrollWidth / 2;
        }
      }

      animationRef.current = requestAnimationFrame(step);
    }

    animationRef.current = requestAnimationFrame(step);

    // Cleanup on unmount
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className="flex overflow-x-hidden whitespace-nowrap"
      style={{ scrollBehavior: "auto" }}
      aria-label="Infinite moving cards container"
    >
      {/* Render the items twice for seamless infinite scrolling */}
      {[...items, ...items].map((item, i) => (
        <div
          key={i}
          className="inline-block w-96 p-6 m-4 rounded-lg shadow-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          style={{ minWidth: "24rem" }}
          aria-label={`Testimonial by ${item.name}`}
        >
          <p className="mb-4 italic">"{item.quote}"</p>
          <p className="font-bold">{item.name}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{item.title}</p>
        </div>
      ))}
    </div>
  );
}

// Demo component
export function InfiniteMovingCardsDemo() {
  return (
    <div className="h-[40rem] rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden p-8">
      <InfiniteMovingCards items={testimonials} direction="right" speed="slow" />
    </div>
  );
}

const testimonials: Testimonial[] = [
  {
    quote:
      "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair.",
    name: "Charles Dickens",
    title: "A Tale of Two Cities",
  },
  {
    quote:
      "To be, or not to be, that is the question: Whether 'tis nobler in the mind to suffer The slings and arrows of outrageous fortune, Or to take Arms against a Sea of troubles, And by opposing end them: to die, to sleep.",
    name: "William Shakespeare",
    title: "Hamlet",
  },
  {
    quote: "All that we see or seem is but a dream within a dream.",
    name: "Edgar Allan Poe",
    title: "A Dream Within a Dream",
  },
  {
    quote:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    name: "Jane Austen",
    title: "Pride and Prejudice",
  },
  {
    quote:
      "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.",
    name: "Herman Melville",
    title: "Moby-Dick",
  },
];
