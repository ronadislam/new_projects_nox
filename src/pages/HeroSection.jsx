import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaRocket } from "react-icons/fa";

export default function HeroSection() {
  return (
    <header className="bg-gradient-to-br from-slate-900 via-indigo-900 to-gray-900 text-white">
      {/* Decorative Overlay */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-700/30 via-transparent to-purple-700/20"></div>

      <div className="container mx-auto max-w-7xl px-4 py-24 flex flex-col items-center text-center">
        {/* Animated Title */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Unlock <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">100+ Premium Tools</span>{" "}
          in One Platform
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl"
        >
          NoxsTools gives you access to the most powerful{" "}
          <strong className="text-white">SEO, AI & Design tools</strong> — all in one
          place, at an affordable price. Perfect for freelancers, marketers, and
          agencies who want to <span className="text-indigo-400">work smarter</span>.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <Link
            to="/signup"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-xl hover:scale-105 transform transition duration-300"
          >
            <FaRocket className="text-white" />
            Get Started
          </Link>
          <Link
            to="/about"
            className="flex items-center justify-center gap-2 px-8 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-gray-200 transition duration-300"
          >
            Learn More
            <FaArrowRight className="text-gray-700" />
          </Link>
        </motion.div>
      </div>
    </header>
  );
}
