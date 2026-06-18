import React from "react";

const PRODUCTS = [
  {
    id: 1,
    name: "Boat Headphone",
    price: "$120",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    name: "Rocky Mountain",
    price: "$420",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    name: "Goggles Glass",
    price: "$320",
    img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Smart Watch",
    price: "$220",
    img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80",
  },
];

function Produk({ onAddToCart }) {
  return (
    <div id="shop" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-2">
          Our Products
        </h2>
        <p className="text-gray-500 text-sm">Explore Our Best-Selling Items</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map((prod) => (
          <div
            key={prod.id}
            className="group relative bg-white dark:bg-zinc-800 rounded-2xl p-4 border border-gray-100 dark:border-zinc-700 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
            <div className="h-48 w-full bg-gray-50 dark:bg-zinc-700 rounded-xl flex items-center justify-center overflow-hidden relative">
              <img
                src={prod.img}
                alt={prod.name}
                className="max-h-40 object-contain group-hover:scale-105 transition-transform"
              />

              {/* Add To Cart Hover Button */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <button
                  onClick={onAddToCart}
                  className="bg-red-500 text-white font-semibold px-4 py-2 rounded-full text-xs shadow-md transform translate-y-4 group-hover:translate-y-0 transition-all">
                  Add to cart
                </button>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-gray-800 dark:text-white">
                {prod.name}
              </h3>
              <p className="font-extrabold text-red-500 mt-1">{prod.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Produk;
