import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogs } from "../data/blogs";
import PageLayout from "../layout/PageLayout";
import React from "react";

export default function Blogs() {
  return (
    <PageLayout title="Blogs">
      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map((blog, i) => (
          <motion.div
            key={blog.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-lg border hover:shadow-md"
          >
            <h3 className="text-xl font-semibold">{blog.title}</h3>
            <p className="text-gray-600 mt-2">{blog.excerpt}</p>
            <Link
              to={`/blogs/${blog.id}`}
              className="text-indigo-600 font-medium mt-4 inline-block"
            >
              Read More →
            </Link>
          </motion.div>
        ))}
      </div>
    </PageLayout>
  );
}
