import { motion } from "motion/react";
export const ConnectWithUs = () => {
  return (
    <motion.section
      className="max-w-7xl m-auto px-4 py-10 md:py-16 overflow-hidden border-b-2 border-[#f1e8e8]"
      id="contact"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex flex-col justify-center items-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl leading-none font-semibold tracking-tight py-6 md:py-12"
        >
          Connect with Us
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-sm md:text-base text-[#7d8a69] max-w-xl text-center"
        >
          Schedule a quick call to learn how Area can turn your regional data
          into a powerful advantage.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-14 bg-[#485C11] text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:bg-[#054d08] cursor-pointer"
        >
          Learn More
        </motion.button>
      </div>
    </motion.section>
  );
};
