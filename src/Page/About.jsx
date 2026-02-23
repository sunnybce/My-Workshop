import React from "react";
import aboutImg from "../assets/img16.jpeg";
import Seva from "../Component/Seva";
import Footer from "../Component/Footer";

function About() {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">

      {/* MAIN CONTENT */}
      <div className="flex-grow">

        {/* ================= ABOUT SECTION ================= */}
        <div className="py-20 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

            {/* Left Image */}
            <div>
              <img
                src={aboutImg}
                alt="Workshop"
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>

            {/* Right Content */}
            <div>

              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-yellow-400">
                25 Years of Trust & Experience
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Pichle 25 saalon se hum lagataar kisan bhaiyon ki seva kar rahe hain.
                Tractor, Thresher aur Genuine Spare Parts ke field me hamari
                pehchaan quality aur imaandari hai.
              </p>

              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Hamara focus sirf ek cheez par hai — Customer Satisfaction.
                Hum har product ko personally check karte hain taaki aapko
                mile sirf best quality.
              </p>

              {/* Highlight Cards */}
              <div className="grid grid-cols-2 gap-6">

                <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg hover:scale-105 transition">
                  <h3 className="text-3xl font-bold text-yellow-400">25+</h3>
                  <p className="text-sm text-gray-300">Years Experience</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg hover:scale-105 transition">
                  <h3 className="text-3xl font-bold text-yellow-400">5000+</h3>
                  <p className="text-sm text-gray-300">Happy Customers</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg hover:scale-105 transition">
                  <h3 className="text-3xl font-bold text-yellow-400">100%</h3>
                  <p className="text-sm text-gray-300">Genuine Parts</p>
                </div>

                <div className="bg-gray-800 p-6 rounded-2xl text-center shadow-lg hover:scale-105 transition">
                  <h3 className="text-3xl font-bold text-yellow-400">Best</h3>
                  <p className="text-sm text-gray-300">Market Price</p>
                </div>

              </div>

            </div>
          </div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}
        <div className="max-w-6xl mx-auto text-center py-16 px-6">

          <h3 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-10">
            Why Choose Us?
          </h3>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-gray-800 p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition">
              <h4 className="text-xl font-semibold mb-3 text-yellow-400">
                Trusted Service
              </h4>
              <p className="text-gray-400">
                25 saal ka experience aur hazaaron satisfied customers ka bharosa.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition">
              <h4 className="text-xl font-semibold mb-3 text-yellow-400">
                Genuine Quality
              </h4>
              <p className="text-gray-400">
                Har product original aur high durability ke saath.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-2xl shadow-xl hover:-translate-y-2 transition">
              <h4 className="text-xl font-semibold mb-3 text-yellow-400">
                Affordable Price
              </h4>
              <p className="text-gray-400">
                Market me best competitive price aur honest dealing.
              </p>
            </div>

          </div>
        </div>

        {/* ================= MISSION ================= */}
        <div className="max-w-5xl mx-auto text-center py-16 px-6">
          <h3 className="text-3xl md:text-4xl font-bold text-yellow-400 mb-6">
            Our Mission
          </h3>
          <p className="text-gray-400 text-lg leading-relaxed">
          हमारा मिशन है हर किसान और मशीन मालिक को सर्वोत्तम गुणवत्ता वाले स्पेयर पार्ट्स प्रदान करना जिससे उनका काम आसान हो और उत्पादकता बढ़े। हम भरोसा, गुणवत्ता और दीर्घकालिक रिश्ते में विश्वास रखते हैं।
          </p>
        </div>

        {/* ================= SEVA SECTION ================= */}
        <Seva />

      </div>

      {/* FOOTER ALWAYS BOTTOM */}
      <Footer />

    </div>
  );
}

export default About;