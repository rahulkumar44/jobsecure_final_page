import { FaWhatsapp } from "react-icons/fa";
import React from "react";

export default function WhatsAppSection() {
  return (
    <section className="hidden md:block w-full bg-[#e8fff0] py-14">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        
        {/* Left text */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Need Help? Chat With Us on WhatsApp
          </h2>
          <p className="text-gray-600 mt-2">
            Get instant support, ask questions, and talk to our team directly.
          </p>
        </div>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/9999999"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 shadow-md transition-all"
        >
          <FaWhatsapp className="text-xl" />
          Chat on WhatsApp
        </a>
      </div>
    </section>
  );
}
