import { FiGithub, FiLinkedin, FiInstagram, FiPhone, FiMail } from 'react-icons/fi';
import { motion } from 'framer-motion';

const socials = [
  { icon: FiMail, href: 'mailto:dp11544@gmail.com', label: 'Email' },
  { icon: FiGithub, href: 'https://github.com/dp11544', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://linkedin.com/in/prasadscorp/', label: 'LinkedIn' },
  { icon: FiInstagram, href: 'https://www.instagram.com/prasad_tanjiro/', label: 'Instagram' },
  { icon: FiPhone, href: 'tel:9381615617', label: 'Phone' },
];

export default function FloatingSocials() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.5, duration: 0.6 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-[4000] flex flex-col gap-3 group"
    >
      {socials.map(({ icon: Icon, href, label }, i) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith('mailto') || href.startsWith('tel') ? '' : '_blank'}
          rel="noopener noreferrer"
          aria-label={label}
          className="social-float relative group"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.6 + i * 0.1 }}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.95 }}
        >
          <Icon size={18} />
          {/* Tooltip */}
          <span className="absolute right-full mr-4 bg-slate-800 text-slate-200 text-xs px-2 py-1 rounded opacity-0 pointer-events-none transition-opacity duration-300 group-hover:opacity-100 hidden md:block">
            {label}
            <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-slate-800 rotate-45" />
          </span>
        </motion.a>
      ))}
      <div className="w-px h-20 mx-auto bg-gradient-to-b from-blue-500/50 to-transparent mt-2" />
    </motion.div>
  );
}
