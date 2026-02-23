import React from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import founderImg from "../assets/profile.jpeg";

function MeetFounder() {
  return (
    <>


      <div className="bg-gradient-to-b from-gray-950 to-gray-900 text-white min-h-screen">

        <div className="text-center py-20 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-4">
            Meet The Founder
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Hamare workshop ke founder aur manufacturing expert.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 pb-20 grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="flex justify-center">
            <img
              src={founderImg}
              alt="Founder"
              className="rounded-3xl shadow-2xl w-120 h-[520px] object-cover border-4 border-yellow-500"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold text-yellow-400 mb-4">
              Mr.Sunny Sharma
            </h2>

            <p className="text-gray-300 mb-4 leading-relaxed">
              20+ saal ka experience heavy fabrication aur agricultural
              machinery manufacturing me. Quality aur strength hamari
              pehchaan hai.
            </p>

            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-6">
              <h3 className="text-xl font-bold text-yellow-400 mb-2">
                Experience Highlights
              </h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                {/* <li>✔ 20+ Years Experience</li> */}
                <li>✔ 5000+ Happy Customers</li>
                <li>✔ Heavy Fabrication Specialist</li>
                <li>✔ Quality Focused Manufacturing</li>
              </ul>
            </div>

            <div className="bg-yellow-500 text-black p-6 rounded-2xl shadow-xl">
              <h3 className="text-xl font-bold mb-2">
                Direct Contact
              </h3>
              <p className="font-semibold text-lg">
                📞 +91 9525773569
              </p>
            </div>

          </div>
        </div>

      </div>

      <Footer />
    </>
  );
}

export default MeetFounder;