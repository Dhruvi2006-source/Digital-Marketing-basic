import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  const phoneNumber = import.meta.env.VITE_WHATSAPP_NUMBER; // Ensure this is set in your .env file
  const message = encodeURIComponent("Hello Dhruvi, I would like to connect with you!");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white pl-4 pr-5 py-3 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] hover:-translate-y-1 transition-all duration-300 group"
      aria-label="Connect on WhatsApp"
    >
      <FaWhatsapp className="text-[28px]" />
      <span className="font-semibold text-[17px] hidden sm:block whitespace-nowrap">Let's connect</span>
    </a>
  );
};

export default WhatsAppButton;
