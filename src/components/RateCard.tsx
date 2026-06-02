"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const rates = [
  {
    title: "A LA CARTE - Photography Session",
    price: "1.000k",
    tags: [],
    note: "",
    details: [
      "Product, ambiance, & focus point photography",
      "All edited photo exclude design poster",
      "6-hour full session."
    ]
  },
  {
    title: "A LA CARTE - Social Media Management",
    price: "2.800k / month",
    tags: [],
    note: "NO photo/video/content taking session (promotional materials all from client)",
    details: [
      "4 Instagram post / week",
      "Instagram stories",
      "Admin post (admin sosmed)",
      "Copywriting",
      "Designed Content",
      "Scheduled Content",
      "Content planner."
    ]
  },
  {
    title: "BRAND AWARENESS A",
    price: "3.000k / month",
    tags: ["Instagram"],
    note: "",
    details: [
      "4 Instagram posts / week (3 FEEDS + 1 REELS)",
      "2 IG story per day",
      "Admin post (admin sosmed)",
      "Copywriting",
      "Designed Content",
      "Scheduled Content",
      "Content planner",
      "1x session take photos & videos."
    ]
  },
  {
    title: "BRAND AWARENESS B",
    price: "3.300k / month",
    tags: ["Instagram", "TikTok"],
    note: "",
    details: [
      "1 TikTok content per week",
      "4 Instagram posts / week (3 feeds + 1 reels)",
      "2 IG story per day",
      "Admin post (admin sosmed)",
      "Copywriting",
      "Designed Content",
      "Scheduled Content",
      "Content planner",
      "2x session take photos & videos."
    ]
  },
  {
    title: "BRAND AWARENESS C",
    price: "3.500k / month",
    tags: ["Instagram", "TikTok", "KOL"],
    note: "",
    details: [
      "1 TikTok content per week",
      "4 Instagram posts / week (3 feeds + 1 reels)",
      "2 IG story per day",
      "Admin post (admin sosmed)",
      "Copywriting",
      "Designed Content",
      "Scheduled Content",
      "Content planner",
      "2x session take photos & videos",
      "Performance report (Insight report + target content planner + concept plan maker + specific target segmentation)."
    ]
  }
];

export default function RateCard() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  return (
    <div className="flex w-full h-[80vh] md:h-[600px] border-b border-muted bg-[#0B0B0B] overflow-hidden">
      {rates.map((rate, index) => {
        const isActive = hoveredIndex === index;
        return (
          <motion.div
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            onClick={() => setHoveredIndex(index)}
            layout
            className={`relative h-full border-r border-neutral-800 last:border-r-0 cursor-pointer flex flex-col justify-between overflow-hidden ${
              isActive ? "flex-[4] lg:flex-[5] bg-[#111111]" : "flex-[1] bg-background hover:bg-neutral-900"
            }`}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          >
            {/* Vertical Text when shrunk */}
            <motion.div
              className={`absolute inset-0 flex flex-col justify-between p-4 md:p-8 whitespace-nowrap transition-opacity duration-500 z-10 ${
                isActive ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <div className="flex-1 flex items-start justify-center mt-4">
                <span
                  className="text-lg md:text-2xl font-bold tracking-widest uppercase text-neutral-500"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {rate.title}
                </span>
              </div>
              <div className="text-4xl md:text-5xl font-bold font-mono text-center text-neutral-600">
                0{index + 1}
              </div>
            </motion.div>

            {/* Full Content when expanded */}
            <motion.div
              className={`absolute inset-0 p-8 md:p-12 flex flex-col transition-opacity duration-700 delay-200 z-20 ${
                isActive ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="flex justify-between items-start flex-col xl:flex-row gap-6 mb-8">
                <div>
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-6 leading-none">
                    {rate.title}
                  </h3>
                  {rate.tags.length > 0 && (
                    <div className="flex flex-wrap gap-3">
                      {rate.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-neutral-500 px-5 py-1.5 text-xs md:text-sm uppercase tracking-widest font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="bg-neutral-800 text-white px-5 py-2.5 text-sm md:text-base font-bold tracking-widest rounded-sm whitespace-nowrap">
                  {rate.price}
                </div>
              </div>

              {rate.note && (
                <p className="text-xs md:text-sm italic mb-6 opacity-60 normal-case border-l-2 border-neutral-600 pl-4">
                  {rate.note}
                </p>
              )}

              <ul className="list-disc pl-5 space-y-3 flex-1 overflow-y-auto pr-4 text-sm md:text-base normal-case font-medium opacity-80 marker:text-neutral-500 custom-scrollbar">
                {rate.details.map((detail, i) => (
                  <li key={i} className="pl-2 leading-relaxed">
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="absolute bottom-4 right-8 md:bottom-8 md:right-12 pointer-events-none">
                <span className="text-[8rem] md:text-[12rem] font-bold font-mono opacity-5 leading-none">
                  0{index + 1}
                </span>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
