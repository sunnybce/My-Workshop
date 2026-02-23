import React from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 w-full">
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
        
        {/* Business Info */}
        <div>
          <h2 className="text-2xl font-bold text-green-500 mb-4">
            🚜 Shree Vishwakarma Engineering Works Phenhara
          </h2>
          <p className="text-sm leading-6">
            We deal in high-quality tractors, threshers and farming equipment.
            Trusted by farmers across the region for performance and durability.
          </p>
        </div>

        {/* Products */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Our Products</h3>
          <ul className="space-y-2 text-sm">
    <li>
  <Link 
    to="/tractor" 
    className="hover:text-green-400 text-xl cursor-pointer"
  >
    Tractors
  </Link>
  <li>
  <Link 
    to="/threshers-part" 
    className="hover:text-green-400 text-xl cursor-pointer"
  >
    Threshers
  </Link>
  <li>
  <Link 
    to="/planner-part" 
    className="hover:text-green-400 text-xl cursor-pointer"
  >
    Planner
  </Link>
</li>
<li>
  <Link 
    to="/makkathresher-part" 
    className="hover:text-green-400 text-xl cursor-pointer"
  >
    Makka Threshers
  </Link>
</li>
</li>
</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-green-500" /> +91 9525773569
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-green-500" /> mr.sunnysharma3569@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-green-500" /> Bihar, India
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Connect With Us</h3>
          <div className="flex gap-4 mt-4">
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-green-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-green-500 transition">
              <FaInstagram />
            </a>
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-green-500 transition">
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} SVEWP Products | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;