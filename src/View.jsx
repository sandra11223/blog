import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const View = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/post/getblogs");
      setBlogs(res.data);
    } catch (error) {
      console.log("Error fetching blogs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading blogs...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-50/40 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">
            Latest Blogs
          </h1>

          <Link
            to="/addblog"
            className="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            + Add Blog
          </Link>
        </div>

        {blogs.length === 0 ? (
          <p className="text-center text-gray-500">No blogs available</p>
        ) : (
          <div className="grid gap-6">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="backdrop-blur-md rounded-2xl p-6 shadow-[0_15px_40px_rgba(236,72,153,0.25)]"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {blog.title}
                </h2>

                <p className="text-gray-600 mb-4 whitespace-pre-line">
                  {blog.description}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>✍️ {blog.author}</span>
                  <span>
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            to="/"
            className="text-gray-800 font-medium hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default View;
