import React from "react";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";
import {assets} from "../assets/assets.js"

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={assets.background} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Navbar */}
        <Navbar />

        {/* Hero Section */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center max-w-5xl">
            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              LEVEL UP YOUR STYLE
              <br />
              <span className="text-yellow-400">
                WITH OUR EXCLUSIVE COLLECTION
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto">
              Discover the latest fashion trends with premium quality clothing,
              exclusive offers, and timeless styles for every occasion.
            </p>

            <button
              onClick={() => navigate("/collection")}
              className="mt-10 px-8 py-4 bg-white text-black text-lg font-semibold rounded-full shadow-lg hover:bg-yellow-400 hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              Shop Now →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;