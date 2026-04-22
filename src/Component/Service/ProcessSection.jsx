"use client";
import { motion } from "framer-motion";
export default function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Requirement",
      description: "Understanding customer needs and aquarium fish demand.",
    },
    {
      number: "02",
      title: "Planning",
      description: "Selecting fish varieties and preparing healthy fish stock.",
    },
    {
      number: "03",
      title: "Execution",
      description:
        "Breeding and maintaining fish in controlled aquatic environments.",
    },
    {
      number: "04",
      title: "Delivery",
      description: "Supplying healthy fish to customers and retailers.",
    },
  ];

  return (
    <section className="relative min-h-[90vh] py-20 px-4 md:px-8 lg:px-16 font-serif overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="/prosessbg.png" // replace with your uploaded image path
          alt="Process Background"
          className="w-full h-full object-cover opacity-80"
        />
        {/* OVERLAY for readability */}
        <div className="absolute inset-0 bg-[#2C7CB0]/10 mix-blend-multiply" />

        <div className="absolute inset-0"></div>
      </div>

      {/* CONTENT */}
      <div className="relative max-w-6xl mx-auto text-center">
        {/* HEADER */}
        <h2 className="text-3xl md:text-5xl font-semibold text-black leading-tight">
          How We Work
        </h2>
        <p className="text-[#4D4D4D] mt-5 md:mt-5 sm:mt-10 text-md md:text-md font-semibold leading-relaxed mb-5 md:mb-6">
          Our structured process ensures healthy fish production and reliable
          delivery at every stage.
        </p>

        {/* STEPS GRID */}
        <motion.div
          className="grid items-center justify-center grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.25,
                delayChildren: 0.2,
              },
            },
          }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="mx-4 p-8 text-left transition"
              variants={{
                hidden: {
                  opacity: 0,
                  x: 80, // comes from previous (right side)
                  scale: 0.9,
                },
                visible: {
                  opacity: 1,
                  x: 0,
                  scale: 1,
                },
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
            >
              <div className="text-3xl md:text-5xl font-semibold text-black mt-10 leading-tight">
                {step.number}
              </div>

              <h3 className="font-semibold text-lg md:text-xl text-black">
                {step.title}
              </h3>

              <p className="text-black text-md md:text-md font-semibold leading-relaxed mb-5 md:mb-6">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
