import React from 'react'
import { motion } from 'framer-motion'


const servicesList = [
    {
        title: "Website Development",
        description: "Tailored websites built to meet your specific business needs and goals.",
        img: "/services/service 1.jpg"
    },
    {
        title: "Graphic & Web Design",
        description: "Mobile-friendly designs that ensure optimal user experience across all devices.",
        img: "/services/service 2.jpg"
    },
    {
        title: "Video Editing & Animation",
        description: "Robust online stores with secure payment gateways and user-friendly interfaces.",
        img: "/services/service 3.jpg"
    },
    {
        title: "Digital Marketing",
        description: "Easy-to-use CMS platforms for effortless content updates and management.",
        img: "/services/service 4.jpg"
    },
    {
        title: "UI/UX Design",
        description: "Scalable and high-performance web applications to streamline your business processes.",
        img: "/services/service 5.jpg"
    },
]

function Services() {
  return (
    <> 
    <motion.div initial="hidden" animate="visible" exit="exit" variants={{
        hidden: { opacity: 0, y: -8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
        exit: { opacity: 0, y: -6, transition: { duration: 0.3 } }
    }}>
    <div className="min-h-screen flex p-8 items-center justify-center w-full bg-gradient-to-b from-black/10 to-black/30">
      <div className="container border border-gray-700 rounded-xl mx-auto px-8 py-8 md:px-12 lg:px-16 flex flex-col  min-h-[80vh] w-full max-w-8xl text-white bg-black/5 backdrop-blur-sm shadow-lg">
        <h1 className="text-4xl font-semibold text-white mb-4">Our Services</h1>
        <p>
            We offer a comprehensive range of web development and design services to help your brand establish a strong online presence. Our services include:
        </p>
        <div className="mt-6 grid gap-6 w-full cursor-pointer grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((servicesList, idx) => (
                <div key={idx} className="group bg-black/10 border border-gray-700 rounded-lg p-6 flex flex-col items-start gap-4 hover:bg-gray-900 transition transform hover:-translate-y-1 hover:shadow-lg cursor-pointer">
                    <img src={servicesList.img} alt={servicesList.title} className="w-full h-48 object-cover rounded-lg transition-transform duration-300 ease-out transform group-hover:scale-105" />
                    <div className="mt-4 w-full">
                        <h3 className="text-xl font-semibold text-white">{servicesList.title}</h3>
                        <p className="text-sm text-gray-300 mt-2">{servicesList.description}</p>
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

export default Services