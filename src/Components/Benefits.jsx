import { BENEFITS_CONTENT } from "../Constants";
import { motion } from "motion/react";

export const Benefits = () => {
  return (
    <motion.section
      className="max-w-7xl mx-auto px-4 py-10 md:py-18 overflow-hidden border-b border-[#f1e8e8]"
      id="benefits"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex flex-col">
        {/* Heading */}
        <div className="mb-14">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-[#8E9C78] text-sm md:text-lg"
          >
            {BENEFITS_CONTENT.subHead}
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl leading-none font-semibold tracking-tight py-6 md:py-12"
          >
            {BENEFITS_CONTENT.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-sm md:text-base text-[#7d8a69] max-w-xl"
          >
            {BENEFITS_CONTENT.subtitle}
          </motion.p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-8">
          {BENEFITS_CONTENT.gridSection.map((data, index) => (
            <div key={index} className="border-t-2 border-[#f1e8e8] pt-8">
              <img
                src={data.icon}
                alt={data.title}
                className="w-10 h-10 object-contain mb-6"
              />

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                viewport={{ once: true }}
                className="text-lg font-semibold mb-4"
              >
                {data.title}
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                viewport={{ once: true }}
                className="text-sm text-neutral-600 leading-7"
              >
                {data.para}
              </motion.p>
            </div>
          ))}
        </div>
        <motion.img
          src={BENEFITS_CONTENT.image}
          alt="Benefits"
          className="rounded-3xl w-auto h-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true }}
        />
      </div>
    </motion.section>
  );
};
