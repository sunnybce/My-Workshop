import React from "react";
// import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

import p1 from "../assets/img15.jpeg";
import p2 from "../assets/img42.jpeg";
import p3 from "../assets/img43.jpeg";
import p4 from "../assets/img44.jpeg";
import p5 from "../assets/img38.jpeg";

function Planner() {

  const plannerData = [
    {
      img: p1,
      title: "Heavy Duty Blade System",
      desc: "Strong steel blade system jo mitti ko evenly cut aur level karta hai. Long life aur high performance ke liye designed."
    },
    {
      img: p2,
      title: "Field Leveling Operation",
      desc: "Field me smooth leveling ke liye balanced structure aur strong body support."
    },
    {
      img: p3,
      title: "Adjustable Height Control",
      desc: "Height adjustment system se mitti ko required level tak perfectly plan kiya ja sakta hai."
    },
    {
      img: p4,
      title: "Strong Frame & Welding",
      desc: "Reinforced frame aur heavy welding quality jo rough field conditions me bhi stable rahe."
    },
    {
      img: p5,
      title: "Easy Tractor Attachment",
      desc: "Universal tractor fitting system se fast aur secure attachment milta hai."
    }
  ];

  return (
    <>
      {/* <Navbar /> */}

      <div className="bg-gradient-to-b from-gray-950 to-gray-900 text-white min-h-screen">

        {/* Header */}
        <div className="text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">
            Mitti Planner Machine
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Advanced technology aur strong fabrication ke saath hamari Mitti Planner
            machine perfect field leveling aur soil preparation ke liye ideal solution hai.
          </p>
        </div>

        {/* Cards Section */}
        <div className="max-w-7xl mx-auto px-6 pb-20 grid 
                        grid-cols-1 
                        sm:grid-cols-2 
                        lg:grid-cols-3 
                        gap-10">

          {plannerData.map((item, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-3xl shadow-xl overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300"
            >
              {/* Image */}
              <div className="h-64 w-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-yellow-400 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div className="bg-gray-700 p-3 rounded-lg text-xs text-gray-300">
                  ✔ Field Tested Design <br />
                  ✔ Durable & Long Life <br />
                  ✔ Trusted by Farmers
                </div>
              </div>

            </div>
          ))}

        </div>

        {/* Final Section */}
        <div className="text-center pb-20 px-6">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
            क्यों चुनें हमारी Mitti Planner?
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Strong material, precise leveling aur reliable performance ke saath
            hamari machine har season me best output deti hai.
            Ek baar seva ka mauka zaroor dein.
          </p>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default Planner;