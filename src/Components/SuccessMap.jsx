import { motion } from "motion/react";
import Hills from "../assets/hills.jpg";
export const SuccessMap = () => {
  return (
    <motion.section
      className="max-w-7xl m-auto px-4 py-10 md:py-16 overflow-hidden border-b-2 border-[#f1e8e8]"
      id="how-to"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex flex-col">
        <div className="flex flex-col md:flex-row justify-between items-center border-b-2 border-[#f1e8e8] pb-10">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl leading-none font-semibold tracking-tight"
          >
            Map Your Success
          </motion.h2>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-[#d7e1b8] px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:bg-[#c9d7a3]"
          >
            Discover More
          </motion.button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12">
          <div className="flex flex-col">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-medium text-gray-500 leading-none"
            >
              01
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-4 text-lg font-medium"
            >
              Get Started
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-sm text-gray-600 mt-2"
            >
              With our intuitive setup, you’re up and running in minutes.
            </motion.p>
          </div>
          <div className="flex flex-col">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-medium text-gray-500 leading-none"
            >
              02
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-4 text-lg font-medium"
            >
              Customize and Configure
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-sm text-gray-600 mt-2"
            >
              Adapt Area to your specific requirements and preferences.
            </motion.p>
          </div>
          <div className="flex flex-col">
            <motion.h2
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="text-6xl md:text-8xl font-medium text-gray-500 leading-none"
            >
              03
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-4 text-lg font-medium"
            >
              Grow Your Business
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-sm text-gray-600 mt-2"
            >
              Make informed decisions to exceed your goals.
            </motion.p>
          </div>
        </div>
        <div>
          <motion.img
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            src={Hills}
            alt="hills"
            className="rounded-2xl h-auto"
          />
        </div>
      </div>
    </motion.section>
  );
};
