import { motion } from 'framer-motion';

interface StickyHeaderProps {
  onEnrollClick: () => void;
}

export default function StickyHeader({ onEnrollClick }: StickyHeaderProps) {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="font-serif text-xl font-semibold text-slate-900">
              CloseRate Mastery
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onEnrollClick}
            className="hidden sm:inline-flex items-center px-5 py-2.5 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors duration-200"
          >
            Enroll Now
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
