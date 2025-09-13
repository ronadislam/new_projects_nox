// PricingPlans.jsx
import React from "react";
import { motion } from "framer-motion";

const packages = [
  {
    name: "Lite Package",
    price: "৳450/M",
    features: [
      "Semrush",
      "Moz_pro",
      "Ubersuggest",
      "Woorank",
      "Canva_pro",
      "Skillshare",
      "Localio.ai",
    ],
    cta: "Buy Now",
    highlight: false,
  },
  {
    name: "Mega Package",
    price: "৳650/M",
    features: [
      "Semrush",
      "Seochecklist",
      "Seobility",
      "Ubersuggest",
      "Moz pro",
      "Woorank",
      "Searchatlas",
      "Localio.ai",
      "Buzzsumo",
      "Helloscribe.Ai",
      "Linguix",
      "Wordhero",
      "Flaticon",
      "Canva pro",
      "Pikbest",
    ],
    cta: "Buy Now",
    highlight: true,
  },
  {
    name: "All In One",
    price: "৳1020/M",
    features: [
      "ALL PACKAGE INCLUDED",
      "Ahrefs",
      "Mega Package",
      "Writer Package",
      "Video Package",
      "SEO Package",
      "Writerhuman.ai",
      "Hix.Ai",
      "Originality.ai",
      "OneAI",
      "Helium10",
      "Seobility",
    ],
    cta: "Buy Now",
    highlight: false,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const PricingPlans = () => {
  return (
    <section
      id="pricing"
      className="py-20 px-4 md:px-12 bg-gradient-to-b from-gray-50 to-gray-100 relative"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-900 relative inline-block"
        >
          Find the Perfect Fit for Your Budget
          <span className="absolute -bottom-2 left-1/2 w-24 h-1 bg-indigo-500 rounded-full transform -translate-x-1/2"></span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-gray-700 max-w-3xl mx-auto mt-6 text-lg md:text-xl"
        >
          Discover the best group-buy SEO & AI tools in Bangladesh. Get 100+ tools at an
          affordable price! Perfect for freelancers, marketers & agencies with{" "}
          <strong className="text-indigo-600">One-Click Access</strong>.
        </motion.p>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-10 md:grid-cols-3">
        {packages.map((pkg, index) => (
          <motion.div
            key={pkg.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            className={`relative rounded-2xl p-8 shadow-lg transition-transform duration-500 transform hover:-translate-y-3 backdrop-blur-lg border ${
              pkg.highlight
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-400 shadow-2xl"
                : "bg-white border-gray-200 hover:shadow-2xl"
            }`}
          >
            {/* Ribbon for Highlight */}
            {pkg.highlight && (
              <div className="absolute -top-4 right-4 bg-yellow-400 text-indigo-900 text-sm font-bold px-3 py-1 rounded-full shadow-md animate-bounce">
                Popular
              </div>
            )}

            <h3 className="text-2xl font-bold mb-3">{pkg.name}</h3>
            <p className="text-4xl font-extrabold mb-6">{pkg.price}</p>

            <ul className="mb-6 space-y-3 text-left">
              {pkg.features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-center text-base md:text-lg"
                >
                  <span
                    className={`mr-3 ${
                      pkg.highlight ? "text-yellow-300" : "text-green-600"
                    } font-bold`}
                  >
                    ✔
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              className={`w-full py-3 px-6 rounded-lg font-semibold shadow-md transition ${
                pkg.highlight
                  ? "bg-yellow-400 text-indigo-900 hover:bg-yellow-300"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {pkg.cta}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingPlans;
