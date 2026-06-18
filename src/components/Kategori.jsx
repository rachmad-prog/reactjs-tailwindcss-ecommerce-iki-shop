import React from "react";

function Kategori() {
  const categories = [
    {
      name: "Earphone",
      bg: "bg-zinc-800 text-white",
      img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Gadget",
      bg: "bg-yellow-500 text-white",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80",
    },
    {
      name: "Laptop",
      bg: "bg-red-500 text-white",
      img: "https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=300&q=80",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, index) => (
          <div
            key={index}
            className={`${cat.bg} p-6 rounded-3xl relative h-[220px] flex items-end overflow-hidden group shadow-md`}>
            <div className="relative z-10 space-y-2">
              <p className="text-sm opacity-70">Enjoy with</p>
              <h3 className="text-2xl font-bold">{cat.name}</h3>
              <button className="bg-white text-gray-900 px-4 py-1.5 rounded-full font-semibold text-xs hover:bg-opacity-90 transition-all">
                Browse
              </button>
            </div>
            <img
              src={cat.img}
              alt={cat.name}
              className="absolute right-2 top-4 w-32 h-32 object-cover rounded-xl group-hover:scale-110 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Kategori;
