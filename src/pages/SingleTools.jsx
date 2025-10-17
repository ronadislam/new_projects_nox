import React, { useState, useEffect } from "react";
import { FaSpinner, FaArrowRight, FaShoppingCart } from "react-icons/fa";

export const toolsData = [
  { id: 1, name: "Hailuoai", price: "৳1590/Month", img: "/images/hailuoai.png" },
  { id: 2, name: "Freepik", price: "৳400/Month", img: "/images/freepik.png" },
  { id: 3, name: "Placeit", price: "৳400/Month", img: "/images/placeit.png" },
  { id: 4, name: "steve.ai", price: "৳400/Month", img: "/images/steveai.png" },
  { id: 5, name: "semrush", price: "৳400/Month", img: "/images/semrush.png" },
  { id: 6, name: "Runwayml", price: "৳400/Month", img: "/images/runwayml.png" },
  { id: 7, name: "Ubersuggest", price: "৳400/Month", img: "/images/ubersuggest.png" },
  { id: 8, name: "Moz Pro", price: "৳400/Month", img: "/images/mozpro.png" },
  { id: 9, name: "Vyond", price: "৳400/Month", img: "/images/vyond.png" },
  { id: 10, name: "Leonardo.ai", price: "৳400/Month", img: "/images/leonardo.png" },
  { id: 11, name: "Similarweb", price: "৳400/Month", img: "/images/similarweb.png" },
  { id: 12, name: "you.com", price: "৳400/Month", img: "/images/you.png" },
  { id: 13, name: "Envato", price: "৳400/Month", img: "/images/envato.png" },
  { id: 14, name: "Recraft", price: "৳400/Month", img: "/images/recraft.png" },
  { id: 15, name: "Heygen", price: "৳400/Month", img: "/images/heygen.png" },
  { id: 16, name: "Video Express", price: "৳400/Month", img: "/images/videoexpress.png" },
  { id: 17, name: "Piclumen", price: "৳400/Month", img: "/images/piclumen.png" },
  { id: 18, name: "Paperpal", price: "৳400/Month", img: "/images/paperpal.png" },
  { id: 19, name: "1min.ai", price: "৳400/Month", img: "/images/1minai.png" },
  { id: 20, name: "Smodin", price: "৳400/Month", img: "/images/smodin.png" },
  { id: 21, name: "Artistly", price: "৳400/Month", img: "/images/artistly.png" },
  { id: 22, name: "Spyfu", price: "৳400/Month", img: "/images/spyfu.png" },
  { id: 23, name: "Woorank", price: "৳400/Month", img: "/images/woorank.png" },
  { id: 24, name: "Talking Photo", price: "৳400/Month", img: "/images/talkingphoto.png" },
  { id: 25, name: "ideogram", price: "৳400/Month", img: "/images/ideogram.png" },
  { id: 26, name: "Babbily", price: "৳400/Month", img: "/images/babbily.png" },
  { id: 27, name: "Mangools", price: "৳400/Month", img: "/images/mangools.png" },
  { id: 28, name: "Grok.ai", price: "৳400/Month", img: "/images/grokai.png" },
  { id: 29, name: "Wordtune", price: "৳400/Month", img: "/images/wordtune.png" },
  { id: 30, name: "Grammarly", price: "৳400/Month", img: "/images/grammarly.png" },
  { id: 31, name: "Elevenlabs", price: "৳400/Month", img: "/images/elevenlabs.png" },
  { id: 32, name: "Spin Rewriter", price: "৳400/Month", img: "/images/spinrewriter.png" },
  { id: 33, name: "ChatGPT", price: "৳400/Month", img: "/images/chatgpt.png" },
  { id: 34, name: "Jinne.ai", price: "৳400/Month", img: "/images/jinneai.png" },
  { id: 35, name: "Perplexity", price: "৳400/Month", img: "/images/perplexity.png" },
  { id: 36, name: "Stalthwriter", price: "৳400/Month", img: "/images/stalthwriter.png" },
  { id: 37, name: "Katteb", price: "৳400/Month", img: "/images/katteb.png" },
  { id: 38, name: "Linguex", price: "৳400/Month", img: "/images/linguex.png" },
  { id: 39, name: "Hellium10", price: "৳400/Month", img: "/images/hellium10.png" },
  { id: 40, name: "iask Pro", price: "৳400/Month", img: "/images/iaskpro.png" },
  { id: 41, name: "Digen.ai", price: "৳400/Month", img: "/images/digenai.png" },
  { id: 42, name: "Jogg ai", price: "৳400/Month", img: "/images/joggai.png" },
  { id: 43, name: "Gamma", price: "৳400/Month", img: "/images/gamma.png" },
  { id: 44, name: "Magiclight", price: "৳400/Month", img: "/images/magiclight.png" },
  { id: 45, name: "Vmake.ai", price: "৳400/Month", img: "/images/vmakeai.png" },
  { id: 46, name: "Sora", price: "৳400/Month", img: "/images/sora.png" },
  { id: 47, name: "Bolt", price: "৳400/Month", img: "/images/bolt.png" },
  { id: 48, name: "Speechelo", price: "৳400/Month", img: "/images/speechelo.png" },
  { id: 49, name: "Canva", price: "৳400/Month", img: "/images/canva.png" },
  { id: 50, name: "Storyblocks", price: "৳400/Month", img: "/images/storyblocks.png" },
  { id: 51, name: "Motion Arry", price: "৳400/Month", img: "/images/motionarry.png" },
  { id: 52, name: "invideo.io", price: "৳400/Month", img: "/images/invideo.png" },
  { id: 53, name: "IconScout", price: "৳400/Month", img: "/images/iconscout.png" },
  { id: 54, name: "Flaticon", price: "৳400/Month", img: "/images/flaticon.png" },
  { id: 55, name: "Epidmicsound", price: "৳400/Month", img: "/images/epidmicsound.png" },
  { id: 56, name: "Icons8", price: "৳400/Month", img: "/images/icons8.png" },
  { id: 57, name: "Sellthetrend", price: "৳400/Month", img: "/images/sellthetrend.png" },
  { id: 58, name: "Backlinks", price: "৳400/Month", img: "/images/backlinks.png" },
  { id: 59, name: "AI VIDEO BUILDER", price: "৳400/Month", img: "/images/aivideobuilder.png" },
  { id: 60, name: "Seositecheckup", price: "৳400/Month", img: "/images/seositecheckup.png" },
  { id: 61, name: "Seoptimer", price: "৳400/Month", img: "/images/seoptimer.png" },
  { id: 62, name: "Uizard.ai", price: "৳400/Month", img: "/images/uizardai.png" },
  { id: 63, name: "imgkits", price: "৳400/Month", img: "/images/imgkits.png" },
  { id: 64, name: "Jasper.ai", price: "৳400/Month", img: "/images/jasperai.png" },
  { id: 65, name: "Closercopy", price: "৳400/Month", img: "/images/closercopy.png" },
  { id: 66, name: "frase", price: "৳400/Month", img: "/images/frase.png" },
  { id: 67, name: "Quillbot", price: "৳400/Month", img: "/images/quillbot.png" },
  { id: 68, name: "Pixlr", price: "৳400/Month", img: "/images/pixlr.png" },
];



