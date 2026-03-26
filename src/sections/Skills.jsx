import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: 'Programming Languages',
    emoji: '⌨️',
    color: '#E50914',
    skills: ['Java', 'JavaScript', 'Python', 'SQL'],
  },
  {
    category: 'Frameworks & Libraries',
    emoji: '🚀',
    color: '#E50914',
    skills: ['React', 'Spring Boot', 'Framer Motion', 'REST APIs'],
  },
  {
    category: 'Databases & Tools',
    emoji: '🗄️',
    color: '#E50914',
    skills: ['MongoDB', 'Git & GitHub', 'Postman', 'VS Code'],
  },
  {
    category: 'CS Concepts',
    emoji: '🧠',
    color: '#E50914',
    skills: ['Data Structures', 'Microservices', 'OOP', 'Machine Learning'],
  },
];

function SkillItem({ name, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: i * 0.05 }}
      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914] shrink-0" />
      <span className="text-gray-300 font-medium text-sm">{name}</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 relative bg-[#141414]">
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[800px] h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(229,9,20,0.5), transparent)' }}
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
          <span className="section-badge">Skills</span>
          <h2 className="section-title text-white">
            Tech <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Tools and technologies I work with to build intelligent, scalable solutions.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="bg-[#181818] border border-[#333] hover:border-[#E50914] hover:shadow-[0_10px_30px_rgba(229,9,20,0.1)] transition-all duration-300 rounded-xl p-6 space-y-5"
            >
              {/* Category head */}
              <div>
                <span className="text-2xl mb-2 block">{group.emoji}</span>
                <h3
                  className="text-sm font-bold uppercase tracking-wider text-white"
                >
                  {group.category}
                </h3>
              </div>

              {/* Skills list */}
              <div className="space-y-1">
                {group.skills.map((s, si) => (
                  <SkillItem
                    key={s}
                    name={s}
                    i={si}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating skill tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {[
            'Java', 'JavaScript', 'Python', 'React', 'Spring Boot',
            'MongoDB', 'REST APIs', 'Microservices', 'Git', 'DSA',
            'OpenCV', 'Machine Learning', 'WebSocket', 'OOP',
          ].map((tag) => (
            <span key={tag} className="skill-tag cursor-default">{tag}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
