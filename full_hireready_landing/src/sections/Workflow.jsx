import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import heroImg from "../assets/how-it-works.jpg";

export default function Workflow() {
  const steps = [
    "Submit Your Details",
    "Get Your Resume Rewritten",
    "Optimize Your Job Search",
    "Get 3 Months Interview Support",
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-4xl font-semibold text-gray-900 dark:text-gray-100">
            How it Works
          </h2>

          {/* Green underline */}
          <div className="w-16 h-1 bg-green-500 mt-3 mb-10 rounded-full"></div>

          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="pb-6 border-b border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-4">
                  <Check
                    className="w-6 h-6 text-indigo-600 dark:text-indigo-400"
                    strokeWidth={2.5}
                  />
                  <p className="text-lg text-gray-800 dark:text-gray-300">
                    {step}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <button
            onClick={() => {
              window.location.href =
                "https://payments.cashfree.com/forms/jobsecure";
            }}
            className="
              mt-6 w-full md:w-auto
              bg-green-700 hover:bg-green-800
              dark:bg-green-600 dark:hover:bg-green-700
              transition
              text-white font-semibold text-lg
              px-8 py-4 rounded-md shadow-md
            "
          >
            START YOUR UPGRADE @ ₹499
          </button>
        </div>

        {/* RIGHT SIDE IMAGE WITH BLOB */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >
          {/* Blob Background */}
          <div className="absolute inset-0 bg-green-100 dark:bg-green-900/30 rounded-[60px] -rotate-3 scale-110 -z-10 transition-colors" />

          {/* Main Image */}
          <img
            src={heroImg}
            alt="workflow"
            className="rounded-[80px] shadow-lg object-cover w-[90%] md:w-full"
          />

          {/* Small green blob */}
          <div className="absolute bottom-8 left-4 bg-green-500 dark:bg-green-400 w-20 h-20 rounded-xl opacity-90"></div>
        </motion.div>

      </div>
    </section>
  );
}
