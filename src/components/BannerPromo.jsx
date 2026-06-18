import React from "react";

function BannerPromo() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-green-500 rounded-3xl p-8 sm:p-12 text-white grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative overflow-hidden">
        <div>
          <p className="text-sm uppercase tracking-widest opacity-90">
            20% OFF
          </p>
          <h2 className="text-4xl sm:text-6xl font-black uppercase leading-none my-2">
            Fine Smile
          </h2>
          <p className="text-sm">10 Jan to 28 Jan</p>
        </div>
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80"
            alt="Promo Product"
            className="w-48 h-48 object-cover rounded-2xl drop-shadow-2xl"
          />
        </div>
        <div className="space-y-3 md:text-right">
          <p className="text-lg font-semibold">Beats Solo Air</p>
          <h3 className="text-3xl sm:text-4xl font-bold uppercase">
            Summer Sale
          </h3>
          <p className="text-sm opacity-90">
            Nikmati kualitas musik jernih tanpa gangguan eksternal.
          </p>
          <button className="bg-white text-green-600 font-bold px-6 py-2 rounded-full hover:bg-opacity-90 transition-all">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default BannerPromo;
