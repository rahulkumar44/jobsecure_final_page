import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import logo from "../assets/job-ready-hero-icon.webp";
import heroMan from "../assets/man-pic-hireright.jpg";

export default function Hero() {
  return (
    <section className="w-full bg-[#FAFAF8] dark:bg-gray-900 py-16 transition-colors">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Logo */}
          <img
            src={logo}
            alt="JobSecure Logo"
            className="w-44 mb-4 brightness-100 dark:brightness-90"
          />

          {/* Heading */}
          <h1 className="text-4xl lg:text-5xl font-semibold leading-tight text-gray-900 dark:text-gray-100">
            Get Interview-Ready & Land Your <br />
            Dream Job in 90 Days – Guaranteed.
          </h1>

          {/* Checklist */}
          <ul className="space-y-3 text-lg text-gray-800 dark:text-gray-300">
            {[
              "ATS Friendly Resume Rewrite",
              "LinkedIn Optimization",
              "Job Search Strategy",
              "Interview Preparation (HR + Basic Technical)",
              "Gap Justification Support",
              "3-Month WhatsApp Support",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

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
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center"
        >
          {/* Background Shape */}
          <div
            className="
              absolute inset-0 -z-10 w-[90%] h-[90%]
              bg-[#EDE5D4] dark:bg-gray-800
              rounded-[60px] rotate-6
              transition-colors
            "
          ></div>

          {/* Image */}
          <img
            src={heroMan}
            alt="Professional"
            className="w-[85%] h-auto object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}
