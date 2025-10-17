import React from "react";

const Policy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-2">Privacy Policy</h1>
        <p className="text-lg text-gray-700">
          Protecting your privacy is our top priority at <strong>NoxsTools</strong>
        </p>
      </div>

      {/* Policy Sections */}
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Consent */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-indigo-600">
          <h2 className="text-2xl font-bold text-indigo-600 mb-3">Consent</h2>
          <p>
            By using our website, you consent to this Privacy Policy and agree to its terms.
          </p>
        </section>

        {/* Information We Collect */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500">
          <h2 className="text-2xl font-bold text-green-500 mb-3">Information We Collect</h2>
          <p className="mb-2">
            The information we ask you to provide and the reasons for requesting it will be made clear at the time of collection.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Contacting us:</strong> Name, email, phone, message contents/attachments.</li>
            <li><strong>Account registration:</strong> Name, company, address, email, phone.</li>
          </ul>
        </section>

        {/* How We Use Your Information */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-yellow-500">
          <h2 className="text-2xl font-bold text-yellow-500 mb-3">How We Use Your Information</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Provide, operate, and maintain our website</li>
            <li>Improve, personalize, and expand our website</li>
            <li>Understand and analyze how you use our website</li>
            <li>Develop new products, services, features, and functionality</li>
            <li>Communicate with you, including updates and marketing</li>
            <li>Send emails</li>
            <li>Detect and prevent fraud</li>
          </ul>
        </section>

        {/* Log Files */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-purple-500">
          <h2 className="text-2xl font-bold text-purple-500 mb-3">Log Files</h2>
          <p>
            NoxsTools uses log files, which may include IP addresses, browser type, ISP, date/time,
            referring/exit pages, and clicks. This data helps analyze trends, manage the site,
            track user movements, and gather demographic info. It is not linked to personal info.
          </p>
        </section>

        {/* Cookies */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-pink-500">
          <h2 className="text-2xl font-bold text-pink-500 mb-3">Cookies and Web Beacons</h2>
          <p>
            We use cookies to store information like visitor preferences and pages visited.
            This optimizes your experience by customizing content. You can disable cookies in your browser.
          </p>
        </section>

        {/* Advertising Partners */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-indigo-400">
          <h2 className="text-2xl font-bold text-indigo-400 mb-3">Advertising Partners</h2>
          <p>
            Third-party ads may use cookies, JavaScript, or web beacons. NoxsTools does not control these
            cookies. Please check their privacy policies for details and opt-out instructions.
          </p>
        </section>

        {/* CCPA */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-red-500">
          <h2 className="text-2xl font-bold text-red-500 mb-3">CCPA Privacy Rights</h2>
          <p>
            California residents can request disclosure, deletion, or opt-out of the sale of their personal data.
            We respond within one month. Contact us to exercise your rights.
          </p>
        </section>

        {/* GDPR */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-teal-500">
          <h2 className="text-2xl font-bold text-teal-500 mb-3">GDPR Data Protection Rights</h2>
          <p>
            EU users have the right to access, correct, erase, restrict, object to processing, and data portability.
            Requests will be responded to within one month. Contact us to exercise your rights.
          </p>
        </section>

        {/* Children */}
        <section className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-gray-500">
          <h2 className="text-2xl font-bold text-gray-700 mb-3">Children’s Information</h2>
          <p>
            NoxsTools does not knowingly collect personal information from children under 13.
            If you believe your child has provided information, contact us to remove it.
          </p>
        </section>

        {/* Back to Home Button */}
        <div className="text-center mt-10">
          <a
            href="/"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-indigo-700 transition"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default Policy;
