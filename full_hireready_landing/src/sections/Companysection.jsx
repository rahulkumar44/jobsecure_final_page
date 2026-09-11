import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const links = [
  { label: "Our Story", path: "/our-story" },
  { label: "Awards", path: "/awards" },
  { label: "Team", path: "/team" },
  { label: "Careers", path: "/careers" },
  { label: "Meet the Experts", path: "/meet-the-experts" },
  { label: "Join Us", path: "/join-us" },
  { label: "Blogs", path: "/blogs" },

  // ✅ NEW
  { label: "Reviews", path: "/reviews" },
];

export default function CompanySection() {
  return (
    <section className="bg-[#f9f9f7] dark:bg-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold mb-8 text-gray-900 dark:text-gray-100"
        >
          Company
        </motion.h3>

        {/* Links */}
        <motion.ul
          initial="hidden"
          whileInView="visible"
          variants={{
            visible: {
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        >
          {links.map((item) => (
            <motion.li
              key={item.path}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ x: 6 }}
            >
              <Link
                to={item.path}
                className="
                  text-gray-700 dark:text-gray-300
                  font-medium
                  hover:text-indigo-600 dark:hover:text-indigo-400
                  transition-colors duration-200
                "
              >
                {item.label}
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
