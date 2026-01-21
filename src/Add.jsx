import React, { useState } from "react";
import { blogss } from "./api/api";

const Add = () => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const userid = localStorage.getItem("id");

  const handleupload = async (e) => {
    e.preventDefault();

    if (!userid) {
      alert("User not logged in");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("author", formData.author);
    data.append("description", formData.description);
    data.append("image", formData.image);

    try {
      const res = await blogss(userid, data);
console.log(res);

      alert("Blog created successfully");
    } catch (error) {
      console.log("upload error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <form
        onSubmit={handleupload}
        className="bg-white shadow-xl rounded-xl p-10 w-full max-w-md"
      >
        <h2 className="text-4xl font-bold text-gray-800 mb-8">BLOG</h2>

        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full mb-5 p-3 border rounded-lg text-black"
        />

        <input
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Author"
          className="w-full mb-5 p-3 border rounded-lg text-black"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full mb-5 p-3 border rounded-lg text-black"
        />

        <label className="block text-gray-700 text-sm font-medium mb-1">
          Upload image
        </label>

        <input
          type="file"
          onChange={(e) =>
            setFormData({ ...formData, image: e.target.files[0] })
          }
          className="w-full text-sm text-gray-600 border border-gray-300 rounded-md p-2 bg-white focus:outline-none focus:ring-1 focus:ring-gray-400"
        />
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-gray-700">
            {formData.image ? formData.image.name : "No file chosen"}
          </span>

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-2 rounded-md font-semibold text-white hover:from-blue-600 hover:to-indigo-700 transition"
          >
            POST BLOG
          </button>
        </div>
      </form>
    </div>
  );
};

export default Add;