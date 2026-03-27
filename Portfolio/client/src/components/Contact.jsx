import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      const { data } = await axios.post(`${API_URL}/contact`, formData);
      if(data.success) {
        setStatus({ type: 'success', msg: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '' }); // Clear form
      }
    } catch (error) {
       setStatus({ 
           type: 'error', 
           msg: error.response?.data?.message || 'An error occurred. Please try again.' 
       });
    } finally {
        setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full py-20 flex flex-col justify-center">
      <div className="w-full px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 mx-auto flex flex-col justify-center h-full text-center md:text-left">
        <motion.div 
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="pb-8"
        >
          <h2 className="text-4xl font-bold inline border-b-4 border-orange-500 dark:border-purple-500 text-slate-800 dark:text-white">Contact</h2>
          <p className="mt-6 text-slate-500 dark:text-gray-400">Submit the form below to get in touch with me</p>
        </motion.div>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-10 mt-10">
          {/* Form Side */}
          <div className="flex justify-center items-center w-full">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col w-full p-8 shadow-2xl shadow-orange-900/10 dark:shadow-none rounded-xl bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 hover:border-orange-500 dark:hover:border-purple-500 transition-colors"
            >
              {status.msg && (
                <div className={`mb-4 px-4 py-3 rounded text-sm ${status.type === 'success' ? 'bg-green-100 text-green-700 border border-green-300 dark:bg-green-900/40 dark:text-green-400 dark:border-green-800' : 'bg-red-100 text-red-700 border border-red-300 dark:bg-red-900/40 dark:text-red-400 dark:border-red-800'}`}>
                    {status.msg}
                </div>
            )}
            
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              value={formData.name}
              onChange={handleChange}
              className="p-3 bg-slate-50 dark:bg-gray-900 border-2 rounded-md text-slate-800 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-purple-500 border-slate-200 dark:border-gray-700 mb-4 transition-colors"
            />
            
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              value={formData.email}
              onChange={handleChange}
              className="p-3 bg-slate-50 dark:bg-gray-900 border-2 rounded-md text-slate-800 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-purple-500 border-slate-200 dark:border-gray-700 mb-4 transition-colors"
            />
            
            <textarea
              name="message"
              rows="6"
              placeholder="Enter your message"
              required
              value={formData.message}
              onChange={handleChange}
              className="p-3 bg-slate-50 dark:bg-gray-900 border-2 rounded-md text-slate-800 dark:text-white focus:outline-none focus:border-orange-500 dark:focus:border-purple-500 border-slate-200 dark:border-gray-700 mb-6 transition-colors resize-none"
            ></textarea>

            <button 
                type="submit"
                disabled={loading}
                className="text-white bg-orange-600 hover:scale-105 duration-300 shadow-lg shadow-orange-500/30 dark:shadow-none dark:bg-gradient-to-b dark:from-purple-500 dark:to-indigo-600 px-6 py-3 my-2 mx-auto flex items-center rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Let\'s talk'}
            </button>
            </form>
          </div>

          {/* Details Side */}
          <div className="flex flex-col justify-center space-y-8 w-full">
            <div className="flex items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg shadow-orange-900/5 dark:shadow-none border border-slate-100 dark:border-gray-700 hover:border-orange-500 dark:hover:border-purple-500 transition-colors group">
              <div className="flex items-center justify-center p-4 bg-orange-100 dark:bg-gray-900 rounded-full text-orange-600 dark:text-purple-500 group-hover:bg-orange-600 group-hover:text-white dark:group-hover:bg-purple-600 dark:group-hover:text-white transition-colors">
                <FaMapMarkerAlt size={24} />
              </div>
              <div className="ml-6 flex-1">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Address</h3>
                <p className="text-slate-600 dark:text-gray-400">Darji Dhwarkadhish Soceity Near Sardar veg. market Padra, Vadodara, Gujrat , PinCode : 391440</p>
              </div>
            </div>

            <div className="flex items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg shadow-orange-900/5 dark:shadow-none border border-slate-100 dark:border-gray-700 hover:border-orange-500 dark:hover:border-purple-500 transition-colors group">
              <div className="flex items-center justify-center p-4 bg-orange-100 dark:bg-gray-900 rounded-full text-orange-600 dark:text-purple-500 group-hover:bg-orange-600 group-hover:text-white dark:group-hover:bg-purple-600 dark:group-hover:text-white transition-colors">
                <FaPhoneAlt size={24} />
              </div>
              <div className="ml-6 flex-1">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Phone Number</h3>
                <p className="text-slate-600 dark:text-gray-400">+91 6353776788</p>
              </div>
            </div>

            <div className="flex items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg shadow-orange-900/5 dark:shadow-none border border-slate-100 dark:border-gray-700 hover:border-orange-500 dark:hover:border-purple-500 transition-colors group">
              <div className="flex items-center justify-center p-4 bg-orange-100 dark:bg-gray-900 rounded-full text-orange-600 dark:text-purple-500 group-hover:bg-orange-600 group-hover:text-white dark:group-hover:bg-purple-600 dark:group-hover:text-white transition-colors">
                <FaEnvelope size={24} />
              </div>
              <div className="ml-6 flex-1">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">Email</h3>
                <p className="text-slate-600 dark:text-gray-400">technicaldhruvi06@gmail.com</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