export default function SingleTools() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <FaSpinner className="animate-spin text-5xl text-blue-600" />
      </div>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 via-white to-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 mb-6 tracking-tight flex justify-center items-center gap-3">
          <FaArrowRight className="text-blue-500 animate-pulse" />
          Our Top Tools
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12 text-lg">
          Explore our most popular SEO & AI tools with premium features at
          affordable prices.
        </p>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {toolsData.map((tool) => (
            <div
              key={tool.id}
              className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-md hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 p-6 flex flex-col items-center justify-between text-center border border-gray-100"
            >
              {/* Tool Image */}
              <div className="w-24 h-24 mb-5 flex items-center justify-center  p-3">
                <img
                  src={tool.img}
                  alt={tool.name}
                  className="w-30 h-25 object-contain transition-transform duration-500 hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Tool Name */}
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {tool.name}
              </h3>
              {/* Price */}
              <p className="text-blue-600 font-semibold text-base mb-4">
                {tool.price}
              </p>

              {/* Buy Button */}
              <button
                onClick={() =>
                  (window.location.href =
                    "https://app.noxstools.com/signup/cart")
                }
                className="mt-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:from-blue-700 hover:to-indigo-700 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <FaShoppingCart className="text-sm" /> Buy Now
              </button>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <p className="text-center text-gray-500 mt-12 text-sm">
          ✅ Updated daily with the most popular SEO & AI tools trusted by
          professionals.
        </p>
      </div>
    </section>
  );
}
