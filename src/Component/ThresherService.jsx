import React from "react";
import Footer from "../Component/Footer";

import t1 from "../assets/img5.jpeg";
import t2 from "../assets/img10.jpeg";
import t3 from "../assets/img9.jpeg";
import t4 from "../assets/img7.jpeg";
import t5 from "../assets/img8.jpeg";
import t6 from "../assets/img6.jpeg";

function ThresherService() {

  const services = [
    {
      img: t1,
      title: "Complete Machine Repair",
      desc: "Thresher machine ki complete repairing aur servicing expert mechanics ke dwara ki jati hai."
    },
    {
      img: t2,
      title: "Drum & Blade Service",
      desc: "Drum aur blade alignment aur replacement genuine parts ke saath."
    },
    {
      img: t3,
      title: "Bearing Replacement",
      desc: "High-quality bearing replacement se machine smooth aur powerful chalti hai."
    },
    {
      img: t4,
      title: "Motor & Engine Check",
      desc: "Engine aur motor ka full inspection taaki performance best rahe."
    },
    {
      img: t5,
      title: "Season Preparation Service",
      desc: "Harvest season se pehle full machine checkup service."
    },
    {
      img: t6,
      title: "Emergency Breakdown Support",
      desc: "Achanak problem hone par turant repair aur support service."
    }
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">

      <div className="flex-grow">

        {/* Header */}
        <div className="text-center py-16 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-4">
            Thresher Service
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Hum provide karte hain trusted aur professional thresher repair services.
            Quality parts, experienced mechanics aur honest pricing ke saath.
            Ek baar humein seva ka mauka zaroor dein.
          </p>
        </div>

        {/* Trust Section */}
        <div className="max-w-6xl mx-auto px-6 pb-12 text-center">
          <p className="text-gray-400 text-lg leading-relaxed">
            Saalon se hazaaron kisan bhaiyon ka bharosa hum par bana hua hai.
            Hamara focus sirf ek cheez par hai — Quality Service & Long-Term Relationship.
            Har machine ko personally inspect kiya jata hai taaki aapko mile best performance.
          </p>
        </div>

        {/* Service Cards */}
        <div className="max-w-7xl mx-auto px-6 pb-20 grid 
                        grid-cols-1 
                        sm:grid-cols-2 
                        lg:grid-cols-3 
                        gap-10">

          {services.map((item, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition duration-300"
            >

              <div className="h-56 w-full">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5">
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

      </div>

      <Footer />

    </div>
  );
}

export default ThresherService;