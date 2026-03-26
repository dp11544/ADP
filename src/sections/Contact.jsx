import { motion } from 'framer-motion';
import {
  FiGithub, FiLinkedin, FiInstagram, FiPhone, FiMail, FiMapPin,
} from 'react-icons/fi';

const contacts = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'dp11544@gmail.com',
    href: 'mailto:dp11544@gmail.com',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: '+91 9381615617',
    href: 'tel:+919381615617',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/prasadscorp',
    href: 'https://linkedin.com/in/prasadscorp/',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'github.com/dp11544',
    href: 'https://github.com/dp11544',
  },
  {
    icon: FiInstagram,
    label: 'Instagram',
    value: '@prasad_tanjiro',
    href: 'https://www.instagram.com/prasad_tanjiro/',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: 'Bhimavaram, Andhra Pradesh',
    href: '#',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative bg-[#141414] overflow-hidden">
      {/* Glow blobs */}
      <div
        className="absolute left-1/4 bottom-1/4 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(229,9,20,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute right-1/4 top-1/4 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(229,9,20,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-badge">Contact</span>
          <h2 className="section-title text-white">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto leading-relaxed">
            Open to internships, collaborations, and full-time opportunities. Reach out through
            any of the channels below — I respond fast!
          </p>
        </motion.div>

        {/* Contact cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#181818] border border-[#333] hover:border-[#E50914] p-4 rounded-xl flex items-center gap-4 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(229,9,20,0.15)]"
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 bg-[#000] border border-[#333] group-hover:border-[#E50914]/50 transition-colors"
              >
                <c.icon size={20} className="text-[#E50914]" />
              </div>
              <div className="min-w-0">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-0.5 font-semibold">{c.label}</p>
                <p className="text-gray-200 text-sm font-medium truncate group-hover:text-white transition-colors">
                  {c.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative rounded-2xl p-10 text-center overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #181818 0%, #111 100%)',
            border: '1px solid #333',
            borderTop: '2px solid #E50914',
          }}
        >
          {/* subtle inside glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#E50914] to-transparent opacity-50 shadow-[0_0_20px_#E50914]" />
          
          <div className="relative z-10">
            <h3 className="text-white text-3xl font-bold font-poppins mb-4 tracking-tight">
              Ready to build something great?
            </h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto text-lg leading-relaxed">
              Whether it's a project collaboration, internship inquiry, or just a hello — let's have a chat!
            </p>
            <div className="flex flex-wrap justify-center gap-5">
              <a
                href="mailto:dp11544@gmail.com"
                className="btn-primary"
              >
                <span className="flex items-center gap-2"><FiMail size={18} /> Say Hello</span>
              </a>
              <a
                href="https://linkedin.com/in/prasadscorp/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline font-bold"
              >
                <span className="flex items-center gap-2"><FiLinkedin size={18} /> Let's connect</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-20 text-gray-500 text-sm border-t border-[#222] pt-8"
        >
          <p>
            Designed & built by{' '}
            <span className="text-white font-semibold">Allam Durga Prasad</span>
          </p>
          <p className="mt-1">© 2026</p>
        </motion.div>
      </div>
    </section>
  );
}
