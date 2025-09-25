import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/singular/Navbar";
import Footer from "../components/singular/Footer";
import { getBlogsAPI } from "../service/blog-apis";

type Blog = {
  id: number;
  title: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  thumbnail: string;
  excerpt: string;
  content: string;
};

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);

useEffect(() => {
  getBlogsAPI()
    .then((res: Blog[]) => {
      const found = res.find((b: Blog) => b.id === Number(id));
      setBlog(found || null);
    })
    .catch((err) => console.error(err));
}, [id]);


  if (!blog) return <div className="text-center mt-20">Blog not found</div>;

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto py-12 px-6">
        <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
        <div className="flex items-center gap-4 mb-6">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              blog.author
            )}&background=random&color=fff`}
            alt={blog.author}
            className="w-8 h-8 rounded-full"
          />
          <span>{blog.author}</span>
          <span className="text-gray-500">
            {new Date(blog.date).toLocaleDateString()}
          </span>
        </div>
        <img
          src={blog.thumbnail || "https://via.placeholder.com/600"}
          alt={blog.title}
          className="w-full h-auto mb-6"
        />
        <p className="text-gray-700 leading-relaxed">{blog.content}</p>
        <div className="mt-6">
          <strong>Category:</strong> {blog.category}
        </div>
        <div className="mt-2">
          <strong>Tags:</strong> {blog.tags.join(", ")}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BlogDetail;
