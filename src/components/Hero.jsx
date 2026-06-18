import React from "react";

function Hero() {
  return (
    <div id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      <div className="bg-gray-100 dark:bg-zinc-800 rounded-3xl min-h-[500px] flex items-center relative overflow-hidden p-8 sm:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center relative z-10">
          <div className="space-y-4 text-center md:text-left">
            <h4 className="text-xl font-bold text-gray-600 dark:text-gray-400">
              Beats Solo
            </h4>
            <h1 className="text-5xl sm:text-7xl font-extrabold uppercase text-gray-800 dark:text-white">
              Wireless
            </h1>
            <h2 className="text-4xl sm:text-6xl font-black text-white bg-red-500 md:bg-transparent md:text-red-500 inline-block md:block px-4 py-1 md:p-0 rounded-xl uppercase tracking-wider">
              Headphone
            </h2>
            <div>
              <button className="bg-red-500 hover:bg-red-600 text-white font-bold px-7 py-2.5 rounded-full shadow-lg transition-colors mt-4">
                Shop By Category
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
              alt="Headphone"
              className="w-full max-w-[350px] object-contain drop-shadow-2xl rounded-2xl"
            />
          </div>
        </div>
        {/* Background Big Text */}
        <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
          <h1 className="text-[12rem] sm:text-[18rem] font-black uppercase text-zinc-900">
            HEADPHONE
          </h1>
        </div>
      </div>
    </div>
  );
}

export default Hero;
