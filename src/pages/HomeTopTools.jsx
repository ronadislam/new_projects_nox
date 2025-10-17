import React from "react";
import { FaArrowRight, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
const toolsData = [
  { id: 1, name: "Hailuoai", price: "৳1599/Month", img: "/images/hailuoai.png" },
  { id: 2, name: "Freepik", price: "৳350/Month", img: "/images/freepik.png" },
  { id: 3, name: "Placeit", price: "৳300/Month", img: "/images/placeit.png" },
  { id: 4, name: "Semrush", price: "৳300/Month", img: "/public/images/Semrush.png" },
  { id: 5, name: "Moz Pro", price: "৳300/Month", img: "/public/images/moz.png" },
  { id: 6, name: "Leonardo.ai", price: "৳400/Month", img: "/public/images/leonardo.png" },
];

export default function HomeTopTools() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center  text-gray-900 mb-12 flex items-center justify-center gap-3">
          <FaStar className="text-blue-600 animate-pulse" />
          Our Top Tools
        </h2>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {toolsData.map((tool) => (
            <div
              key={tool.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 p-6 flex flex-col items-center text-center"
            >
              {/* Tool Image */}
              <img
                src={tool.img}
                alt={tool.name}
                className="w-20 h-20 object-contain mb-4 transition-transform duration-300 hover:scale-110"
                loading="lazy"
              />
              {/* Tool Name */}
              <h3 className="text-lg font-semibold text-gray-800">
                {tool.name}
              </h3>
              {/* Price */}
              <p className="text-blue-600 font-bold text-base mb-4">
                {tool.price}
              </p>
              {/* Buy Button */}
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
                Buy Now <FaArrowRight />
              </button>
            </div>
          ))}
        </div>

        {/* See All Tools Button */}
        <div className="flex justify-center mt-10">
          <Link
            to="/single-tools" // ✅ Route to SingleTools Page
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg"
          >
            See All Tools <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
