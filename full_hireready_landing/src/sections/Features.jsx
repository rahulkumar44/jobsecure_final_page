import React from "react";
import { motion } from "framer-motion";
import {
  FileSearch,
  Clock,
  Search,
  Mic,
  Linkedin,
  MessageCircle,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <FileSearch className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
      title: "ATS Optimization",
      desc: "Your resume is rewritten to pass ATS filters, increasing your chances of getting shortlisted.",
    },
    {
      icon: <Clock className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
      title: "Fast Resume Delivery",
      desc: "Receive your professionally rewritten resume within 24–48 hours, ready to apply instantly.",
    },
    {
      icon: <Search className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
      title: "Job Search Strategy",
      desc: "We guide you on where to apply, how to apply, and how to increase interview calls smartly.",
    },
    {
      icon: <Mic className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
      title: "Interview Guidance",
      desc: "Get HR question preparation, gap-explanation help, and confidence-building tips.",
    },
    {
      icon: <Linkedin className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
      title: "LinkedIn Optimization",
      desc: "Your headline, About section, and skills are rewritten to improve recruiter visibility.",
    },
    {
      icon: <MessageCircle className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />,
      title: "3 Months WhatsApp Support",
      desc: "Get continuous help, ask doubts anytime, and receive personalized job recommendations.",
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Indicator */}
        <div className="flex justify-center mb-12">
          <div className="w-20 h-1 bg-green-500 rounded-full"></div>
        </div>

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 dark:text-gray-100">
            Our Services
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="
                p-8 rounded-2xl border shadow-sm transition
                bg-white dark:bg-gray-800
                border-gray-200 dark:border-gray-700
                hover:shadow-md dark:hover:shadow-lg
              "
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                  {item.icon}
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-gray-600 dark:text-gray-300 text-[15px] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
