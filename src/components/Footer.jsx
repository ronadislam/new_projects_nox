import React from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-indigo-900 to-gray-900 text-slate-200 py-12 mt-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand & Contact */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">NoxsTools</h2>
          <p className="text-sm mb-4">
            Affordable group-buy SEO & marketing tools. Simple one-click access,
            trusted by freelancers & agencies.
          </p>
          <div className="flex items-center gap-3 mb-2">
            <Phone className="w-5 h-5 text-indigo-400" />
            <a href="tel:+880123456789" className="hover:text-indigo-300">
              +880 1234 567 89
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-indigo-400" />
            <a
              href="mailto:support@noxstools.com"
              className="hover:text-indigo-300"
            >
              support@noxstools.com
            </a>
          </div>
        </motion.div>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-indigo-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-indigo-400 transition">
                Pricing
              </Link>
            </li>
            <li>
              <Link
                to="/testimonials"
                className="hover:text-indigo-400 transition"
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-indigo-400 transition">
                Contact
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Social Media */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  <h3 className="text-xl font-semibold text-white mb-4">Follow Us on Facebook</h3>
  <div className="flex gap-4">
    <a
      href="https://web.facebook.com/profile.php?id=61557568614082"
      target="_blank"
      rel="noreferrer"
      className="hover:text-indigo-400 transition flex items-center gap-2"
    >
      <Facebook size={22} />
      <span>Noxstools.com</span>
    </a>
    <a
      href="https://web.facebook.com/digitalzonetools"
      target="_blank"
      rel="noreferrer"
      className="hover:text-indigo-400 transition flex items-center gap-2"
    >
      <Facebook size={22} />
      <span>Digital Zone</span>
    </a>
  </div>
</motion.div>

      </div>

      {/* Bottom Bar */}
      <motion.div
        className="border-t border-slate-700 mt-10 pt-6 text-center text-sm text-slate-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        © {new Date().getFullYear()} NoxsTools — All Rights Reserved.
      </motion.div>
    </footer>
  );
};

export default Footer;
