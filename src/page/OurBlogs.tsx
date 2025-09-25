import React, { useEffect, useState } from "react";
import Navbar from "../components/singular/Navbar";
import Footer from "../components/singular/Footer";
import { getBlogsAPI } from "../service/blog-apis";
import { useNavigate } from "react-router-dom";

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

const OurBlogs: React.FC = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    getBlogsAPI()
      .then((res) => setBlogs(res))
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <>
      <Navbar />
      <div className="bg-white text-black min-h-screen">
        {/* Only All Posts button */}
        <div className="flex justify-center border-b border-gray-800 px-6 py-4 text-sm">
          <button className="px-3 py-1 rounded-full bg-blue text-black font-medium">
            All Posts
          </button>
        </div>

        {/* Blog grid */}
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              onClick={() => navigate(`/blog/${blog.id}`)}
              className="relative border-t border-gray-800 pt-6 flex flex-col justify-between hover:opacity-90 transition"
            >
              {/* Top: Icon + Date */}
              <div className="flex justify-between items-start mb-4">
                <img
                  src={blog.thumbnail}
                  alt={blog.title}
                  className="w-10 h-10 object-contain"
                />
                <p className="text-sm text-gray-400">
                  {new Date(blog.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>

              {/* Title + Excerpt */}
              <div>
                <h2 className="text-2xl font-semibold mb-3 leading-snug">
                  {blog.title}
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {blog.excerpt}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-2 mt-6">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    blog.author
                  )}&background=random&color=fff`}
                  alt={blog.author}
                  className="w-6 h-6 rounded-full"
                />
                <span className="text-sm text-gray-300">{blog.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OurBlogs;
