import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
    { name: 'About', path: '/about'},
    { name: 'Services', path: '/services'},
    { name: 'Work', path: '/Work'},
    { name: 'Testimonials', path: '/testimonials'},
    { name: 'Contact', path: '/contact'},
];

const FadeAnimation = {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
    exit: { opacity: 0, y: -6, transition: { duration: 0.3 } }
};

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <header className="py-6">
            <motion.div className="flex justify-center px-4" initial="hidden" animate="visible" variants={FadeAnimation}>
                <motion.div className="w-full max-w-4xl bg-black/5 backdrop-blur-sm rounded-full px-6 py-3 flex items-center justify-between shadow-lg border border-gray-700" variants={{ hidden: { opacity: 0, scale: 0.98 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.45 } } }}>
                <a href="/" className="flex items-center gap-3">
                        <img src="/logo/logo.png" alt="Logo" className="h-12 w-12 rounded-full object-cover md:h-14 md:w-14"/>
                    </a>
                    <nav className="hidden md:flex md:items-center text-white md:space-x-6 items-center justify-center">
                        {navLinks.map((link) => (
                            <a key={link.path} href={link.path} className="text-white hover:text-white hover:underline px-2 py-1 rounded transition">{link.name}</a>
                        ))}
                    </nav>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-expanded={isOpen}
                            aria-label="Toggle navigation"
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            <svg className={`h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </motion.div>
            </motion.div>

            <AnimatePresence>
            {isOpen && (
                <motion.div className="md:hidden mt-3 px-4" initial="hidden" animate="visible" exit="exit" variants={FadeAnimation}>
                    <div className="w-full max-w-4xl mx-auto bg-white/5 rounded-xl p-3 flex flex-col space-y-2 border text-white border-gray-700">
                        {navLinks.map((link) => (
                            <a key={link.path} href={link.path} className="block py-2 px-3 rounded hover:bg-gray-700">{link.name}</a>
                        ))}
                    </div>
                </motion.div>
            )}
            </AnimatePresence>
            
            
        </header>
    )
}

export default Navbar