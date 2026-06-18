import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Kategori from "./components/Kategori";
import Layanan from "./components/Layanan";
import BannerPromo from "./components/BannerPromo";
import Produk from "./components/Produk";
import Blog from "./components/Blog";
import Footer from "./components/Footer";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const incrementCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 font-sans antialiased scroll-smooth transition-colors">
      <Navbar cartCount={cartCount} />
      <Hero />
      <Kategori />
      <Layanan />
      <BannerPromo />
      <Produk onAddToCart={incrementCart} />
      <Blog />
      <Footer />
    </div>
  );
}

export default App;
