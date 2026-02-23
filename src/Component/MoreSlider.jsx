import React, { useEffect, useState } from "react";
import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";
import img9 from "../assets/img9.jpeg";
import img10 from "../assets/img10.jpeg";
import img11 from "../assets/img11.jpeg";
import img12 from "../assets/img12.jpeg";

function MoreSlider() {

  // ✅ Sirf 12 images
  const images = [
    { img: img1, name: "Tractor" },
    { img: img2, name: "Thresher" },
    { img: img3, name: "Spare Parts" },
    { img: img4, name: "Front Loader" },
    { img: img5, name: "Trolley" },
    { img: img6, name: "Engine Part" },
    { img: img7, name: "Blade" },
    { img: img8, name: "Gear Box" },
    { img: img9, name: "Hydraulic" },
    { img: img10, name: "Wheel" },
    { img: img11, name: "Machine Body" },
    { img: img12, name: "Drum" },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        prev >= images.length - 3 ? 0 : prev + 1
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full bg-gray-900 text-white py-16 px-4">

      <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
        More Products
      </h2>

      <div className="overflow-hidden max-w-6xl mx-auto">

        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 33.33}%)` }}
        >
          {images.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 
                         w-full 
                         sm:w-1/2 
                         lg:w-1/3 
                         px-4"
            >
              <div className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition duration-300">

                {/* Image Ratio Bigger */}
                <div className="aspect-[4/5]">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4 text-center font-bold text-lg">
                  {item.name}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default MoreSlider;