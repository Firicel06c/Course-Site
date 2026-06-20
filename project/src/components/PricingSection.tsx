import { motion } from 'framer-motion';
import { Shield, Check, Sparkles } from 'lucide-react';

interface PricingSectionProps {
  onEnrollClick: () => void;
}

const deliverables = [
  { text: '5 Comprehensive Training Modules', subtext: '25+ hours of video content' },
  { text: 'Complete Closing Scripts Library', subtext: 'Ready-to-use templates' },
  { text: 'Objection Handling Playbook', subtext: '50+ objection responses' },
  { text: 'Live Group Coaching Calls', subtext: 'Bi-weekly Q&A sessions' },
  { text: 'Private Community Access', subtext: 'Network with top performers' },
  { text: 'Lifetime Updates', subtext: 'Always get the latest strategies' },
];

export default function PricingSection({ onEnrollClick }: PricingSectionProps) {
  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 mb-4">
            Invest in Your Closing Future
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            One closed deal pays for this program. Everything after that is pure profit.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl shadow-slate-300/50 overflow-hidden border border-slate-100"
        >
          <div className="bg-slate-900 px-6 sm:px-10 py-8 text-center">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              Most Popular Choice
            </div>
            <div className="flex items-baseline justify-center gap-2 mb-2">
              <span className="text-5xl sm:text-6xl font-bold text-white">$997</span>
              <span className="text-slate-400 text-lg">one-time</span>
            </div>
            <p className="text-slate-400">or 3 payments of $397</p>
          </div>

          <div className="px-6 sm:px-10 py-8">
            <ul className="space-y-4 mb-8">
              {deliverables.map((item, index) => (
                <motion.li
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <span className="font-medium text-slate-900">{item.text}</span>
                    <span className="text-slate-500 text-sm block">{item.subtext}</span>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onEnrollClick}
              className="w-full py-4 bg-amber-500 text-slate-900 font-semibold text-lg rounded-xl shadow-lg hover:bg-amber-400 hover:shadow-xl transition-all duration-200"
            >
              Join The Program
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex items-center justify-center gap-3 text-center"
        >
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
            <Shield className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-left">
            <span className="font-semibold text-slate-900">14-Day Ironclad Money-Back Guarantee</span>
            <p className="text-sm text-slate-500">Try it risk-free. If you're not satisfied, get a full refund.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
