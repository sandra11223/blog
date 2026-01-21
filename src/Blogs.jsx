import React from "react";

const Blogs = () => {
  const blogs = [
    {
      id: 1,
      title: "The Beauty of Handmade Art",
      author: "Sandra P",
      date: "Jan 02, 2026",
      description:
        "Handmade products carry emotions, culture, and creativity. Each piece tells a unique story.",
    },
    {
      id: 2,
      title: "Why Choose Handmade Products?",
      author: "Artora Team",
      date: "Jan 05, 2026",
      description:
        "Handcrafted items support artisans and offer quality that mass production cannot match.",
    },
    {
      id: 3,
      title: "Artora – Celebrating Creativity",
      author: "Creative Studio",
      date: "Jan 08, 2026",
      description:
        "Artora is a place where tradition meets modern design through handmade creations.",
    },
  ];

  return (
    <div className="min-h-screen  py-10 px-4">
     
      <h1 className="text-3xl font-bold text-center mb-8">
        Our Blog
      </h1>

      
      <div className="max-w-4xl mx-auto space-y-6">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
           
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>{blog.author}</span>
              <span>{blog.date}</span>
            </div>

            
            <h2 className="text-xl font-semibold mb-2">
              {blog.title}
            </h2>

          
            <p className="text-gray-600">
              {blog.description}
            </p>

           
            <button className="mt-4 text-indigo-600 font-medium hover:underline">
              Read More →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
