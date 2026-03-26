import { motion } from 'framer-motion';
import { FiBook, FiAward, FiCode, FiStar } from 'react-icons/fi';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const highlights = [
  { icon: FiBook, label: 'BIET, Bhimavaram', desc: 'B.Tech in AI & Machine Learning — Final Year' },
  { icon: FiStar, label: 'Academic Topper', desc: 'Consistently among top performers in the department' },
  { icon: FiAward, label: 'NPTEL Certified', desc: 'National Programme on Technology Enhanced Learning' },
  { icon: FiCode, label: 'Full-Stack Focus', desc: 'React, Spring Boot, MongoDB — production-grade projects' },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative bg-[#141414]">
      {/* Glow */}
      <div className="absolute left-0 top-1/2 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(229,9,20,0.05) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <span className="section-badge">About Me</span>
          <h2 className="section-title text-white">
            Who <span className="gradient-text">I Am</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: bio text */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm <span className="text-white font-semibold flex items-center gap-2">Allam Durga Prasad</span>, a final-year
              B.Tech student specializing in{' '}
              <span className="text-white font-semibold">Artificial Intelligence & Machine Learning</span>{' '}
              at Bhimavaram Institute of Engineering and Technology.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Passionate about solving real-world problems through intelligent systems and scalable
              software. I've built full-stack applications ranging from a{' '}
              <span className="text-white font-medium">Missing Person Intelligence System</span> using computer
              vision, to a{' '}
              <span className="text-white font-medium">Financial Tracker</span> and a{' '}
              <span className="text-white font-medium">Database Management System</span> for examination cells.
            </p>
            <p className="text-gray-400 leading-relaxed">
              As a department topper and NPTEL certified student, I combine strong academic fundamentals
              with hands-on engineering experience using modern tech stacks like React, Spring Boot,
              and MongoDB.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 pt-2">
              {['Problem Solver', 'AI Enthusiast', 'Full-Stack Dev', 'Quick Learner'].map((t) => (
                <span key={t} className="skill-tag">{t}</span>
              ))}
            </div>
          </motion.div>

          {/* Right: highlight cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="glass glass-hover rounded-xl p-5"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                  style={{ background: 'rgba(229,9,20,0.1)' }}>
                  <Icon size={18} color="#E50914" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{label}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
