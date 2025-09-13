import { useEffect, useState } from "react";
import Loader from "../components/Loader";

export default function About() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fake delay for loader (1.2s)
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12 text-gray-800">
      {/* Page Title */}
      <h1 className="text-4xl font-extrabold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        About Us & Policies
      </h1>

      {/* Privacy Policy */}
      <section className="mb-10 bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-bold mb-4 text-blue-600">Privacy Policy</h2>
        <p className="mb-4 leading-relaxed">
          At <strong>seobdtools</strong>, we value your privacy and are committed
          to safeguarding your personal data.
        </p>
        <p className="leading-relaxed">
          We may collect information such as your name, email, payment details,
          and non-personal data (IP, browser type, usage behavior) to improve
          our services.
        </p>
      </section>

      {/* Refund Policy */}
      <section className="mb-10 bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-bold mb-4 text-green-600">Refund Policy</h2>
        <p className="mb-4">
          Your satisfaction matters. Refunds are available in these cases:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Service failure as described</li>
          <li>Unresolved technical issues</li>
          <li>Cancellation within allowed period</li>
        </ul>
        <h3 className="text-lg font-semibold mt-4">How to Request a Refund</h3>
        <ol className="list-decimal pl-6 space-y-2 mt-2">
          <li>Email support@seobdtools.com</li>
          <li>Provide issue details for evaluation</li>
          <li>Refund processed if eligible</li>
        </ol>
      </section>

      {/* Terms of Service */}
      <section className="mb-10 bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-bold mb-4 text-purple-600">Terms of Service</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>No account sharing or reselling</li>
          <li>Designed for small entrepreneurs</li>
          <li>Verification may apply</li>
          <li>Shared accounts may face downtime</li>
          <li>Auto-renewal unless canceled</li>
        </ul>
      </section>

      {/* Contact */}
      <section className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <h2 className="text-2xl font-bold mb-4 text-red-600">Contact Us</h2>
        <p>
          Questions? Email us at{" "}
          <a
            href="mailto:support@seobdtools.com"
            className="text-blue-600 underline"
          >
            support@seobdtools.com
          </a>
        </p>
      </section>
    </div>
  );
}
