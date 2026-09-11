import React from "react";
import { Check } from "lucide-react";
import trustImg from "../assets/trust-img.jpg";

export default function Trusted() {
  return (
    <section className="py-24 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP HEADING */}
        <h2 className="text-center text-3xl font-bold text-gray-900 dark:text-gray-100">
          Trusted by Job Seekers Across India
        </h2>

        <p className="text-center italic text-gray-600 dark:text-gray-400 mt-3">
          “Helping candidates get job-ready with proven strategies,
          professional resumes, and real interview results.”
        </p>

        {/* STATS CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-10 max-w-4xl mx-auto">
          {[
            { value: "900+", label: "Candidates Placed" },
            { value: "79.6%", label: "Rate of Success" },
            { value: "300+", label: "Interview Calls Secured" },
          ].map((item, i) => (
            <div
              key={i}
              className="
                bg-white dark:bg-gray-800
                border border-gray-200 dark:border-gray-700
                shadow-sm rounded-xl py-6 text-center
                transition-colors
              "
            >
              <p className="text-blue-600 dark:text-blue-400 text-3xl font-bold">
                {item.value}
              </p>
              <p className="text-gray-700 dark:text-gray-300 mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* WHO IS THIS FOR */}
        <div className="grid md:grid-cols-2 gap-10 mt-20 items-center">

          {/* Left Content */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Who is this program for ?
            </h3>

            <div className="h-1 w-14 bg-green-600 mt-2 mb-6"></div>

            <ul className="space-y-4 text-gray-700 dark:text-gray-300">
              {[
                `Freshers – Struggling to get interview calls even after applying everywhere.`,
                `Job Seekers With Career Gaps – People who need strong explanation frameworks to justify breaks.`,
                `Working Professionals (0–4 Years) – Looking to switch companies or upgrade their resume & LinkedIn.`,
                `Non-IT to IT Switchers – People trying to transition into IT roles with a smart job strategy.`,
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <Check
                    className="text-blue-600 dark:text-blue-400 w-5 h-5 mt-1"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src={trustImg}
              alt="program-image"
              className="rounded-lg shadow-md w-full max-w-md object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
