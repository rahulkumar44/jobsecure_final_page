import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

// IMPORT YOUR 3 TESTIMONIAL IMAGES
import t1 from "../assets/t1.webp";
import t2 from "../assets/t2.webp";
import t3 from "../assets/t3.webp";

const testimonials = [
  {
    text: `My old resume wasn't getting shortlisted anywhere. After JobSecure, I finally understood ATS. I got 3 calls in the first week.`,
    name: "Mihir A.",
    title: "Fresher (IT Tech)",
    img: t1,
  },
  {
    text: `I wanted to switch from Non-IT to IT. The resume + job search strategy gave me direction. I cracked my first interview in 2 weeks.`,
    name: "Amandeep K.",
    title: "Non-IT to IT Switcher",
    img: t2,
  },
  {
    text: `Got 2 interview calls within 10 days after the resume rewrite. The gap explanation framework helped me confidently face HR.`,
    name: "Priya S.",
    title: "Career Gap Candidate",
    img: t3,
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-[#F6F0DB] dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6 space-y-28">

        {testimonials.map((item, index) => (
          <div
            key={index}
            className={`grid md:grid-cols-2 items-center gap-10`}
          >
            {/* TEXT BLOCK */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <Quote
                className="text-blue-600 dark:text-blue-400 w-7 h-7"
                strokeWidth={2.5}
              />

              <p className="text-[18px] italic leading-relaxed text-gray-900 dark:text-gray-200 max-w-xl">
                “ {item.text} ”
              </p>

              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-100">
                  {item.name}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.title}
                </p>
              </div>
            </motion.div>

            {/* IMAGE BLOCK */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 bg-[#0E2B66] dark:bg-gray-800"></div>

              <img
                src={item.img}
                alt="testimonial"
                className="w-full object-cover shadow-xl rounded-md"
              />
            </motion.div>
          </div>
        ))}

      </div>
    </section>
  );
}
