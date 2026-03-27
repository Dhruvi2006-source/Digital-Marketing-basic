import React from 'react';
import { motion } from 'framer-motion';
import { FaComments, FaPencilRuler, FaCode, FaRocket } from 'react-icons/fa';

const processes = [
  {
    title: 'Requirement Discussion',
    description: "We'll have a chat about your vision, the problems you're trying to solve, and your target users.",
    icon: <FaComments className="text-3xl text-orange-500 dark:text-purple-500" />,
  },
  {
    title: 'Planning & Design',
    description: "I'll map out the user flow and create intuitive UI designs so you know exactly how it will look.",
    icon: <FaPencilRuler className="text-3xl text-orange-500 dark:text-purple-500" />,
  },
  {
    title: 'Development',
    description: "This is where the idea comes to life. I write clean, optimized code to build out your application.",
    icon: <FaCode className="text-3xl text-orange-500 dark:text-purple-500" />,
  },
  {
    title: 'Delivery & Support',
    description: "Launch day! I'll handle the deployment, verify everything works perfectly, and stick around for support.",
    icon: <FaRocket className="text-3xl text-orange-500 dark:text-purple-500" />,
  },
];

const Process = () => {
  return (
    <section className="w-full py-16 flex flex-col justify-center bg-slate-100 dark:bg-slate-800/50">
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="pb-12"
        >
          <h2 className="text-4xl font-bold inline border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white">
            My Approach
          </h2>
          <p className="mt-6 text-xl text-slate-600 dark:text-slate-300 font-medium max-w-2xl mx-auto">
            From our first conversation to the final deployment, here is how we'll turn your idea into a reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full pt-8 relative">
          {/* Optional connective line for larger screens */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-linear-to-r from-orange-500/20 via-purple-500/20 to-orange-500/20 -translate-y-1/2 z-0 rounded-full"></div>

          {processes.map((proc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-8 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group relative z-10"
            >
              <div className="w-20 h-20 rounded-full bg-slate-50 dark:bg-slate-800 border-4 border-white dark:border-slate-900 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                {proc.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4 group-hover:text-orange-500 dark:group-hover:text-purple-400 transition-colors duration-300">
                {index + 1}. {proc.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {proc.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
