import React from "react";
// import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

import m1 from "../assets/img35.jpeg";
import m2 from "../assets/img36.jpeg";
import m3 from "../assets/img37.jpeg";
import m4 from "../assets/img40.jpeg";
import m5 from "../assets/img38.jpeg";

function MakkaThresher() {

  const thresherData = [
    {
      img: m1,
      title: "Heavy Duty Feeding System",
      desc: "Makka ko machine ke feeding chamber me dala jata hai. Strong rotating drum aur blades makka ko efficiently separate karte hain. Is system se fast aur safe threshing hoti hai."
    },
    {
      img: m2,
      title: "High-Speed Separation Drum",
      desc: "High-speed drum makka ke dane aur bhusa ko alag karta hai. Yeh system damage-free grain output deta hai aur productivity badhata hai."
    },
    {
      img: m3,
      title: "Powerful Motor Operation",
      desc: "Strong motor aur belt system smooth operation deta hai. Field me continuous kaam ke liye heavy-duty motor use hota hai."
    },
    {
      img: m4,
      title: "Clean Grain Output System",
      desc: "Filtered output system se dane saf aur ready-to-market milte hain. Dust aur waste alag nikal jata hai."
    },
    {
      img: m5,
      title: "Field Ready & Easy Transport",
      desc: "Strong wheel base aur compact design se machine ko field me easily move kiya ja sakta hai."
    }
  ];

  return (
    <>
      {/* <Navbar /> */}

      <div className="bg-gradient-to-b from-gray-950 to-gray-900 text-white min-h-screen">

        {/* Header */}
        <div className="text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">
            Makka Thresher Machine
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Modern technology aur heavy-duty build ke saath hamari makka thresher machine
            fast, safe aur high-efficiency output deti hai. Kisan bhaiyon ke bharose ki pehchaan.
          </p>
        </div>

        {/* Machine Sections */}
        <div className="max-w-7xl mx-auto px-6 pb-20 space-y-20">

          {thresherData.map((item, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="flex justify-center">
                <img
                  src={item.img}
                  alt={item.title}
                  className="rounded-3xl shadow-2xl w-full max-w-md h-[400px] object-cover border-4 border-yellow-500 hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div>
                <h2 className="text-3xl font-bold text-yellow-400 mb-4">
                  {item.title}
                </h2>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div className="bg-gray-800 p-4 rounded-xl shadow-lg">
                  <p className="text-sm text-gray-400">
                    ✔ Trusted by 5000+ Farmers  
                    <br />
                    ✔ High Efficiency Output  
                    <br />
                    ✔ Durable & Field Tested Design
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Final Trust Section */}
        <div className="text-center pb-20 px-6">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
            क्यों चुनें हमारी Makka Thresher?
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Strong fabrication, long life performance aur affordable pricing ke saath
            hamari machine har season me reliable kaam karti hai.
            Ek baar seva ka mauka zaroor dein.
          </p>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default MakkaThresher;