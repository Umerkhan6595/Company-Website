import React from "react";
import { motion } from "framer-motion";


const Testimonials = () => {
  return (
    <div>
      <motion.div
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={{
          hidden: { opacity: 0, y: -8 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, ease: "easeOut" },
          },
          exit: { opacity: 0, y: -6, transition: { duration: 0.3 } },
        }}
      >
        <div className="min-h-screen flex p-8 items-center justify-center w-full bg-gradient-to-b from-black/10 to-black/30 mb-16">
          <div className="container border border-gray-700 rounded-xl mx-auto px-8 py-8 md:px-12 lg:px-16 flex flex-col  min-h-[80vh] w-full max-w-8xl text-white bg-black/5 backdrop-blur-sm shadow-lg">
            <h1 className="text-4xl font-semibold text-white mb-4">
              Testimonials
            </h1>
            <p>
              Hear from our satisfied clients who have experienced the
              transformative power of our web development and design services.
              Their success stories reflect our commitment to excellence and
              client satisfaction.
            </p>
            <div className="mt-8 w-full relative">
              <div className="overflow-hidden">
                <motion.div
                  className="flex gap-6 items-stretch"
                  style={{ willChange: "transform" }}
                  animate={{ x: ["-50%", "0%"] }}
                  transition={{
                    x: { duration: 18, ease: "linear", repeat: Infinity },
                  }}
                >
                  {[
                    {
                      name: "Alice Johnson",
                      role: "Founder, Acme Co.",
                      review:
                        "Working with Samsantech was a game-changer. They delivered on time and exceeded our expectations.",
                      avatar: "/images/avatar1.jpg",
                    },
                    {
                      name: "Mohammad Ali",
                      role: "CEO, TechSprout",
                      review:
                        "Professional team with great communication and top-notch results. Highly recommended.",
                      avatar: "/images/avatar2.jpg",
                    },
                    {
                      name: "Sara Khan",
                      role: "Marketing Lead, BrightAds",
                      review:
                        "The attention to detail and UX improvements lifted our conversion rates significantly.",
                      avatar: "/images/avatar3.jpg",
                    },
                    {
                      name: "Liam Smith",
                      role: "Product Manager, Nova",
                      review:
                        "Fast, reliable, and creative solutions — a pleasure to work with.",
                      avatar: "/images/avatar4.jpg",
                    },
                    {
                      name: "Emma Williams",
                      role: "Founder, Bloom",
                      review:
                        "They turned our concept into a beautiful, functional product.",
                      avatar: "/images/avatar5.jpg",
                    },
                    {
                      name: "Alice Johnson",
                      role: "Founder, Acme Co.",
                      review:
                        "Working with Samsantech was a game-changer. They delivered on time and exceeded our expectations.",
                      avatar: "/images/avatar1.jpg",
                    },
                    {
                      name: "Mohammad Ali",
                      role: "CEO, TechSprout",
                      review:
                        "Professional team with great communication and top-notch results. Highly recommended.",
                      avatar: "/images/avatar2.jpg",
                    },
                    {
                      name: "Sara Khan",
                      role: "Marketing Lead, BrightAds",
                      review:
                        "The attention to detail and UX improvements lifted our conversion rates significantly.",
                      avatar: "/images/avatar3.jpg",
                    },
                    {
                      name: "Liam Smith",
                      role: "Product Manager, Nova",
                      review:
                        "Fast, reliable, and creative solutions — a pleasure to work with.",
                      avatar: "/images/avatar4.jpg",
                    },
                    {
                      name: "Emma Williams",
                      role: "Founder, Bloom",
                      review:
                        "They turned our concept into a beautiful, functional product.",
                      avatar: "/images/avatar5.jpg",
                    },
                  ].map((t, i) => (
                    <motion.div
                      key={i}
                      className="flex-none w-72 bg-black/10 border border-gray-700 rounded-lg p-5 text-left"
                      whileHover={{ scale: 1.03 }}
                    >
                      <p className="text-sm text-gray-300">"{t.review}"</p>
                      <div className="mt-4 flex items-center gap-3">
                        <img
                          src={t.avatar}
                          alt={t.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="text-white font-semibold">
                            {t.name}
                          </div>
                          <div className="text-xs text-gray-400">{t.role}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Left/Right blur overlays (only edges will show blur) */}
              <div className="pointer-events-none absolute left-0 top-0 h-full w-24 sm:w-40 bg-gradient-to-r from-black/80 to-transparent backdrop-blur-sm" />
              <div className="pointer-events-none absolute right-0 top-0 h-full w-24 sm:w-40 bg-gradient-to-l from-black/80 to-transparent backdrop-blur-sm" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Testimonials;
