import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaLaptop, FaMobileAlt, FaBullhorn, FaCode, FaDatabase, FaPenNib, FaStar } from 'react-icons/fa';

const API_URL = import.meta.env.VITE_API_URL;

const getIcon = (title) => {
  const t = title.toLowerCase();
  const iconClass = "text-4xl text-orange-500 dark:text-purple-500 mb-6";
  
  if (t.includes('web')) return <FaLaptop className={iconClass} />;
  if (t.includes('app') || t.includes('mobile')) return <FaMobileAlt className={iconClass} />;
  if (t.includes('market') || t.includes('seo')) return <FaBullhorn className={iconClass} />;
  if (t.includes('software') || t.includes('code')) return <FaCode className={iconClass} />;
  if (t.includes('data')) return <FaDatabase className={iconClass} />;
  if (t.includes('design') || t.includes('ui')) return <FaPenNib className={iconClass} />;
  return <FaStar className={iconClass} />;
};

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
         const { data } = await axios.get(`${API_URL}/portfolio`);
         if(data.success) {
             setServices(data.data.services || []);
         }
      } catch (error) {
        console.error('Error fetching services', error);
      } finally {
          setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <section
      id="services"
      className="w-full py-10 flex flex-col justify-center bg-slate-50 dark:bg-slate-900/50"
    >
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="pb-12"
        >
          <h2 className="text-4xl font-bold inline border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white">
            Services I Offer
          </h2>
          {/* <p className="mt-6 text-slate-500 dark:text-gray-400">What I offer</p> */}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full pt-8">
          {loading ? (
            <p className="text-slate-500 dark:text-slate-400 col-span-full">
              Loading services...
            </p>
          ) : services.length > 0 ? (
            services.map((srv, index) => (
              <motion.div
                key={srv._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 p-8 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.2)] hover:shadow-xl transition-all duration-300 flex flex-col text-left group"
              >
                {getIcon(srv.title)}
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 group-hover:text-orange-500 dark:group-hover:text-purple-400 transition-colors duration-300">
                  {srv.title}
                </h3>

                {srv.features && srv.features.length > 0 && (
                  <ul className="space-y-3 flex-grow">
                    {srv.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start text-slate-600 dark:text-slate-300 text-sm"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500 dark:bg-purple-500 mt-2 mr-3 shrink-0"></span>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))
          ) : (
            <p className="text-slate-500 dark:text-slate-400 col-span-full">
              No services available yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
