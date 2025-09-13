import { RefreshCcw, Clock, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { MdAddReaction } from "react-icons/md";

export default function WhyChooseUs() {
  const features = [
    {
      icon: (
        <RefreshCcw
          className="w-10 h-10 text-blue-600"
          aria-label="Daily update SEO tools"
          role="img"
        />
      ),
      title: "Daily Update Access",
      desc: "Our SEO tools are updated daily. Whenever old accounts expire, we instantly replace them so you always get uninterrupted access.",
    },
    {
      icon: (
        <Clock
          className="w-10 h-10 text-green-600"
          aria-label="99% uptime SEO accounts"
          role="img"
        />
      ),
      title: "Highest Uptime",
      desc: "Most of our premium SEO accounts offer 99%+ uptime. Work with confidence knowing tools are available almost 24/7.",
    },
    {
      icon: (
        <DollarSign
          className="w-10 h-10 text-purple-600"
          aria-label="Affordable SEO group buy price"
          role="img"
        />
      ),
      title: "Lowest Price Ever",
      desc: "We provide the most affordable SEO group buy tools worldwide. Plans start at a very low monthly price, helping you save money.",
    },
  ];

  return (
    <section
      className="bg-gray-50 py-16"
      id="why-choose-us"
      aria-label="Why choose NoxTools group buy SEO tools"
    >
      <div className="container mx-auto max-w-6xl px-4 text-center">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          <MdAddReaction /> Why You Choose Us?
        </motion.h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          At <strong>NoxTools.com</strong>, we provide the best group buy SEO
          tools with unlimited functionality, affordable pricing, and reliable
          uptime. Save money while accessing professional SEO tools.
        </p>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex flex-col items-center">
                {item.icon}
                <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
