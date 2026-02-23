import React from "react";

function Seva() {
  return (
    <div className="w-full bg-gray-900 text-white py-20 px-4">

      <div className="max-w-5xl mx-auto text-center">

        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-8">
         एक बार सेवा का मौका अवसर दें
        </h1>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
          Shree Vishwakarma Tractor & Thresher Parts Store mein 
          hum sirf samaan nahi bechte, balki bharosa dete hain. 
          Hamara lakshya hai har kisan bhai tak asli aur durable 
          spare parts pahunchana — sahi daam par, sahi samay par.
        </p>

        <p className="text-lg text-gray-400 leading-relaxed mb-8">
          Saalon se hamara parivaar krishi upkaran aur tractor 
          parts ke kshetra mein seva deta aa raha hai. 
          Hamare yahan milega:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left mt-10">

          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              ✔ Genuine Spare Parts
            </h3>
            <p className="text-gray-400">
              Original aur high-quality parts jo lamba chaley.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              ✔ Best Price Guarantee
            </h3>
            <p className="text-gray-400">
              Sahi daam par behtar quality ka wada.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              ✔ Fast Availability
            </h3>
            <p className="text-gray-400">
              Tractor aur Thresher ke sabhi parts uplabdh.
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              ✔ Trusted by Farmers
            </h3>
            <p className="text-gray-400">
              Kisan bhaiyon ka bharosa hi hamari sabse badi taqat hai.
            </p>
          </div>

        </div>

        <div className="mt-16">
          <p className="text-xl md:text-2xl font-semibold text-yellow-400 mb-6">
            Aaiye, ek baar humein sewa ka mauka zaroor dein.
          </p>

          <a
            href="tel:9525773569"
            className="bg-yellow-400 text-black px-8 py-4 rounded-xl text-lg font-semibold hover:bg-yellow-500 transition"
          >
            Contact Now
          </a>
        </div>

      </div>

    </div>
  );
}

export default Seva;