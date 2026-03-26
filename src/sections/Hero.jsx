import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiArrowDown, FiDownload } from 'react-icons/fi';

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12"
      style={{
        backgroundImage: 'radial-gradient(circle at center, rgba(30,30,30,0.5) 0%, rgba(20,20,20,1) 100%)'
      }}
    >
      {/* Radial glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(229,9,20,0.05) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(229,9,20,0.08) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 sm:gap-16">
        
        {/* Left Side: Text */}
        <div className="flex-1 text-center lg:text-left mt-10 lg:mt-0">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center lg:justify-start mb-6"
          >
            <span className="section-badge whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
              Available for Opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-poppins font-black text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.1] tracking-tight mb-4 text-white"
          >
            <span>Allam</span>{' '}
            <br className="hidden lg:block sm:hidden" />
            <span className="gradient-text lg:whitespace-nowrap">Durga Prasad</span>
          </motion.h1>

          {/* Animated subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl sm:text-2xl text-slate-300 font-medium mb-5 h-8 flex justify-center lg:justify-start"
          >
            <TypeAnimation
              sequence={[
                'Final Year AIML Student',
                2000,
                'Aspiring Software Engineer',
                2000,
                'Full-Stack Developer',
                2000,
                'AI Enthusiast',
                2000,
              ]}
              repeat={Infinity}
              wrapper="span"
              className="text-[#e5e5e5]"
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-gray-400 text-lg sm:text-xl max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            "Building intelligent solutions with{' '}
            <span className="text-white font-semibold">AI</span>{' '}
            &{' '}
            <span className="text-white font-semibold">scalable systems</span>"
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
          >
            <button
              onClick={() => scrollTo('#projects')}
              className="btn-primary"
            >
              <span className="flex items-center gap-2">View Projects <span className="font-bold">→</span></span>
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="btn-outline"
            >
              <span className="flex items-center gap-2">Contact Me</span>
            </button>
            <a
              href="/resume.jpg"
              download="Allam_Durgaprasad_Resume.jpg"
              className="btn-outline group flex items-center gap-2 hover:bg-[#E50914] hover:text-white"
              style={{ border: '1px solid #E50914' }}
            >
              <FiDownload /> CV
            </a>
          </motion.div>
        </div>

        {/* Right Side: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex-1 flex justify-center lg:justify-end relative"
        >
          {/* Inner Glow/Frame around image */}
          <div className="relative w-[300px] h-[400px] sm:w-[350px] sm:h-[450px] md:w-[400px] md:h-[500px] rounded-xl z-10 group" 
               style={{ background: '#1c1c1c', boxShadow: '0 25px 50px rgba(0,0,0,0.8), 0 0 20px rgba(229,9,20,0.3)', border: '1px solid rgba(229,9,20,0.2)' }}>
               
               <div className="w-full h-full rounded-xl overflow-hidden relative bg-[#141414]">
                   {/* Normal image, no aggressive filters */}
                   <img 
                      src="/profile.jpg" 
                      alt="Allam Durga Prasad" 
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                   />
                   <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#000000] to-transparent opacity-80" />
               </div>

               {/* Decorative Netflix-style accents */}
               <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-32 bg-[#E50914] rounded-full shadow-[0_0_15px_#E50914]" />

               {/* Decorative floating specs */}
               <motion.div animate={{ y: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                 className="absolute -left-12 top-16 glass px-5 py-3 rounded-lg border border-red-500/20 flex items-center gap-3 shadow-2xl backdrop-blur-md z-20 hidden md:flex">
                  <span className="text-2xl">🔥</span>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Focus</p>
                    <p className="text-sm font-bold text-white leading-none">AI & Full-Stack</p>
                  </div>
               </motion.div>
               
               <motion.div animate={{ y: [5, -5, 5] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                 className="absolute -right-6 bottom-16 glass px-5 py-3 rounded-lg border border-red-500/20 flex items-center gap-3 shadow-2xl backdrop-blur-md z-20 hidden md:flex">
                  <span className="text-2xl">🎬</span>
                  <div>
                     <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-0.5">Status</p>
                     <p className="text-sm font-bold text-white leading-none">Top Performer</p>
                  </div>
               </motion.div>
          </div>
          
          {/* Abstract background behind image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full opacity-10 bg-[#E50914] blur-3xl -z-10 pointer-events-none" />
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-500 z-20 hidden md:flex"
      >
        <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#E50914]">Scroll Down</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="text-[#E50914]"
        >
          <FiArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
