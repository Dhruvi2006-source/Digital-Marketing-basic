import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';

const Solutions = () => {
  const solutions = [
    {
      title: 'Dynamic Frontends',
      description: 'Building responsive, fast, and interactive user interfaces using React and modern CSS frameworks.',
      icon: <FaReact className="text-4xl text-orange-500 dark:text-purple-500 mb-5" />
    },
    {
      title: 'Scalable Backends',
      description: 'Developing robust RESTful APIs and server-side logic using Node.js and Express.',
      icon: <FaNodeJs className="text-4xl text-orange-500 dark:text-purple-500 mb-5" />
    },
    {
      title: 'Database Management',
      description: 'Designing efficient NoSQL schemas and managing data flow with MongoDB and Mongoose.',
      icon: <FaDatabase className="text-4xl text-orange-500 dark:text-purple-500 mb-5" />
    },
    {
      title: 'Full-Stack Integration',
      description: 'Seamlessly connecting frontends and backends to deliver comprehensive end-to-end web applications.',
      icon: <FaLaptopCode className="text-4xl text-orange-500 dark:text-purple-500 mb-5" />
    }
  ];

  return (
    <section
      id="solutions"
      className="w-full py-10 flex flex-col justify-center bg-slate-50 dark:bg-slate-900/50"
    >
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col items-center h-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="pb-12 flex flex-col items-center"
        >
          {/* Badge */}
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 dark:bg-purple-900/30 text-orange-600 dark:text-purple-400 text-sm font-semibold mb-6">
            <FaLaptopCode />
            <span>My Solutions</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
            MERN Stack Development
          </h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-lg">
            Building scalable, high-performance web applications using modern
            technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full pt-4">
          {solutions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col text-left"
            >
              {item.icon}
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">
                {item.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
