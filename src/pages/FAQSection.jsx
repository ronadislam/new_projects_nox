import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";

export default function FAQSection() {
  const faqs = [
    {
      q: "Do You Offer Refund?",
      a: "We only refund if our tools do not work for more than 24 hours. Please check with Live Chat Support before purchase.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept credit/debit cards, PayPal, and bank transfers. You can choose your preferred method at checkout.",
    },
    {
      q: "Can I use accounts in Office & Home?",
      a: "You cannot use one account on different ISPs or locations. Each location requires a separate account.",
    },
    {
      q: "Do you offer international shipping?",
      a: "Yes, we ship internationally to selected countries. Customs fees or taxes may apply upon delivery.",
    },
    {
      q: "How Would I Get Access?",
      a: "We offer a video tutorial with step-by-step instructions. Additionally, our live chat support is available 24/7 to assist you anytime.",
    },
    {
      q: "Are there any limitations in the accounts?",
      a: "Yes, there are some limitations to the tools. To protect our users’ privacy, we must conceal certain information they provide.",
    },
    {
      q: "Is my personal information secure?",
      a: "Yes, we take the security of your personal information seriously. We use industry-standard encryption and security measures to protect your data. Your information will only be used for order processing and will not be shared with any third parties.",
    },
    {
      q: "How can I contact your customer service?",
      a: "Our customer service team is available to assist you via email, phone, or live chat. You can find our contact information on our websites Contact Us page. We strive to respond to all inquiries within 24 hours.",
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-indigo-50 via-white to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.h2
          className="text-3xl md:text-5xl font-extrabold text-center text-gray-900 mb-6 flex items-center justify-center gap-2"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <FaQuestionCircle className="text-indigo-600" /> Frequently Asked
          Questions
        </motion.h2>
        <motion.p
          className="text-center text-gray-600 mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          If you’re still considering{" "}
          <span className="font-semibold text-indigo-600">NoxTools</span>, check
          out the common queries about our service and support. Need more info?
          Contact us via live chat or email.
        </motion.p>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-6 py-4 text-left"
              >
                <span className="text-lg font-medium text-gray-900">
                  {faq.q}
                </span>
                {openIndex === index ? (
                  <FaChevronUp className="text-indigo-600" />
                ) : (
                  <FaChevronDown className="text-gray-500" />
                )}
              </button>

              {/* Smooth Expand/Collapse */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
