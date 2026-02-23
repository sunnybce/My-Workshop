import React from "react";
import Footer from "../Component/Footer";

import service1 from "../assets/img4.jpeg";
import service2 from "../assets/img14.jpeg";
import service3 from "../assets/img32.jpeg";
import service4 from "../assets/img18.jpeg";
import service5 from "../assets/img17.jpeg";

function TractorService() {
  const services = [
    {
      img: service1,
      title: "Engine Repair Service",
      desc: "Hum tractor engine ki complete repairing aur maintenance service provide karte hain. High-quality parts aur expert mechanics ke saath engine performance ko best banate hain."
    },
    {
      img: service2,
      title: "Manufacturer Of Trolley",
      desc: "Manufacture Of Trolley And india's no 1 trolley making  of Svewp Products ."
    },
    {
      img: service3,
      title: "Hydraulic System Repair",
      desc: "Hydraulic lift aur oil system ki checking aur repair. Tractor lifting power ko strong aur safe banane ke liye genuine parts ka use."
    },
    {
      img: service4,
      title: "Full Body Maintenance",
      desc: "Tractor body alignment, painting aur complete maintenance service. Aapka tractor dikhe bilkul naya aur powerful."
    },
    {
      img: service5,
      title: "Emergency Breakdown Support",
      desc: "Achanak breakdown hone par turant service support. Fast response aur reliable repair solution ke saath hum hamesha taiyaar."
    }
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">

      <div className="flex-grow">

        {/* HEADER */}
        <div className="text-center py-16 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-4">
            Tractor Service
          </h1>
          <p className="text-gray-400 text-lg">
            Professional Tractor Repair & Maintenance Services
          </p>
        </div>

        {/* SERVICES SECTION */}
        <div className="max-w-7xl mx-auto px-6 pb-20 space-y-20">

          {services.map((service, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >

              {/* IMAGE */}
              <div className={`${index % 2 !== 0 ? "md:order-2" : ""}`}>
                <img
                  src={service.img}
                  alt={service.title}
                  className="rounded-3xl shadow-2xl w-full h-[380px] object-cover"
                />
              </div>

              {/* CONTENT */}
              <div>
                <h2 className="text-3xl font-bold text-yellow-400 mb-6">
                  {service.title}
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {service.desc}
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

export default TractorService;