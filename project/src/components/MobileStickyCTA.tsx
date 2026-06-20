import { motion } from 'framer-motion';

interface MobileStickyCTAProps {
  onEnrollClick: () => void;
}

export default function MobileStickyCTA({ onEnrollClick }: MobileStickyCTAProps) {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white border-t border-slate-200 shadow-lg p-4"
    >
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={onEnrollClick}
        className="w-full py-3.5 bg-amber-500 text-slate-900 font-semibold rounded-lg shadow-md hover:bg-amber-400 transition-colors duration-200"
      >
        Enroll Now — $997
      </motion.button>
    </motion.div>
  );
}
