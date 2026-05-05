import { COMPANY_LOGOS } from "../Constants";
import { motion } from "motion/react";

const Companies = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-7xl m-auto px-4 py-10 md:py-16 overflow-hidden border-b-2 border-[#f1e8e8]"
    >
      <div className="flex flex-col">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-[#8E9C78] text-sm md:text-lg"
        >
          {COMPANY_LOGOS.subHead}
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center w-full py-8">
          {COMPANY_LOGOS.images.map((image, index) => (
            <div key={index}>
              <img
                src={image}
                alt={index + 1}
                className="h-8 md:h-12 object-contain opacity-90 hover:opacity-100 transition"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Companies;
