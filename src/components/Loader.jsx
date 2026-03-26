import { motion } from 'framer-motion';

export default function Loader({ show }) {
  if (!show) return null;

  return (
    <motion.div
      className="loader-container"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="w-16 h-16 border-4 border-[#333] border-t-[#E50914] rounded-full animate-spin" />
      </motion.div>
    </motion.div>
  );
}
