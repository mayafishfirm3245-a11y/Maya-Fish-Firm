"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative border-t-1 border-gray-500 font-serif py-10 sm:py-10 md:py-16 px-4 sm:px-6 overflow-hidden">
      {/* <div
        className="absolute inset-0 bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/ctabg4.jpg')",
          backgroundSize: "cover",
        }}
      /> */}

      {/* CONTENT */}
      <motion.div
        className="relative max-w-5xl mx-auto text-center text-white"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* HEADING */}
        <motion.h2
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-black leading-snug sm:leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Enhancing Your Fish Firming Journey with Trusted Expertise
        </motion.h2>

        {/* PARAGRAPH */}
        <motion.p
          className="text-[13px] md:text-lg sm:text-xs text-[#4D4D4D] leading-relaxed mt-3 sm:mt-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          Whether you're an aquarium hobbyist or a commercial buyer, Maya Fish
          Firm ensures high-quality ornamental fish with reliable support and
          sustainable practices.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          className="flex flex-row justify-center items-center gap-2 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          {/* PRIMARY BUTTON */}
          <a
            href="/contact"
            className="group flex items-center justify-between gap-2 bg-gradient-to-br from-[#0A2A4A] to-[rgb(44,124,176)] border-[1.5px] border-[#1B3A6B] text-white px-3 sm:px-5 md:px-7 py-2 rounded-2px text-xs sm:text-sm font-medium transition-all duration-300 w-1/2 sm:w-auto hover:scale-[1.02]"
          >
            Contact Us
            <span className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="transition-transform duration-300 group-hover:rotate-45"
              >
                <path
                  d="M7 17L17 7M17 7H7M17 7v10"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="[stroke-dashoffset:40] transition-all duration-500 ease-out group-hover:[stroke-dashoffset:0]"
                />
              </svg>
            </span>
          </a>

          {/* SECONDARY BUTTON */}
          <Link href="/service" className="flex-1 sm:flex-none">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full border-[1.5px] border-[#1B3A6B] hover:bg-white text-[#231a99] hover:text-[#3125d0] transition px-3 sm:px-5 md:px-7 py-3 sm:py-3 rounded-2px text-xs sm:text-sm font-medium text-center"
            >
              Explore Services
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
