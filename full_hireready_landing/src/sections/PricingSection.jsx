import React from "react";
import { Check } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      title: "Basic",
      price: "₹499",
      duration: "/3 months",
      button: "START NOW @ ₹499",
      link: "https://payments.cashfree.com/forms/jobsecure",
      features: [
        "ATS-Friendly Resume Rewrite",
        "LinkedIn Headline & About Section Fix",
        "Gap Justification Support",
        "Basic Interview Preparation (HR Questions)",
        "Job Search Strategy (Where & How to Apply)",
        "3 Months WhatsApp Support (Text)",
        "Step-by-Step Job Roadmap (PDF)",
      ],
      highlighted: false,
    },
    {
      title: "Pro",
      price: "₹999",
      duration: "/3 months",
      button: "START NOW @ 999",
      link: "https://payments.cashfree.com/forms/jobsecure-pro",
      features: [
        "Everything in BASIC",
        "Premium ATS Resume (2 Formats)",
        "Full LinkedIn Optimization (Headline, About, Skills, Keywords)",
        "2 Guaranteed Interviews",
        "Priority WhatsApp Support (Faster Replies)",
      ],
      highlighted: true,
    },
    {
      title: "Premium",
      price: "₹1,999",
      duration: "/3 months",
      button: "START NOW @ 1,999",
      link: "https://payments.cashfree.com/forms/jobsecure-premium",
      features: [
        "Everything in PRO",
        "1–1 Career Coaching Call (20–30 min)",
        "6 Guaranteed Interviews",
        "Phone Support",
        "Gap Justification Support",
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="py-24 bg-[#eef2ff] dark:bg-gray-900 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`
                rounded-xl border p-8 shadow-sm transition
                bg-white dark:bg-gray-800
                ${
                  plan.highlighted
                    ? "border-green-600 scale-[1.03] shadow-lg"
                    : "border-gray-200 dark:border-gray-700"
                }
              `}
            >
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                {plan.title}
              </h3>

              {/* Price */}
              <div className="mt-6">
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {plan.price}
                </p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {plan.duration}
                </p>
              </div>

              {/* Button */}
              <button
                onClick={() => {
                  window.location.href = plan.link;
                }}
                className="
                  mt-6 w-full
                  bg-green-700 hover:bg-green-800
                  dark:bg-green-600 dark:hover:bg-green-700
                  transition text-white font-semibold text-lg
                  px-8 py-4 rounded-md shadow-md
                "
              >
                {plan.button}
              </button>

              {/* Features */}
              <p className="text-sm font-semibold mt-6 text-gray-900 dark:text-gray-100">
                What's included:
              </p>

              <ul className="mt-4 space-y-3 text-gray-700 dark:text-gray-300 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex gap-3">
                    <Check
                      className="w-4 h-4 text-green-600 dark:text-green-400 mt-1"
                      strokeWidth={2.5}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
