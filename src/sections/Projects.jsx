import { motion } from 'framer-motion';
import { FiGithub } from 'react-icons/fi';

const fadeUp = (i = 0) => ({
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  },
});

const projects = [
  {
    id: 1,
    title: 'MPIS – Missing Person Intelligence System',
    emoji: '🔍',
    description:
      'A full-stack AI-powered system that leverages facial recognition and computer vision to identify and track missing persons in real-time. Integrates a React frontend, Spring Boot microservices backend, and a Python AI engine with WebSocket-based live alerts.',
    tech: ['React', 'Spring Boot', 'Python', 'MongoDB', 'WebSocket', 'OpenCV', 'DeepFace'],
    github: 'https://github.com/dp11544',
    featured: true,
  },
  {
    id: 2,
    title: 'Financial Tracker',
    emoji: '💰',
    description:
      'A personal finance management app that enables users to track income, expenses, and savings with visual analytics. Built with a clean UI, category-based filtering, and real-time charts for budget planning.',
    tech: ['React', 'JavaScript', 'Spring Boot', 'MongoDB', 'REST API'],
    github: 'https://github.com/dp11544',
    featured: false,
  },
  {
    id: 3,
    title: 'Examination Cell Database System',
    emoji: '🗄️',
    description:
      'A robust database management system for university examination cells. Supports student records, result management, course scheduling, and admin dashboards — built for reliability and data integrity at scale.',
    tech: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'React'],
    github: 'https://github.com/dp11544',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative bg-[#141414]">
      {/* Glow blob */}
      <div
        className="absolute right-0 top-1/3 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(229,9,20,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge">Projects</span>
          <h2 className="section-title text-white">
            What I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Real-world applications solving meaningful problems — from AI to finance to academia.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              variants={fadeUp(i)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className={`relative rounded-xl p-6 flex flex-col gap-4 group transition-all duration-300
                ${p.featured ? 'lg:col-span-1' : ''}
              `}
              style={{
                background: '#181818',
                border: '1px solid #333',
              }}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
                borderColor: '#E50914',
              }}
            >
              {/* Highlight bar on left */}
              <div className="absolute left-0 top-4 bottom-4 w-1 bg-[#E50914] rounded-r-md opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Emoji + Title */}
              <div className="relative z-10">
                <span className="text-4xl mb-3 block">{p.emoji}</span>
                {p.featured && (
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded mb-2 inline-block bg-[#E50914] text-white"
                  >
                    Top Pick
                  </span>
                )}
                <h3 className="text-white font-bold text-lg leading-snug font-poppins">
                  {p.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed relative z-10 flex-1">
                {p.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 relative z-10">
                {p.tech.map((t) => (
                  <span key={t} className="tech-tag border-gray-700 bg-black/50 hover:border-[#E50914] transition-colors">{t}</span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 relative z-10 pt-3 border-t border-[#333]">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors duration-200"
                >
                  <FiGithub size={15} /> GitHub Repo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
