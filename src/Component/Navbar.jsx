import React, { useState, useRef, useEffect } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setProductOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-black text-white w-full relative z-50 shadow-lg">

      <div className="flex items-center justify-between h-20 px-6">

        {/* Logo */}
        <h2 className="text-2xl font-bold text-yellow-400">
        <Link to='/home'>🚜 My Workshop</Link>  
        </h2>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-lg">

          <Link to="/home" className="hover:text-yellow-400">
            Home
          </Link>

          <Link to="/about" className="hover:text-yellow-400">
            About
          </Link>

          {/* Product Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setProductOpen(!productOpen)}
              className="flex items-center hover:text-yellow-400 cursor-pointer"
            >
              Our Product
              <FaChevronDown className="ml-2 text-sm" />
            </button>

            {productOpen && (
              <div className="absolute top-12 left-0 bg-gray-900 rounded-lg shadow-xl w-56 py-3">
                <Link
                  to="/tractor-service"
                  onClick={() => setProductOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                  Tractor Service
                </Link>

                <Link
                  to="/thresher-service"
                  onClick={() => setProductOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                  Thresher Service
                </Link>

                <Link
                  to="/trolley-set"
                  onClick={() => setProductOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                  Trolley Set
                </Link>

                <Link
                  to="/makka-threshers"
                  onClick={() => setProductOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                 Makka Threshers
                </Link>
                 <Link
                  to="/planner"
                  onClick={() => setProductOpen(false)}
                  className="block px-4 py-2 hover:bg-gray-700"
                >
                 Planner
                </Link>
              </div>
            )}
          </div>

          <Link to="/meet-expert" className="hover:text-yellow-400">
            Meet The Founder
          </Link>

        </div>

        {/* Right Side Button */}
        <div className="hidden md:block">
          <Link to="/contact">
            <button className="bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition duration-300 shadow-md cursor-pointer ">
              Book Service
            </button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col items-center bg-black space-y-4 pb-6 text-lg">

          <Link to="/home" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link to="/meet-expert" onClick={() => setMenuOpen(false)}>
            Meet The Founder
          </Link>

          <Link to="/contact">
            <button className="bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold">
              Book Service
            </button>
          </Link>

        </div>
      )}

    </div>
  );
}

export default Navbar;