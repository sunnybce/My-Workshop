import React, { useState, useEffect } from "react";
import tractor from "../assets/tractor.jpg";
import thresher from "../assets/thresher-2.jpg";
import spare from "../assets/trolley.jpeg";

import MoreSlider from "../Component/MoreSlider";
import SeasonWise from "../Component/SeasonWise";
import Footer from "../Component/Footer";

function Home() {
  const slides = [
    { img: tractor, name: "Tractor" },
    { img: thresher, name: "Thresher Machine" },
    { img: spare, name: "Spare Parts" },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gray-900 text-white">

      {/* Top Contact Line */}
      <div className="text-center text-sm md:text-base border-b border-gray-700 py-5">
        📞 +91 9525773569 | 📍 Motihari | 🚚 All Tractor & Thresher Parts Available | 🕒 6AM – 7PM Open
      </div>

      {/* ================= HERO SECTION ================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center py-20 px-4">

        {/* LEFT SIDE TEXT */}
        <div className="text-center lg:text-left">

          <h1 className="text-2xl md:text-5xl font-extrabold text-yellow-400 mb-6 leading-tight">
            Shree Vishwakarma Eng. Works 
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Tractor & Thresher Parts Store
          </h2>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
           One Shop & Many Solution Tractor And Threshers Manfucturing And Service 
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
            <a
              href="tel:9525773569"
              className="bg-yellow-400 text-black px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-500 transition"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/919525773569"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-green-600 transition"
            >
              WhatsApp Order
            </a>
          </div>
        </div>

        {/* RIGHT SIDE SLIDER */}
        <div className="overflow-hidden rounded-3xl shadow-2xl">

          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div key={index} className="min-w-full relative">
                <img
                  src={slide.img}
                  alt={slide.name}
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute bottom-0 w-full bg-black/60 text-center py-4">
                  <p className="text-xl md:text-2xl font-semibold">
                    {slide.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
      {/* ================= HERO END ================= */}

      {/* More Products */}
      <div className="px-4">
        <MoreSlider />
      </div>

      {/* Season Wise */}
      <div className="px-4 mt-16">
        <SeasonWise />
      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Home;