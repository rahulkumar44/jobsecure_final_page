import { useParams } from "react-router-dom";
import { blogs } from "../data/blogs";
import PageLayout from "../layout/PageLayout";
import React from "react";

const BlogDetails = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === id);

  if (!blog) {
    return <PageLayout title="Not Found">Blog not found</PageLayout>;
  }

  return (
    <PageLayout title={blog.title}>
      <p>{blog.content}</p>
    </PageLayout>
  );
};

export default BlogDetails;
