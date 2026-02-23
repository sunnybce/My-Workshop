import React from "react";
import Footer from "../Component/Footer";

import tr1 from "../assets/img1.jpeg";
import tr2 from "../assets/img3.jpeg";
import tr3 from "../assets/img14.jpeg";
import tr4 from "../assets/trolley.jpeg";
import tr5 from "../assets/trolley-2.jpg";
import tr6 from "../assets/img6.jpeg";

function TrolleySet() {

  const TrolleySet = [
    {
      img: tr1,
      title: "Heavy Duty Trolley Body",
      desc: "High-strength steel se bana heavy-duty trolley body jo zyada load capacity handle karta hai."
    },
    {
      img: tr2,
      title: "Hydraulic Tipping System",
      desc: "Smooth hydraulic lifting system for easy unloading aur long-term durability."
    },
    {
      img: tr3,
      title: "Custom Size Manufacturing",
      desc: "Customer requirement ke hisaab se size aur design customize karte hain."
    },
    {
      img: tr4,
      title: "Strong Chassis Frame",
      desc: "Reinforced chassis frame jo rough road conditions me bhi stable rahe."
    },
    {
      img: tr5,
      title: "Powder Coated Finish",
      desc: "Rust-resistant powder coating jo trolley ko long life aur premium look deta hai."
    },
    {
      img: tr6,
      title: "Axle & Wheel Assembly",
      desc: "High-quality axle aur tyre fitting for smooth transportation."
    }
  ];

  return (
    <div className="bg-gradient-to-b from-gray-950 to-gray-900 text-white min-h-screen flex flex-col">

      <div className="flex-grow">

        {/* Hero Section */}
        <div className="text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">
            Trolley Set Manufacturing
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Hum professional trolley manufacturer hain jo high-quality material,
            modern fabrication techniques aur strong welding standards ke saath
            durable trolley set banate hain. Quality aur strength hamari pehchaan hai.
          </p>
        </div>

        {/* Trust Section */}
        <div className="max-w-6xl mx-auto px-6 pb-12 text-center">
          <p className="text-gray-400 text-lg leading-relaxed">
            Saalon ka experience aur hazaaron satisfied customers ka trust
            hamare kaam ki quality ko darshata hai. Har trolley ko
            quality check process se guzara jata hai taaki aapko mile
            strong, safe aur long-lasting product.
          </p>
        </div>

        {/* Product Grid */}
        <div className="max-w-7xl mx-auto px-6 pb-20 grid 
                        grid-cols-1 
                        sm:grid-cols-2 
                        lg:grid-cols-3 
                        gap-10">

          {TrolleySet.map((item, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              <div className="h-56 w-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-yellow-400 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </div>
          ))}

        </div>

        {/* Call to Action */}
        <div className="text-center pb-16">
          <h2 className="text-2xl font-semibold mb-4">
            Looking for a Strong & Reliable Trolley?
          </h2>
          <button className="bg-yellow-500 text-black px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition">
            Contact Us Today
          </button>
        </div>

      </div>

      <Footer />

    </div>
  );
}

export default TrolleySet;