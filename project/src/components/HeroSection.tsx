import { motion } from 'framer-motion';
import { Rocket, Star } from 'lucide-react';

interface HeroSectionProps {
  onEnrollClick: () => void;
}

export default function HeroSection({ onEnrollClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/40" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 border border-amber-500/50 bg-amber-500/10 text-amber-400 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <Star className="w-3.5 h-3.5" fill="currentColor" />
            Most Popular — B2B Sales Program
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6"
          >
            Master The Art{' '}
            <span className="text-amber-400">of the Close</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg sm:text-xl text-slate-300 mb-4 leading-relaxed"
          >
            Join over <span className="text-white font-semibold">2,847 sales professionals</span> who doubled their win rate in 30 days with a proven, psychology-based closing framework.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mt-8"
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnrollClick}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 text-slate-900 font-bold text-base rounded-lg shadow-lg shadow-amber-500/20 hover:bg-amber-400 transition-all duration-200"
            >
              <Rocket className="w-5 h-5" />
              Enroll Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnrollClick}
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-200"
            >
              See the curriculum
            </motion.button>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 text-sm text-slate-400"
          >
            14-day money-back guarantee &nbsp;·&nbsp; Instant access &nbsp;·&nbsp; Lifetime updates
          </motion.p>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
