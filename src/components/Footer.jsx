import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-zinc-950 text-gray-600 dark:text-gray-400 pt-16 pb-8 border-t border-gray-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <h3 className="text-2xl font-black text-red-500 uppercase">
            Iki-Shop
          </h3>
          <p className="text-sm">
            Toko elektronik serba ada terlengkap yang melayani semua kebutuhan
            komputasi harian Anda.
          </p>
        </div>

        {/* Links 1 */}
        <div>
          <h4 className="font-bold text-gray-800 dark:text-white text-lg mb-4">
            Important Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#home" className="hover:text-red-500">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-red-500">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-red-500">
                Contact
              </a>
            </li>
            <li>
              <a href="#blogs" className="hover:text-red-500">
                Blog
              </a>
            </li>
          </ul>
        </div>

        {/* Links 2 */}
        <div>
          <h4 className="font-bold text-gray-800 dark:text-white text-lg mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#shop" className="hover:text-red-500">
                Trending Products
              </a>
            </li>
            <li>
              <a href="#shop" className="hover:text-red-500">
                Best Selling
              </a>
            </li>
            <li>
              <a href="#shop" className="hover:text-red-500">
                Top Rated
              </a>
            </li>
          </ul>
        </div>

        {/* Contact/Address */}
        <div className="space-y-3 text-sm">
          <h4 className="font-bold text-gray-800 dark:text-white text-lg mb-1">
            Address
          </h4>
          <p>📍 Bogor, Jawa Barat, Indonesia</p>
          <p>📞 +62 851-6270-1391</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs mt-12 pt-6 border-t border-gray-200 dark:border-zinc-800">
        <p>
          &copy; {new Date().getFullYear()} Iki-Shop. All rights reserved. by
          Rachmadinata, S.Kom
        </p>
      </div>
    </footer>
  );
}

export default Footer;
