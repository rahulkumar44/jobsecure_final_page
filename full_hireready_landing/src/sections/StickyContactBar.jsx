import React from "react";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function StickyContactBar() {
  const phone = "8892747258";
  const whatsappNumber = "8892747258";

  return (
    <div>
      {/* Sticky bar - mobile only */}
      <div
        className="
          fixed bottom-0 left-0 w-full
          bg-white dark:bg-gray-900
          shadow-2xl border-t
          border-gray-300 dark:border-gray-700
          flex justify-between px-6 py-3
          md:hidden z-50
          transition-colors
        "
      >
        {/* Call Button */}
        <a
          href={`tel:${phone}`}
          className="
            flex items-center gap-2
            bg-green-600 hover:bg-green-700
            dark:bg-green-500 dark:hover:bg-green-600
            text-white px-4 py-2
            rounded-full w-[48%]
            justify-center transition
          "
        >
          <Phone size={18} />
          <span className="text-sm font-semibold">Call</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex items-center gap-2
            bg-green-500 hover:bg-green-600
            dark:bg-green-600 dark:hover:bg-green-700
            text-white px-4 py-2
            rounded-full w-[48%]
            justify-center transition
          "
        >
          <FaWhatsapp size={18} />
          <span className="text-sm font-semibold">WhatsApp</span>
        </a>
      </div>

      {/* Desktop Call Bar */}
      <div
        className="
          hidden md:flex w-full
          bg-green-600 dark:bg-green-700
          py-8 justify-center items-center
          transition-colors
        "
      >
        <a
          href={`tel:${phone}`}
          className="
            text-white text-xl font-semibold
            px-8 py-3
            bg-green-700 hover:bg-green-800
            dark:bg-green-800 dark:hover:bg-green-900
            rounded-lg shadow-lg transition
          "
        >
          📞 Call Now: {phone}
        </a>
      </div>
    </div>
  );
}
