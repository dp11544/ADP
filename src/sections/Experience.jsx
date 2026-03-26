import { motion } from 'framer-motion';

const experiences = [
  {
    role: 'Full Stack Web Developer Intern',
    company: 'Real IT Solutions',
    location: 'Pune, India',
    period: 'Oct 2025 - Dec 2025',
    bullets: [
      'Developed and maintained RESTful APIs using Spring Boot, implementing clean architecture and reusable service layers for scalable backend functionality.',
      'Built responsive frontend components using React.js, integrating them with backend APIs to deliver seamless user experiences.',
      'Collaborated using Git and GitHub, participating in code reviews, debugging, and documentation of API endpoints.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Internz Learn',
    location: 'Hyderabad, India',
    period: 'May 2024 - July 2024',
    bullets: [
      'Developed responsive web pages using HTML, CSS, and JavaScript, focusing on clean UI design and cross-browser compatibility.',
      'Collaborated on real-world web projects, following structured development practices and version control basics.',
      'Strengthened practical understanding of frontend development, debugging, and deployment workflows through hands-on tasks.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative bg-[#141414]">
      {/* Divider */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(229,9,20,0.5), transparent)' }}
      />

      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge">Career</span>
          <h2 className="section-title text-white">
            Professional <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-[#333] before:to-transparent">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#141414] bg-[#333] group-hover:bg-[#E50914] text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors duration-300 z-10" />

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-[#181818] border border-[#333] hover:border-[#E50914] transition-all p-6 rounded-xl shadow-lg group-hover:-translate-y-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-white text-lg">{exp.role}</h3>
                  <span className="text-[#E50914] text-xs font-bold uppercase tracking-wider whitespace-nowrap bg-[#E50914]/10 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                </div>
                <h4 className="text-gray-400 font-medium text-sm mb-4">
                  {exp.company} <span className="text-gray-600">|</span> {exp.location}
                </h4>
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                      <span className="text-[#E50914] mt-1">▹</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
