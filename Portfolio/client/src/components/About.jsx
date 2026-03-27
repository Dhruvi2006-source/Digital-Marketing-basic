import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCode } from 'react-icons/fa';

const About = () => {
  return (
    <section
      id="about"
      className="w-full py-10 flex flex-col justify-center bg-white dark:bg-slate-950"
    >
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Title & Main Intro */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left"
          >
            <div className="pb-6 lg:pb-8 flex justify-center lg:justify-start">
              <h2 className="text-4xl md:text-5xl font-bold inline border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white pb-2">
                About Me
              </h2>
            </div>
            <h3 className="text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300 mt-4 leading-snug">
              A MERN Stack Developer{" "}
              <span className="text-orange-500 dark:text-purple-500">
                focused on building reliable and scalable
              </span>{" "}
              web applications.
            </h3>
            <p className="text-lg mt-6 text-slate-500 dark:text-gray-400 leading-relaxed">
              I build clean, scalable, and real-world solutions with strong
              attention to detail and clear communication. I’m passionate about
              writing maintainable code and delivering high-quality work on
              time.
            </p>
          </motion.div>

          {/* Right Side: Detailed Text & Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-2xl shadow-sm text-left">
              <p className="text-lg text-slate-600 dark:text-gray-300 leading-relaxed font-light mb-6">
                Hello! I’m{" "}
                <strong className="font-semibold text-slate-800 dark:text-white">
                  Dhruvi
                </strong>
                , a software engineer who enjoys turning ideas into real and
                reliable digital products. My journey began with a curiosity
                about how websites work behind the scenes, and evolved into a
                strong interest in building full-stack applications.
              </p>
              <p className="text-lg text-slate-600 dark:text-gray-300 leading-relaxed font-light">
                I Working with{" "}
                <strong className="font-semibold text-slate-800 dark:text-white">
                  React
                </strong>{" "}
                on the frontend and{" "}
                <strong className="font-semibold text-slate-800 dark:text-white">
                  Node.js + Express
                </strong>{" "}
                on the backend, building complete applications—from user
                interfaces to scalable APIs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* Quick Info Cards */}
              <div className="flex items-center gap-4 bg-orange-50 dark:bg-purple-900/20 p-5 rounded-xl border border-orange-100 dark:border-purple-800/30 text-left hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-orange-500 dark:text-purple-400 shadow-sm shrink-0">
                  <FaCode size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white text-md">
                    Clean Code
                  </h4>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    Maintainable & scalable
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-orange-50 dark:bg-purple-900/20 p-5 rounded-xl border border-orange-100 dark:border-purple-800/30 text-left hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-orange-500 dark:text-purple-400 shadow-sm shrink-0">
                  <FaBriefcase size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-white text-md">
                    Reliable Delivery
                  </h4>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    On time & high quality
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
