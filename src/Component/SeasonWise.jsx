import React from "react";
import gehuImg from "../assets/img13.jpeg";
import dhanImg from "../assets/img21.jpeg";
import makkaImg from "../assets/img39.jpeg";

function SeasonWise() {

  const seasons = [
    {
      name: "गेहू थ्रेशर",
      img: gehuImg,
      product: "Gehu Thresher"
    },
    {
      name: "धान थ्रेशर",
      img: dhanImg,
      product: "Dhan Thresher"
    },
    {
      name: "मक्का थ्रेशर",
      img: makkaImg,
      product: "Makka Thresher"
    }
  ];

  return (
    <div className="w-full bg-gray-900 text-white py-14 px-4">

      <h2 className="text-center text-3xl font-bold mb-10">
        Season Wise Products
      </h2>

      <div className="max-w-6xl mx-auto grid 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-3 
                      gap-10">

        {seasons.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl shadow-lg 
                       overflow-hidden 
                       hover:shadow-2xl 
                       transition duration-300"
          >

            {/* Balanced Image Size */}
            <div className="h-64 w-full">
              <img
                src={item.img}
                alt={item.product}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold mb-1">
                {item.name}
              </h3>
              <p className="text-gray-400">
                {item.product}
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default SeasonWise;