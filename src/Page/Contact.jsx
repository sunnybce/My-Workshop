import React from "react";
import Footer from "../Component/Footer";

function Contact() {
  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col">

      <div className="flex-grow">

        {/* Header */}
        <div className="text-center py-16 px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 mb-4">
            Contact Us
          </h1>
          <p className="text-gray-400 text-lg">
            Humse sampark karein — hum aapki madad ke liye hamesha taiyaar hain.
          </p>
        </div>

        {/* Main Section */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 px-6 pb-20">

          {/* LEFT SIDE - CONTACT INFO */}
          <div className="space-y-8">

            <div className="bg-gray-800 p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                Store Information
              </h3>

              <p className="mb-3">
                📍 <span className="text-gray-300">Phenhara, Bihar</span>
              </p>

              <p className="mb-3">
                📞 <span className="text-gray-300">+91 9525773569</span>
              </p>

              <p className="mb-3">
                🕒 <span className="text-gray-300">6:00 AM – 7:00 PM (Daily Open)</span>
              </p>

              <p className="text-gray-400 mt-4">
                Tractor, Thresher aur Genuine Spare Parts ke liye
                ek baar humein sewa ka mauka zaroor dein.
              </p>
            </div>

            {/* MAP */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=Phenahra,Bihar&output=embed"
                width="100%"
                height="300"
                allowFullScreen=""
                loading="lazy"
                className="border-0"
              ></iframe>
            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl">

            <h3 className="text-2xl font-bold text-yellow-400 mb-6">
              Send Us a Message
            </h3>

            <form className="space-y-6">

              <div>
                <label className="block mb-2 text-gray-300">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-300">Phone Number</label>
                <input
                  type="text"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              <div>
                <label className="block mb-2 text-gray-300">Message</label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Contact;