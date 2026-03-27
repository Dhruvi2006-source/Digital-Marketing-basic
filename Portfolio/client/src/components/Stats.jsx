import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Projects Built', value: '10+' },
  { label: 'Technologies Mastered', value: '10+' },
  { label: 'Hours Coded', value: '1,000+' },
  { label: 'Spots Available / Month', value: 'Only 2' },
];

const Stats = () => {
  return (
    <section className="w-full py-12 mt-10 bg-orange-500 dark:bg-purple-600">
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-white/10 transition-colors duration-300"
            >
              <h3 className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </h3>
              <p className="text-sm md:text-base font-medium opacity-90 uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
