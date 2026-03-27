import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaCode, FaRocket, FaComments, FaChartLine } from 'react-icons/fa';

const WhyChooseMe = () => {
  const features = [
    {
      title: 'High Quality',
      description: 'I deliver robust, well-documented code following modern best practices and design patterns.',
      icon: <FaCode className="text-orange-500 dark:text-purple-400 text-2xl" />
    },
    {
      title: 'On-Time Delivery',
      description: 'I respect deadlines and ensure continuous updates on the project milestones.',
      icon: <FaRocket className="text-orange-500 dark:text-purple-400 text-2xl" />
    },
    {
      title: 'Clear Communication',
      description: 'You will never be left in the dark. I communicate clearly and seek feedback proactively.',
      icon: <FaComments className="text-orange-500 dark:text-purple-400 text-2xl" />
    },
    {
      title: 'Scalable Solutions',
      description: 'I architect applications with the future in mind, ensuring they can grow alongside your business.',
      icon: <FaChartLine className="text-orange-500 dark:text-purple-400 text-2xl" />
    }
  ];

  return (
    <section
      id="why-choose-me"
      className="w-full py-10 flex flex-col justify-center bg-white dark:bg-slate-950"
    >
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center items-center h-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="pb-12 flex flex-col items-center"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 dark:bg-purple-900/20 text-orange-600 dark:text-purple-400 text-sm font-semibold mb-6">
            <FaShieldAlt />
            <span>Why Work With Me</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            Why Choose{" "}
            <span className="text-orange-500 dark:text-purple-500">
              Dhruvi?
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-lg">
            I am dedicated to delivering exceptional digital experiences by
            combining technical expertise with a keen eye for design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full pt-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-orange-50 dark:bg-purple-900/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-orange-500 dark:group-hover:text-purple-400 transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
