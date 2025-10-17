import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { packages } from "../components/packagesData"; 
import { FaGem } from "react-icons/fa";

export default function PricingSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-slate-900 via-indigo-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-6">
       

{/* Title */}
<motion.div
  className="flex flex-col items-center justify-center mb-12"
  initial={{ opacity: 0, y: -30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  <div className="flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-blue-500 text-white px-6 py-3 rounded-full shadow-lg">
    <FaGem className="text-2xl animate-pulse" />
    <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
      Our Premium Pricing Packages
    </h2>
  </div>

  <p className="mt-4 text-gray-200 text-center max-w-2xl">
    Choose the perfect plan that fits your needs. Scalable, affordable and
    designed for <span className="font-semibold">creators & professionals</span>.
  </p>
</motion.div>


        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col hover:shadow-2xl transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {/* Header */}
              <div className="p-6 border-b bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-2xl">
                <h3 className="text-xl font-bold text-gray-900">{pkg.name}</h3>
                <p className="text-3xl font-extrabold text-indigo-600 mt-2">
                  {pkg.price}
                </p>
              </div>

              {/* Features */}
              <div className="p-6 flex-1 overflow-y-auto max-h-64 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                <ul className="space-y-2 text-gray-700 text-sm md:text-base leading-relaxed">
                  {pkg.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <div className="p-6 border-t">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                  Buy Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
