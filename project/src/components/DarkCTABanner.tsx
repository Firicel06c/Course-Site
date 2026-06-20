import { motion } from 'framer-motion';
import { User, Briefcase } from 'lucide-react';

interface DarkCTABannerProps {
  onEnrollClick: () => void;
}

export default function DarkCTABanner({ onEnrollClick }: DarkCTABannerProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-950/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Develop the skills that{' '}
            <span className="text-amber-400">move the needle.</span>
          </h2>
          <p className="text-slate-300 text-lg mb-10 leading-relaxed">
            Discover how you — and your team — can transform your close rate with CloseRate Mastery's proven system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnrollClick}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-amber-500 text-slate-900 font-bold rounded-lg hover:bg-amber-400 transition-all duration-200"
            >
              <User className="w-5 h-5" />
              For Individuals
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnrollClick}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-200"
            >
              <Briefcase className="w-5 h-5" />
              For Teams
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
