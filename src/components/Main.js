import React from "react";
import { motion } from "framer-motion";
import About from "../pages/About";
import Work from "../pages/Work";
import Services from "../pages/Services";
import Testimonials from "../pages/Testimonials";
import Footer from "./Footer";

function Main() {
  const FadeAnimation = {
    hidden: { opacity: 0, y: -8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -6, transition: { duration: 0.3 } },
  };
  return (
    <>
      <div className="container relative border border-gray-700 rounded-xl mx-auto px-8 py-6 md:px-12 lg:px-16 text-center flex flex-col items-center justify-center min-h-screen min-w-100 text-4xl md:text-7xl lg:text-8xl bg-black/5 backdrop-blur-sm shadow-lg pb-20">
        <div className="content space-y-6 flex flex-col items-center justify-center">
          <motion.h1
            className="text-white md:text-5xl font-regular"
            initial="hidden"
            animate="visible"
            variants={FadeAnimation}
          >
            We Help Brand Makes <br/> 
            Killer <span className="text-gray-600"> Websites & WebApps</span>
          </motion.h1>
          <motion.p
            className="text-lg text-gray-700 max-w-2xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={FadeAnimation}
          >
            We are a team of passionate developers and designers dedicated to
            crafting stunning and functional websites and web applications that
            elevate your brand and engage your audience.
          </motion.p>
          <motion.div
            className="buttons text-sm flex space-x-4 justify-center"
            initial="hidden"
            animate="visible"
            variants={FadeAnimation}
          >
            <a
              href="contact"
              className="bg-gray-600 text-white px-6 py-3 rounded-full  transition"
            >
              Work With Us
            </a>
          </motion.div>
          </div>
        </div>
          <About />
          <Work />
          <Services />
          <Testimonials />
          <Footer />
    </>
  );
}

export default Main;
