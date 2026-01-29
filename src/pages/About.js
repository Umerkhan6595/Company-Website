import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'

function AnimatedNumber({ target, suffix = '', duration = 1500, format = false }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);

  React.useEffect(() => {
    let rafId;

    const runAnimation = () => {
      let start = null;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const current = Math.floor(progress * target);
        setValue(current);
        if (progress < 1) rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          runAnimation();
          if (ref.current) observer.unobserve(ref.current);
        }
      });
    }, { threshold: 0.3 });

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (observer && ref.current) observer.unobserve(ref.current);
    };
  }, [target, duration]);

  const display = format ? new Intl.NumberFormat().format(value) : value;
  return (
    <div ref={ref} className="text-3xl md:text-4xl font-bold text-white" aria-live="polite">{display}{suffix}</div>
  );
}

function About() {
    const FadeAnimation = {
        hidden: { opacity: 0, y: -8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
        exit: { opacity: 0, y: -6, transition: { duration: 0.3 } }
    };
  return (
    <>
    <motion.div initial="hidden" animate="visible" exit="exit" variants={FadeAnimation}>
    <div className="min-h-screen flex p-8 items-center justify-center w-full bg-gradient-to-b from-black/10 to-black/30">
      <div className="container border border-gray-700 rounded-xl mx-auto px-8 py-8 md:px-12 lg:px-16 flex flex-col  min-h-[80vh] w-full max-w-8xl text-white bg-black/5 backdrop-blur-sm shadow-lg">
        <h1 className="text-4xl font-semibold text-white mb-4">About</h1>
        <div className="flex flex-col md:flex-row items-start gap-8 mt-4">
          <img src="/image.jpg" alt="About Us" className="rounded-lg shadow-lg w-50 h-50 md:w-96 md:h-96 lg:w-[30rem] lg:h-[30rem] xl:w-[36rem] xl:h-[36rem] object-cover flex-none" />
          <div className="text-left md:text-left flex-1">
            <p className="text-lg text-gray-300">
             Hi, I'm Umer Khan and i'm CEO of Samsantech.<br/> We are a team of passionate<br/> developers and designers building<br/> beautiful
              and functional website and web applications. <br/> Our mission is to help brands grow
              through <br/>thoughtful design and<br/> modern web technologies.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
              <div className="bg-black/10 border border-gray-700 rounded-lg p-6 text-center">
                <AnimatedNumber target={8} suffix="+" duration={1200} />
                <div className="text-sm text-gray-300 mt-1">Years Experience</div>
              </div>

              <div className="bg-black/10 border border-gray-700 rounded-lg p-6 text-center">
                <AnimatedNumber target={98} suffix="%" duration={1400} />
                <div className="text-sm text-gray-300 mt-1">Client Satisfaction</div>
              </div>

              <div className="bg-black/10 border border-gray-700 rounded-lg p-6 text-center">
                <AnimatedNumber target={120} suffix="+" duration={1600} format={true} />
                <div className="text-sm text-gray-300 mt-1">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </div>
    </motion.div>
    </>
  )
}

export default About