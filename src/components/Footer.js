import React from 'react'
import { motion } from 'framer-motion'

function Footer() {
  return (
    <div>
        <motion.div
        initial="hidden"
        animate="visible"   
        exit="exit"
        variants={{
            hidden: { opacity: 0, y: -8 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
            exit: { opacity: 0, y: -6, transition: { duration: 0.3 } }
        }}
        >
        <div className="w-full bg-transparent pt-12">
          {/* CTA Card */}
          <div className="container mx-auto px-4 sm:px-8 -mt-12">
            <div className="border border-gray-700 rounded-xl p-8 md:p-10 flex items-center justify-between gap-6 shadow-lg overflow-hidden">
              <div className="flex-1">
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">Don't let content creation hold you back!</h2>
                <div className="mt-6">
                  <button className="inline-flex items-center gap-3 bg-white text-black px-4 py-2 rounded-md shadow-sm">
                    <a href="/contact" className="font-medium">Work with us</a>
                  </button>
                </div>
              </div>

              <div className="hidden md:block md:flex-none">
                <img src="image.jpg" alt="phone" className="w-20 h-20 rounded-full object-cover shadow-inner" />
              </div>
            </div>
          </div>
        </div>
        </motion.div>
        <footer className="w-full border-t border-gray-700 mt-12 py-6">
          <div className="container mx-auto px-4 sm:px-8 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Your Samsantech. All rights reserved.
          </div>
        </footer>
    </div>
  )
}

export default Footer