import React from "react";
// import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import tractorImg from "../assets/tractor.jpg";

function Tractor() {
  return (
    <>
      {/* <Navbar /> */}

      <div className="bg-gradient-to-b from-gray-950 to-gray-900 text-white min-h-screen">

        {/* Header Section */}
        <div className="text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-6">
            Professional Tractor Service
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Reliable, powerful aur long-lasting tractor performance ke liye
            expert servicing zaroori hai. Hamari workshop provide karti hai
            complete tractor inspection aur repair solution.
          </p>
        </div>

        {/* Middle Image Section */}
        <div className="flex justify-center px-6 pb-16">
          <img
            src={tractorImg}
            alt="Tractor Service"
            className="rounded-3xl shadow-2xl w-full max-w-3xl h-[420px] object-cover border-4 border-yellow-500 hover:scale-105 transition duration-300"
          />
        </div>

        {/* Explanation Section */}
        <div className="max-w-5xl mx-auto px-6 pb-20 text-center">
          <h2 className="text-3xl font-bold text-yellow-400 mb-6">
            Why Choose Our Tractor Service?
          </h2>

          <p className="text-gray-300 leading-relaxed mb-6">
            Hamari tractor service me complete engine check-up, oil change,
            clutch adjustment, brake inspection aur hydraulic system testing
            shamil hai. Har tractor ko experienced mechanics personally
            inspect karte hain taaki aapko mile best performance aur long life.
          </p>

          <p className="text-gray-300 leading-relaxed">
            Modern tools aur genuine spare parts ka use karke hum ensure
            karte hain ki aapka tractor har season me powerful aur
            reliable rahe.
          </p>
        </div>

        {/* Trust Caption Section */}
        <div className="max-w-4xl mx-auto px-6 pb-20">
          <div className="bg-gray-800 p-8 rounded-3xl shadow-xl text-center">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">
              Trusted by Farmers
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              ✔ 15+ Years Experience  
              <br />
              ✔ 5000+ Happy Customers  
              <br />
              ✔ Genuine Parts & Honest Pricing  
              <br />
              ✔ Fast & Reliable Service  
            </p>
          </div>
        </div>

        {/* Final Caption */}
        <div className="text-center pb-20 px-6">
          <h2 className="text-2xl font-semibold text-yellow-400 mb-4">
            Ek Baar Seva Ka Mauka Zaroor Dein
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Strong service commitment aur customer satisfaction hamari
            pehchaan hai. Aaj hi apne tractor ko best care dijiye.
          </p>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default Tractor;