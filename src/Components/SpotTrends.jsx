import Holoa from "../assets/holos.jpg";
import { motion } from "motion/react";

const points = [
  {
    number: "01",
    text: "Spot Trends in Seconds: No more digging through numbers.",
  },
  {
    number: "02",
    text: "Get Everyone on the Same Page: Share easy-to-understand reports with your team.",
  },
  {
    number: "03",
    text: "Make Presentations Pop: Interactive maps and dashboards keep your audience engaged.",
  },
  {
    number: "04",
    text: "Your Global Snapshot: Get a quick, clear overview of your entire operation.",
  },
];

export const SpotTrends = () => {
  return (
    <motion.section
      className="max-w-7xl mx-auto px-4 py-10 md:py-16 overflow-hidden border-b border-[#f1e8e8]"
      id="benefits"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start py-8">
        
        {/* Left Content */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-semibold tracking-tight leading-tight"
          >
            See the Big Picture
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 text-neutral-500 leading-8 max-w-xl"
          >
            Area turns your data into clear, vibrant visuals that show you
            exactly what's happening in each region.
          </motion.p>

          {/* List */}
          <div className="mt-12 border-t border-[#ece7e7]">
            {points.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[50px_1fr] gap-4 py-8 border-b border-[#ece7e7]"
              >
                <span className="text-neutral-500 font-medium">
                  {item.number}
                </span>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-base md:text-lg leading-8 text-neutral-800"
                >
                  {item.text}
                </motion.p>
              </div>
            ))}
          </div>

          {/* Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-14 bg-[#d7e1b8] px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:bg-[#c9d7a3]"
          >
            Discover More
          </motion.button>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end">
          <motion.img
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            src={Holoa}
            alt="Data insights visual"
            className="w-full max-w-lg h-auto md:h-[700px] object-cover rounded-4xl"
          />
        </div>

      </div>
    </motion.section>
  );
};