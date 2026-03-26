import { motion } from 'framer-motion';
import { FiMonitor, FiDatabase, FiCpu, FiTrendingUp } from 'react-icons/fi';

const services = [
  {
    title: 'Custom Websites',
    description: 'High-performance, absolutely stunning websites engineered to convert. From landing pages to full e-commerce platforms, built with absolute precision.',
    icon: FiMonitor,
    colSpan: 'md:col-span-2',
    bgImage: 'radial-gradient(circle at right bottom, rgba(229,9,20,0.15) 0%, transparent 60%)',
    align: 'items-start',
  },
  {
    title: 'Full-Stack Architecture',
    description: 'Robust, secure infrastructures. Seamless React frontends powered by scalable Spring Boot REST APIs.',
    icon: FiDatabase,
    colSpan: 'md:col-span-1',
    bgImage: 'radial-gradient(circle at bottom left, rgba(229,9,20,0.15) 0%, transparent 70%)',
    align: 'items-center text-center',
  },
  {
    title: 'AI Integrations',
    description: 'Elevate your project with computer vision, predictive algorithms, and smart automation pipelines directly into your software.',
    icon: FiCpu,
    colSpan: 'md:col-span-1',
    bgImage: 'radial-gradient(circle at top right, rgba(229,9,20,0.15) 0%, transparent 70%)',
    align: 'items-center text-center',
  },
  {
    title: 'Enterprise & B2B Solutions',
    description: 'Transform complex workflows. I build massive custom dashboards, portals, and data management systems that scale with your business.',
    icon: FiTrendingUp,
    colSpan: 'md:col-span-2',
    bgImage: 'radial-gradient(circle at left top, rgba(229,9,20,0.15) 0%, transparent 60%)',
    align: 'items-end text-right',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-black relative">
      {/* Top subtle fade */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#141414] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Title Area */}
        <div className="text-center md:text-left mb-16 md:flex justify-between items-end">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <h2 className="text-[#E50914] font-bold tracking-[0.2em] uppercase text-sm mb-4">
              Digital Solutions
            </h2>
            <h3 className="text-white text-5xl md:text-7xl font-poppins font-black leading-[1.1] tracking-tighter">
              Powerful <br/>
              <span className="text-gray-500">Architecture.</span>
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 md:mt-0 max-w-sm hidden md:block text-right"
          >
            <p className="text-gray-400 text-lg leading-relaxed">
              I don't just build websites. I engineer sophisticated digital ecosystems designed to accelerate your business growth.
            </p>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className={`group relative overflow-hidden rounded-[2rem] bg-[#0a0a0a] border border-white/5 hover:border-[#E50914]/40 p-10 flex flex-col justify-between transition-all duration-500 hover:shadow-[0_20px_50px_rgba(229,9,20,0.15)] hover:-translate-y-1 ${s.colSpan} ${s.align}`}
              style={{ background: `#0a0a0a ${s.bgImage}` }}
            >
              {/* Animated Corner Icon Outline */}
              <s.icon 
                className="absolute -bottom-10 -right-10 text-[12rem] text-white/[0.02] group-hover:text-[#E50914]/[0.05] transition-colors duration-700 pointer-events-none -rotate-12" 
              />
              
              <div className={`flex flex-col h-full z-10 w-full ${s.align === 'items-center text-center' ? 'items-center text-center' : s.align === 'items-end text-right' ? 'items-end text-right' : 'items-start'}`}>
                <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center mb-8 shadow-xl group-hover:bg-[#E50914] transition-colors duration-500 group-hover:border-[#E50914]">
                  <s.icon size={28} className="text-[#E50914] group-hover:text-white transition-colors duration-500" />
                </div>
                
                <h4 className="text-white text-3xl font-bold font-poppins mb-4 tracking-tight">
                  {s.title}
                </h4>
                
                <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                  {s.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Minimal Powerful CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 text-center"
        >
           <p className="text-gray-500 text-lg mb-8">Looking for an experienced developer?</p>
           <a
             href="#contact"
             className="inline-block relative overflow-hidden group/btn px-10 py-5 rounded-full border border-white/20 hover:border-[#E50914] transition-colors duration-500"
           >
             <span className="relative z-10 text-white font-bold tracking-[0.15em] uppercase text-sm group-hover/btn:text-white transition-colors duration-500">
               Initiate a Project
             </span>
             <div className="absolute inset-x-0 bottom-0 h-0 bg-[#E50914] group-hover/btn:h-full transition-all duration-300 ease-out z-0" />
           </a>
        </motion.div>

      </div>
    </section>
  );
}
