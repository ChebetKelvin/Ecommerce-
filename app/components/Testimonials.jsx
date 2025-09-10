import { useState } from "react";
import { Star } from "lucide-react"; // npm install lucide-react

export default function Testimonial() {
  const testimonials = [
    {
      id: 0,
      name: "James M.",
      role: "Loyal Customer",
      avatar:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
      quote:
        "Best weed shop I’ve ever ordered from. The quality is top-notch and the delivery is always discreet and fast.",
      rating: 5,
    },
    {
      id: 1,
      name: "Michael",
      role: "Cannabis Enthusiast",
      avatar:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
      quote:
        "I love the variety here—whether it’s edibles, flower, or concentrates, everything hits just right.",
      rating: 4,
    },
    {
      id: 2,
      name: "Emily",
      role: "Medical Cannabis Patient",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop",
      quote:
        "Their CBD products have helped me manage my stress and sleep better. Super grateful for this shop!",
      rating: 5,
    },
    {
      id: 3,
      name: "John",
      role: "Regular Smoker",
      avatar: "https://randomuser.me/api/portraits/men/75.jpg",
      quote:
        "Every strain I’ve tried has been fire. The buds are fresh, potent, and exactly as described on the site.",
      rating: 5,
    },
  ];

  const [activeId, setActiveId] = useState(0);
  const [ratings, setRatings] = useState(
    testimonials.reduce((acc, t) => {
      acc[t.id] = t.rating;
      return acc;
    }, {})
  );

  const activeTestimonial =
    testimonials.find((t) => t.id === activeId) || testimonials[0];

  const handleRating = (id, value) => {
    setRatings((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section className="min-h-screen dark:bg-neutral-900 py-24 transition-colors duration-300 relative overflow-hidden">
      <style>{`
        .testimonial-card-animation {
          animation: fadeInScale 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
        }
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .avatar-glow {
          box-shadow: 0 0 0 6px rgba(34, 197, 94, 0.5);
        }
      `}</style>

      {/* Background gradient */}
      <div className="absolute top-0 left-0 w-full h-full transform -skew-y-6 origin-top-left bg-gradient-to-br from-green-500 to-emerald-700 opacity-5 dark:opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center text-neutral-800 dark:text-neutral-100 mb-16 leading-tight">
          What Our <span className="text-green-600">Stoners</span> Say
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Main testimonial card */}
          <div className="order-2 lg:order-1 w-full max-w-2xl mx-auto">
            <div
              key={activeId}
              className="bg-transparent backdrop-blur-sm p-8 rounded-3xl shadow-2xl w-full testimonial-card-animation border border-green-500/20"
            >
              <p className="text-2xl italic text-neutral-700 dark:text-neutral-300 mb-6 leading-relaxed font-serif">
                “{activeTestimonial.quote}”
              </p>

              {/* Clickable Star Rating */}
              <div className="flex mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => handleRating(activeTestimonial.id, i + 1)}
                    className="focus:outline-none"
                  >
                    <Star
                      size={24}
                      className={`mr-1 cursor-pointer transition ${
                        i < ratings[activeTestimonial.id]
                          ? "fill-green-500 text-green-500"
                          : "text-neutral-400 dark:text-neutral-600"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center">
                <img
                  src={activeTestimonial.avatar}
                  alt={activeTestimonial.name}
                  className="w-16 h-16 rounded-full border-4 border-green-200 dark:border-green-400 mr-4 shadow-md"
                />
                <div>
                  <p className="font-bold text-neutral-800 dark:text-neutral-100">
                    {activeTestimonial.name}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    {activeTestimonial.role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Avatar ring column */}
          <div className="order-1 lg:order-2 flex items-center justify-center gap-4 flex-wrap">
            {testimonials.map((user) => (
              <div
                key={user.id}
                onClick={() => setActiveId(user.id)}
                className={`relative group w-28 h-28 flex items-center justify-center cursor-pointer transition transform duration-300 ${
                  user.id === activeId ? "scale-110 avatar-glow" : ""
                }`}
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-24 h-24 rounded-full border-4 border-white dark:border-neutral-900 hover:-translate-y-1 hover:scale-105 transition duration-300 z-10 shadow-lg"
                />
                <p className="absolute -top-6 opacity-0 group-hover:opacity-100 transition duration-300 text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  {user.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
