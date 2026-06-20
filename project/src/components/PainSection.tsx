import { motion } from 'framer-motion';
import { BookOpen, MessageCircle, BarChart3, XCircle, TrendingDown, MessageCircleOff } from 'lucide-react';

const pillars = [
  {
    icon: BookOpen,
    color: 'bg-blue-900',
    title: 'Learn by Closing',
    description: 'Acquire job-ready skills through real deal simulations and role-play scenarios built with top-performing sales teams.',
  },
  {
    icon: MessageCircle,
    color: 'bg-slate-700',
    title: 'Expert Support',
    description: 'Get personalized feedback from coaches with direct field experience. They know what works because they\'ve done it.',
  },
  {
    icon: BarChart3,
    color: 'bg-amber-600',
    title: 'Measurable Results',
    description: 'Start applying your skills from day one. Track your close rate, build your pipeline, and hit your revenue goals.',
  },
];

const painPoints = [
  {
    icon: XCircle,
    title: 'Ghosted After the Proposal',
    description: 'You sent the perfect proposal, followed up religiously… and then radio silence. Another deal disappeared.',
  },
  {
    icon: TrendingDown,
    title: 'Losing to Cheaper Competitors',
    description: 'Your solution is better, but prospects still choose the cheaper option. You can\'t seem to prove your value.',
  },
  {
    icon: MessageCircleOff,
    title: 'Struggling to Handle Objections',
    description: 'Every time you hear "it\'s too expensive" you fumble. You know what to say in theory, but it never comes out right.',
  },
];

export default function PainSection() {
  return (
    <>
      {/* Pillars */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">The CloseRate Mastery Impact</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 max-w-2xl mx-auto leading-tight">
              Skills development that produces results
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="group"
              >
                <div className={`${pillar.color} rounded-2xl p-8 h-36 flex items-center justify-center mb-5 group-hover:opacity-90 transition-opacity`}>
                  <pillar.icon className="w-12 h-12 text-white" />
                </div>
                <h3 className="font-semibold text-blue-600 text-lg mb-2">{pillar.title}</h3>
                <p className="text-slate-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pain section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Does This Sound Familiar?
            </h2>
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              These struggles are more common than you think — but they don't have to be your reality.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {painPoints.map((pain, i) => (
              <motion.div
                key={pain.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-5">
                  <pain.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-slate-900 mb-3">{pain.title}</h3>
                <p className="text-slate-600 leading-relaxed">{pain.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
