import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (href) => {
    setActive(href);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-[5000] transition-all duration-500 ${
        scrolled ? 'bg-[#000000] border-b border-[#333] shadow-[0_10px_30px_rgba(0,0,0,0.8)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-poppins font-black text-2xl tracking-tighter text-[#E50914]"
        >
          ADP
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleClick(l.href)}
              className={`nav-link hover:text-white ${active === l.href ? 'active' : ''}`}
            >
              {l.label}
            </button>
          ))}
          <a
            href="/resume.jpg"
            download="Allam_Durgaprasad_Resume.jpg"
            className="btn-primary text-sm py-2 px-5 rounded-sm shadow-md shadow-red-900/20"
          >
            CV
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? 'bg-[#E50914] rotate-45 translate-y-2' : 'bg-white'}`} />
          <span className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? 'opacity-0' : 'bg-white'}`} />
          <span className={`block h-0.5 w-6 transition-all duration-300 ${menuOpen ? 'bg-[#E50914] -rotate-45 -translate-y-2' : 'bg-white'}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-[#141414] border-b border-[#333] md:hidden px-6 py-4 flex flex-col gap-4 shadow-xl"
        >
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => handleClick(l.href)}
              className="nav-link text-left"
            >
              {l.label}
            </button>
          ))}
          <a href="/resume.jpg" download="Allam_Durgaprasad_Resume.jpg" className="btn-primary text-sm py-2 p-4 text-center mt-2">
            Download CV
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
