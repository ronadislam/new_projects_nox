import React, { useState, useEffect } from "react";
import { FaSpinner, FaCheckCircle, FaTimesCircle, FaTools, FaRocket } from "react-icons/fa";



const toolsData = [
  { id: 1, name: "Hailuoai", status: "Active", access: "Any OS", limit: "Unlimited", icon: <FaTools className="text-2xl text-blue-600" /> },
  { id: 2, name: "Freepik", status: "Active", access: "Any OS", limit: "Per Day 10 Download Limit", icon: <FaTools className="text-2xl text-green-500" /> },
  { id: 3, name: "Placeit", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-pink-500" /> },
  { id: 4, name: "steve.ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-purple-600" /> },
  { id: 5, name: "semrush", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-orange-500" /> },
  { id: 6, name: "Runwayml", status: "Active", access: "Any OS", limit: "Per Day 1000 Credit", icon: <FaTools className="text-2xl text-indigo-500" /> },
  { id: 7, name: "Ubersuggest", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-teal-500" /> },
  { id: 8, name: "Moz pro", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-red-500" /> },
  { id: 9, name: "Vyond", status: "Active", access: "Any OS", limit: "Monthly 30 Download Limit", icon: <FaTools className="text-2xl text-blue-400" /> },
  { id: 10, name: "Leonardo.ai", status: "Active", access: "Any OS", limit: "Unlimited only image", icon: <FaTools className="text-2xl text-cyan-500" /> },
  { id: 11, name: "Similarweb", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-lime-600" /> },
  { id: 12, name: "you.com", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-fuchsia-600" /> },
  { id: 13, name: "Envato", status: "Active", access: "Any OS", limit: "Per Day 10 Download Limit", icon: <FaTools className="text-2xl text-emerald-600" /> },
  { id: 14, name: "Recraft", status: "Active", access: "Any OS", limit: "Monthly Credit Limit 1000", icon: <FaTools className="text-2xl text-amber-600" /> },
  { id: 15, name: "Heygen", status: "Active", access: "Any OS", limit: "Video Making Unlimited", icon: <FaTools className="text-2xl text-violet-500" /> },
  { id: 16, name: "Video Express", status: "Active", access: "Any OS", limit: "Unlimited", icon: <FaTools className="text-2xl text-sky-500" /> },
  { id: 17, name: "Piclumen", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-rose-600" /> },
  { id: 18, name: "Paperpal", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-600" /> },
  { id: 19, name: "1min.ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-indigo-600" /> },
  { id: 20, name: "Smodin", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-yellow-600" /> },
  { id: 21, name: "Artistly", status: "Active", access: "Any OS", limit: "Unlimited", icon: <FaTools className="text-2xl text-pink-500" /> },
  { id: 22, name: "Spyfu", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-green-500" /> },
  { id: 23, name: "Woorank", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-orange-500" /> },
  { id: 24, name: "Talking Photo", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-500" /> },
  { id: 25, name: "ideogram", status: "Active", access: "Any OS", limit: "Unlimited only image", icon: <FaTools className="text-2xl text-cyan-600" /> },
  { id: 26, name: "Babbily", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-violet-500" /> },
  { id: 27, name: "Mangools", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-pink-500" /> },
  { id: 28, name: "Grok.ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-sky-500" /> },
  { id: 29, name: "Wordtune", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-green-600" /> },
  { id: 30, name: "Grammarly", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-400" /> },
  { id: 31, name: "Elevenlabs", status: "Active", access: "Any OS", limit: "Per Day 10000 Credit", icon: <FaTools className="text-2xl text-purple-600" /> },
  { id: 32, name: "Spin rewriter", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-orange-400" /> },
  { id: 33, name: "Chatgpt", status: "Active", access: "Any OS", limit: "This Limited Tools", icon: <FaTools className="text-2xl text-gray-600" /> },
  { id: 34, name: "Jinne.ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-500" /> },
  { id: 35, name: "Perplexity", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-green-500" /> },
  { id: 36, name: "Stalthwriter", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-pink-600" /> },
  { id: 37, name: "Katteb", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-indigo-600" /> },
  { id: 38, name: "Linguex", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-cyan-500" /> },
  { id: 39, name: "Hellium10", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-orange-500" /> },
  { id: 40, name: "iask pro", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-600" /> },
  { id: 41, name: "Digen.ai", status: "Active", access: "Any OS", limit: "Per Day 600 Credit", icon: <FaTools className="text-2xl text-green-600" /> },
  { id: 42, name: "Jogg ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-pink-500" /> },
  { id: 43, name: "Gamma", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-teal-600" /> },
  { id: 44, name: "Magiclight", status: "Active", access: "Any OS", limit: "Monthly 2000 Credit", icon: <FaTools className="text-2xl text-yellow-600" /> },
  { id: 45, name: "Vmake.ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-500" /> },
  { id: 46, name: "Sora", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-indigo-500" /> },
  { id: 47, name: "Bolt", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-gray-700" /> },
  { id: 48, name: "Speechelo", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-red-500" /> },
  { id: 49, name: "Canva", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-400" /> },
  { id: 50, name: "Storyblocks", status: "Active", access: "Any OS", limit: "Monthly 50 Download Limit", icon: <FaTools className="text-2xl text-purple-500" /> },
  { id: 51, name: "Motion Arry", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-cyan-500" /> },
  { id: 52, name: "invideo.io", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-pink-500" /> },
  { id: 53, name: "IconScout", status: "Active", access: "Any OS", limit: "Per Day 50 Download Limit", icon: <FaTools className="text-2xl text-green-600" /> },
  { id: 54, name: "Flaticon", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-yellow-600" /> },
  { id: 55, name: "Epidmicsound", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-600" /> },
  { id: 56, name: "Icons8", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-gray-500" /> },
  { id: 57, name: "Sellthetrend", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-orange-500" /> },
  { id: 58, name: "Backlinks", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-red-500" /> },
  { id: 59, name: "AI VIDEO BUILDER", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-indigo-500" /> },
  { id: 60, name: "Seositecheckup", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-teal-500" /> },
  { id: 61, name: "Seoptimer", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-green-600" /> },
  { id: 62, name: "Uizard.ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-600" /> },
  { id: 63, name: "imgkits", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-pink-600" /> },
  { id: 64, name: "Jasper.ai", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-indigo-500" /> },
  { id: 65, name: "Closercopy", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-orange-500" /> },
  { id: 66, name: "frase", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-green-500" /> },
  { id: 67, name: "Quillbot", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-blue-500" /> },
  { id: 68, name: "Pixlr", status: "Active", access: "Any OS", limit: "Fair Usage Limit applies", icon: <FaTools className="text-2xl text-purple-500" /> },
];


export default function ToolsList() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <FaSpinner className="animate-spin text-4xl text-blue-600" />
      </div>
    );
  }

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4">
<h2 className="text-4xl md:text-5xl font-extrabold text-center  text-gray-900 mb-12 tracking-tight flex items-center justify-center gap-3">
  <FaRocket className="text-blue-500 " />
  Our Available SEO Tools
</h2>


        <div className="overflow-x-auto shadow-lg rounded-xl">
          <table className="w-full border-collapse bg-white">
            <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm md:text-base">
              <tr>
                <th className="px-5 py-4 text-left">#</th>
                <th className="px-5 py-4 text-left">Tools Name</th>
                <th className="px-5 py-4 text-left">Status</th>
                <th className="px-5 py-4 text-left">Access System</th>
                <th className="px-5 py-4 text-left">Limits</th>
              </tr>
            </thead>
            <tbody className="text-sm md:text-base">
              {toolsData.map((tool) => (
                <tr
                  key={tool.id}
                  className="border-b hover:bg-gray-50 transition-colors duration-300"
                >
                  <td className="px-5 py-4 font-medium">{tool.id}</td>
                  <td className="px-5 py-4 flex items-center gap-3 font-semibold text-gray-800">
                    {tool.icon} {tool.name}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                        tool.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {tool.status === "Active" ? <FaCheckCircle /> : <FaTimesCircle />}
                      {tool.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">{tool.access}</td>
                  <td className="px-5 py-4 text-gray-600">{tool.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-gray-500 mt-6 text-sm">
          ✅ Updated daily with the most popular SEO tools for professionals.
        </p>
      </div>
    </section>
  );
}
