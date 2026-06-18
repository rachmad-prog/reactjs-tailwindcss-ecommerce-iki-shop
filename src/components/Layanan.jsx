import React from "react";

function Layanan() {
  const services = [
    { title: "Free Shipping", desc: "Free Shipping On All Order", icon: "🚚" },
    { title: "Safe Money", desc: "30 Days Money Back", icon: "🛡️" },
    { title: "Secure Payment", desc: "All Payment Secure", icon: "💳" },
    {
      title: "Online Support 24/7",
      desc: "Technical Support 24/7",
      icon: "🎧",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {services.map((srv, idx) => (
          <div
            key={idx}
            className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4 p-4">
            <span className="text-4xl">{srv.icon}</span>
            <div>
              <h4 className="font-bold text-gray-800 dark:text-white">
                {srv.title}
              </h4>
              <p className="text-xs text-gray-500">{srv.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Layanan;
