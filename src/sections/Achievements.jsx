import { motion } from 'framer-motion';
import { FiAward, FiStar, FiTrendingUp, FiBookOpen } from 'react-icons/fi';

const achievements = [
  {
    icon: FiAward,
    title: 'NPTEL Certification',
    subtitle: 'National Programme on Technology Enhanced Learning',
    description:
      'Successfully completed an NPTEL online course, earning a nationally recognized certification that validates subject expertise and dedication to continuous learning.',
    color: '#E50914',
    glow: 'rgba(229,9,20,0.15)',
    badge: '🏆',
  },
  {
    icon: FiStar,
    title: 'Academic Topper',
    subtitle: 'Bhimavaram Institute of Engineering & Technology',
    description:
      'Consistently maintained top academic performance in the AIML department across multiple semesters, demonstrating strong grasp of theoretical and practical computer science concepts.',
    color: '#E50914',
    glow: 'rgba(229,9,20,0.15)',
    badge: '⭐',
  },
  {
    icon: FiTrendingUp,
    title: 'Full-Stack Project Excellence',
    subtitle: 'Production-Grade Applications',
    description:
      'Built and deployed multiple production-ready full-stack applications including MPIS, Financial Tracker, and a university exam management system — demonstrating end-to-end engineering skills.',
    color: '#E50914',
    glow: 'rgba(229,9,20,0.15)',
    badge: '🚀',
  },
  {
    icon: FiBookOpen,
    title: 'AI & ML Expertise',
    subtitle: 'Applied Machine Learning',
    description:
      'Applied advanced AI concepts including facial recognition, computer vision (OpenCV), and embedding-based search to build a real-world missing person detection system.',
    color: '#E50914',
    glow: 'rgba(229,9,20,0.15)',
    badge: '🤖',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-28 relative bg-[#141414]">
      {/* Divider line */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(229,9,20,0.4), transparent)' }}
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
          <span className="section-badge">Achievements</span>
          <h2 className="section-title text-white">
            Milestones & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Highlights from my academic journey and engineering experience.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="bg-[#181818] border border-[#333] hover:border-[#E50914] transition-all duration-300 rounded-xl p-7 flex gap-5 group"
            >
              {/* Badge */}
              <div className="shrink-0">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl bg-[#000]"
                  style={{ border: `1px solid ${a.color}50`, boxShadow: `0 0 15px ${a.glow}` }}
                >
                  {a.badge}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-2">
                <h3 className="text-white font-bold text-lg font-poppins leading-tight group-hover:text-[#E50914] transition-colors">
                  {a.title}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {a.subtitle}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">{a.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
