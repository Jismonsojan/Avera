import { motion } from "motion/react";
import { HERO_CONTENT } from "../Constants";

export const Hero = () => {
  return (
    <motion.section
      className="max-w-7xl mx-auto px-4 pt-10 md:pt-16 overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex flex-col items-center text-center">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-[7rem] leading-none font-semibold tracking-tight"
        >
          {HERO_CONTENT.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-4 text-sm md:text-base text-neutral-600 max-w-xl"
        >
          {HERO_CONTENT.subtitle}
        </motion.p>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true }}
          className="relative w-full mt-14 flex justify-center"
        >
          {/* Green Background Box */}
          <div className="absolute bottom-0 w-full h-[70%] bg-[#8E9C78] rounded-4xl"></div>

          {/* Laptop / Main Image */}
          <img
            src={HERO_CONTENT.image}
            alt="hero"
            className="relative z-10 w-full max-w-5xl object-contain drop-shadow-2xl border-[16px] border-black rounded-t-3xl border-b-0 rounded-b-none"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};
