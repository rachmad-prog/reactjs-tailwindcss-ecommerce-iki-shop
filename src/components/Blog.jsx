import React from "react";

const BLOGS = [
  {
    id: 1,
    title: "How to choose perfect gadget",
    date: "Jan 12, 2024 by Admin",
    desc: "Tips and tricks on choosing electronics that match your dynamic daily needs.",
    img: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    title: "Perfect smartwatch for sports",
    date: "Jan 15, 2024 by Dilip",
    desc: "Review of the latest smart wearable sensors built for sports tracking optimization.",
    img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=400&q=80",
  },
];

function Blog() {
  return (
    <div id="blogs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-2">
          Recent News
        </h2>
        <p className="text-gray-500 text-sm">Explore Our Latest Blogs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {BLOGS.map((blog) => (
          <div
            key={blog.id}
            className="bg-white dark:bg-zinc-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-700 shadow-sm flex flex-col sm:flex-row">
            <div className="sm:w-1/2 h-48 sm:h-auto">
              <img
                src={blog.img}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:w-1/2 flex flex-col justify-between">
              <div>
                <p className="text-xs text-gray-400 font-medium mb-1">
                  {blog.date}
                </p>
                <h3 className="font-bold text-gray-800 dark:text-white text-lg line-clamp-2 hover:text-red-500 cursor-pointer transition-colors">
                  {blog.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-3">
                  {blog.desc}
                </p>
              </div>
              <button className="text-xs font-bold text-red-500 mt-4 text-left hover:underline">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
