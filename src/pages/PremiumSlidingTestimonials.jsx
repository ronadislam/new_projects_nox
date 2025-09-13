import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  EffectCoverflow,
  Keyboard,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

// Premium sliding testimonials for NoxsTools
// - Swiper v10+ compatible (modules imported from 'swiper/modules')
// - Responsive breakpoints
// - Gradient border, glass card, star ratings, quote icon
// - Accessible attributes and lazy-loaded avatars

const testimonials = [
  {
    name: "Rifat Hossain",
    role: "Digital Marketer",
    company: "Freelance",
    avatar: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    message:
      "NoxsTools changed the game for my SEO workflow. One-click access to dozens of premium tools at a price that makes sense for freelancers.",
  },
  {
    name: "Farhana Akter",
    role: "Content Writer",
    company: "Contently",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 4,
    message:
      "Writer & SEO packages helped me produce high-quality articles faster. The UI is clean, and customer support is responsive.",
  },
  {
    name: "Sakib Ahmed",
    role: "SEO Specialist",
    company: "MarketLab",
    avatar: "https://i.pravatar.cc/150?img=8",
    rating: 5,
    message:
      "Mega Package is value-packed. I use Ahrefs, Semrush alternatives, and several AI writers every week — all working perfectly.",
  },
  {
    name: "Tania Rahman",
    role: "Founder",
    company: "Shoply",
    avatar: "https://i.pravatar.cc/150?img=15",
    rating: 5,
    message:
      "All In One package saved us thousands on subscriptions. The onboarding was smooth and the access system is simple.",
  },
  {
    name: "Tanvir Hossain",
    role: "E‑commerce Manager",
    company: "EcomX",
    avatar: "https://i.pravatar.cc/150?img=20",
    rating: 4,
    message:
      "Great blend of SEO and product research tools (Helium10-like features). The slider looks premium on our landing page.",
  },
  {
    name: "Moushumi Sultana",
    role: "Freelancer",
    company: "Self-employed",
    avatar: "https://i.pravatar.cc/150?img=28",
    rating: 5,
    message:
      "Affordable, reliable, and the access is instant. Highly recommended for new freelancers who can't afford multiple subscriptions.",
  },
  {
    name: "Javed Khan",
    role: "Agency Owner",
    company: "GrowthEdge",
    avatar: "https://i.pravatar.cc/150?img=32",
    rating: 5,
    message:
      "We migrated our team to NoxsTools — the ROI is obvious. Great tooling coverage and lovely UI components for demoing to clients.",
  },
];

const Star = ({ filled = false }) => (
  <svg
    aria-hidden="true"
    className={`w-4 h-4 ${filled ? "text-yellow-400" : "text-gray-300"}`}
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="0"
      d="M12 .587l3.668 7.431L24 9.748l-6 5.854L19.335 24 12 20.201 4.665 24 6 15.602 0 9.748l8.332-1.73L12 .587z"
    />
  </svg>
);

const PremiumSlidingTestimonials = () => {
  return (
    <section
      aria-label="Customer testimonials"
      className="relative py-16 px-4 md:px-12 bg-gradient-to-br from-slate-900 via-indigo-900 to-gray-900"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Trusted by professionals across Bangladesh
          </h2>
          <p className="text-slate-200 mt-3 max-w-2xl mx-auto text-sm md:text-base">
            Real feedback from users who improved their SEO & content workflow with NoxsTools. Affordable group-buy access to
            premium SEO, AI and writer tools.
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectCoverflow, Keyboard]}
          effect={"coverflow"}
          coverflowEffect={{ rotate: 10, stretch: 0, depth: 120, modifier: 1, slideShadows: true }}
          spaceBetween={28}
          slidesPerView={1.05}
          centeredSlides={true}
          loop={true}
          keyboard={{ enabled: true }}
          autoplay={{ delay: 4200, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={true}
          aria-live="polite"
          breakpoints={{
            640: { slidesPerView: 1.05 },
            768: { slidesPerView: 1.6 },
            1024: { slidesPerView: 2.2 },
            1280: { slidesPerView: 3 },
          }}
          className="py-6"
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx} className="flex justify-center">
              <article
                className="group w-full max-w-[380px] md:max-w-[420px] lg:max-w-[460px] relative rounded-3xl p-1"
                aria-label={`${t.name} testimonial`}
              >
                {/* Gradient border */}
                <div className="rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-[2px]">
                  {/* Inner glass card */}
                  <div className="bg-white/95 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 md:p-7 shadow-xl transform transition-transform duration-400 group-hover:-translate-y-2 group-hover:scale-105">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={t.avatar}
                          loading="lazy"
                          alt={`${t.name} avatar`}
                          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                          <h3 className="text-base md:text-lg font-semibold text-slate-900 dark:text-white">
                            {t.name}
                          </h3>
                          <p className="text-xs md:text-sm text-slate-500">
                            {t.role} • <span className="font-medium">{t.company}</span>
                          </p>
                        </div>
                      </div>

                      {/* Star rating */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="inline-block" title={`${i + 1} star`}>
                            <Star filled={i < t.rating} />
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Quote */}
                    <blockquote className="mt-4 text-slate-700 dark:text-slate-200 text-sm md:text-base italic leading-relaxed">
                      <svg
                        aria-hidden="true"
                        className="w-6 h-6 inline-block mr-2 text-indigo-500 align-top"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.17 6A4.003 4.003 0 0 0 4 10.83V14h6V6H7.17zM17.17 6A4.003 4.003 0 0 0 14 10.83V14h6V6h-2.83z"
                          fill="currentColor"
                        />
                      </svg>
                      {t.message}
                    </blockquote>

                    <div className="mt-5 flex items-center justify-between">
                      <button
                        className="text-indigo-600 font-medium text-sm md:text-base hover:underline"
                        aria-label={`View more testimonials by ${t.name}`}
                      >
                        View profile
                      </button>

                      <div className="text-xs text-slate-400">Verified user</div>
                    </div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* client logo row */}
        <div className="mt-8 flex items-center justify-center gap-6 flex-wrap opacity-90">
          {/* replace with real logos or <img src="/logos/.." /> */}
          <div className="h-8 w-24 bg-white/10 rounded-md flex items-center justify-center text-white text-sm">Ahrefs</div>
          <div className="h-8 w-24 bg-white/10 rounded-md flex items-center justify-center text-white text-sm">Semrush</div>
          <div className="h-8 w-24 bg-white/10 rounded-md flex items-center justify-center text-white text-sm">Canva</div>
          <div className="h-8 w-24 bg-white/10 rounded-md flex items-center justify-center text-white text-sm">Helium10</div>
          <div className="h-8 w-24 bg-white/10 rounded-md flex items-center justify-center text-white text-sm">Buzzsumo</div>
        </div>
      </div>
    </section>
  );
};

export default PremiumSlidingTestimonials;
