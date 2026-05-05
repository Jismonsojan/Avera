import { SPECS } from "../constants";
import { motion } from "motion/react";

export const Specs = () => {
  return (
    <motion.section
      className="max-w-7xl m-auto px-4 py-10 md:py-16 overflow-hidden border-b-2 border-[#f1e8e8]" id="specifications"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="flex flex-col">
        <div className="flex flex-col justify-center items-center">
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-[#8E9C78] text-sm md:text-lg"
          >
            {SPECS.subtitle}
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl leading-none font-semibold tracking-tight py-6 md:py-12"
          >
            {SPECS.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-sm md:text-base text-[#7d8a69] max-w-xl text-center"
          >
            {SPECS.para}
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-14 bg-[#d7e1b8] px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 hover:bg-[#c9d7a3]"
          >
            {SPECS.buttonText}
          </motion.button>
        </div>

        {/* table section */}
        <div className="grid grid-cols-1 md:grid-cols-3 text-center my-10">
          {SPECS.table.map((tableData, index) => (
            <div
              key={index}
              className="group border border-[#ece7e7] p-6 shadow-sm transition-all duration-100 hover:rounded-2xl hover:shadow-xl hover:translate-y-4"
            >
              <motion.h2
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="text-xl font-semibold mb-8 pb-8 border-b-2 text-center border-[#ece7e7]"
              >
                {tableData.heading}
              </motion.h2>

              {/* Rows */}
              <div className="space-y-5">
                {tableData.rows.map((rowData,rowindex) => (
                  <div key={rowindex} className="flex items-center gap-4 border-b last:border-b-0 pb-3 border-[#ece7e7]">
                      <img src={rowData.icon} alt="icon" className="w-5 h-5 object-contain"/>
                      <p className="text-sm text-gray-700">{rowData.text}</p>
                  </div>
                ))}
                </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
