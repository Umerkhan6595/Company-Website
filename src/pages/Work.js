import React from 'react'
import { motion } from 'framer-motion'

function Work() {
  const projects = [
    {
      title: 'E-commerce Platform',
      description: 'A responsive e-commerce website with product management, shopping cart, and secure checkout.',
      image: '/images/project 1.jpg'
    },
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing work, case studies, and a contact form.',
      image: '/images/project 2.png'
    },
    {
      title: 'SaaS Dashboard',
      description: 'Interactive dashboard with charts, user management, and real-time updates.',
      image: '/images/project 3.jpg'
    },
    {
      title: 'Marketing Landing Page',
      description: 'High-converting landing page with animations and SEO optimizations.',
      image: '/images/project 4.jpg'
    },
    {
      title: 'Mobile-first Web App',
      description: 'Progressive web app optimized for mobile with offline support and fast loading.',
      image: '/images/project 5.jpg'
    }
  ];

  return (
    <>
    <motion.div initial="hidden" animate="visible" exit="exit" variants={{
        hidden: { opacity: 0, y: -8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
        exit: { opacity: 0, y: -6, transition: { duration: 0.3 } }
    }}>
    <div className="min-h-screen flex p-8 items-center justify-center w-full bg-gradient-to-b from-black/10 to-black/30">
      <div className="container border border-gray-700 rounded-xl mx-auto px-8 py-8 md:px-12 lg:px-16 flex flex-col  min-h-[80vh] w-full max-w-8xl text-white bg-black/5 backdrop-blur-sm shadow-lg ">
        <h1 className="text-4xl font-semibold text-white mb-4">Our Recent Work</h1>
        <p>
            Here are some of our recent projects that <br/>showcase our expertise in web development and design.<br/> We take pride in delivering high-quality<br/> solutions that meet our clients' needs <br/>and exceed their expectations.
        </p>
        <div className="mt-6 grid gap-6 w-full cursor-pointer grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <div key={idx} className="group bg-black/10 border border-gray-700 rounded-lg p-6 flex flex-col items-start gap-4 hover:bg-gray-900 transition transform hover:-translate-y-1 hover:shadow-lg cursor-pointer">
              <img src={p.image} alt={p.title} className="w-full h-48 object-cover rounded-lg transition-transform duration-300 ease-out transform group-hover:scale-105" />
              <div className="mt-4 w-full">
                <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                <p className="text-sm text-gray-300 mt-2">{p.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </motion.div>
    </>
  )
}

export default Work