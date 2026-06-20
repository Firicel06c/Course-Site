import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';

export default function FeaturedTestimonial() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">Results That Speak</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">
            Success that speaks for itself
          </h2>
        </motion.div>

        {/* Featured card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-2xl mb-12"
          style={{ minHeight: '420px' }}
        >
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Student success"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
          />
          <div className="relative z-10 p-8 sm:p-12 md:p-16 flex flex-col justify-end h-full" style={{ minHeight: '420px' }}>
            <div className="max-w-lg">
              <p className="text-xs font-bold tracking-widest text-amber-400 uppercase mb-4">
                Graduate — CloseRate Mastery
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                From 22% to 54% close rate in a single quarter
              </h3>
              <p className="text-slate-300 text-base mb-6 leading-relaxed">
                After years of inconsistent results, Michael found the exact frameworks he was missing. The program didn't just change his numbers — it changed how he thinks about selling.
              </p>
              <button className="inline-flex items-center gap-2 border border-white/40 text-white px-5 py-2.5 rounded-lg hover:bg-white/10 transition-all duration-200 text-sm font-medium">
                <PlayCircle className="w-5 h-5" />
                Watch his story
              </button>
            </div>
          </div>
        </motion.div>

        {/* Big stat */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-amber-50 border border-amber-100 rounded-2xl px-8 py-10 flex flex-col md:flex-row items-center md:items-start gap-6"
        >
          <div className="shrink-0">
            <span className="font-serif text-6xl sm:text-7xl font-bold text-amber-500">90</span>
            <span className="font-serif text-4xl font-bold text-amber-500">%</span>
          </div>
          <div>
            <p className="text-slate-700 font-medium text-lg mb-1">of our students achieve their closing goal</p>
            <p className="text-slate-900 text-2xl sm:text-3xl font-serif font-semibold">
              Results matter, not just appearances.
            </p>
            <p className="text-slate-600 mt-3 leading-relaxed">
              Whether you're chasing a new quota, a new career, or a new confidence —{' '}
              <strong className="text-slate-900">CloseRate Mastery students reach ambitious targets.</strong>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
