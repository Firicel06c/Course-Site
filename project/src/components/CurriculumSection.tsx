import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Brain, MessageSquare, FileText, Users, Zap, CheckCircle } from 'lucide-react';

interface Module {
  id: number;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  lessons: { title: string; duration: string }[];
}

const modules: Module[] = [
  {
    id: 1,
    title: 'The Psychology of the Buyer',
    subtitle: 'Understand what makes prospects say yes',
    icon: Brain,
    lessons: [
      { title: 'The Decision-Making Framework', duration: '18 min' },
      { title: 'Understanding Emotional Triggers', duration: '22 min' },
      { title: 'The Trust-Building Blueprint', duration: '25 min' },
      { title: 'Reading Buying Signals', duration: '19 min' },
    ],
  },
  {
    id: 2,
    title: 'Objection Handling Masterclass',
    subtitle: 'Turn every objection into an opportunity',
    icon: MessageSquare,
    lessons: [
      { title: 'The Objection Handling Framework', duration: '28 min' },
      { title: '"It\'s Too Expensive" — Your Complete Response', duration: '24 min' },
      { title: 'Dealing with "We Need to Think About It"', duration: '21 min' },
      { title: 'Competitor Comparisons Made Easy', duration: '19 min' },
      { title: 'The Feel-Felt-Found Method', duration: '16 min' },
    ],
  },
  {
    id: 3,
    title: 'The 7-Figure Closing Script',
    subtitle: 'Words that close deals on autopilot',
    icon: FileText,
    lessons: [
      { title: 'The Perfect Discovery Call Script', duration: '32 min' },
      { title: 'Proposal Presentation Mastery', duration: '27 min' },
      { title: 'The Ultimate Closing Questions', duration: '24 min' },
      { title: 'Follow-Up Sequences That Convert', duration: '21 min' },
      { title: 'Negotiation Without Giving In', duration: '29 min' },
    ],
  },
  {
    id: 4,
    title: 'Prospecting & Pipeline Mastery',
    subtitle: 'Fill your pipeline with qualified leads',
    icon: Users,
    lessons: [
      { title: 'Finding Your Ideal Customer Profile', duration: '20 min' },
      { title: 'Outreach That Gets Responses', duration: '25 min' },
      { title: 'LinkedIn Prospecting Playbook', duration: '28 min' },
      { title: 'Referral Systems on Autopilot', duration: '22 min' },
    ],
  },
  {
    id: 5,
    title: 'Closing Accelerators',
    subtitle: 'Advanced tactics for faster deals',
    icon: Zap,
    lessons: [
      { title: 'Creating Urgency Without Pressure', duration: '23 min' },
      { title: 'The Assumptive Close', duration: '18 min' },
      { title: 'Handling Procurement and Gatekeepers', duration: '27 min' },
      { title: 'Multi-Stakeholder Selling', duration: '30 min' },
    ],
  },
];

export default function CurriculumSection() {
  const [openModuleId, setOpenModuleId] = useState<number | null>(1);

  const toggleModule = (id: number) => {
    setOpenModuleId(openModuleId === id ? null : id);
  };

  return (
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 mb-4">
            What You'll Learn Inside
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive, step-by-step program designed to transform your closing abilities from the ground up.
          </p>
        </motion.div>

        <div className="space-y-4">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
                    <module.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-slate-900">Module {module.id}: {module.title}</h3>
                    <p className="text-sm text-slate-500">{module.subtitle}</p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                    openModuleId === module.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openModuleId === module.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 space-y-3">
                      {module.lessons.map((lesson, lessonIndex) => (
                        <div
                          key={lessonIndex}
                          className="flex items-center justify-between py-3 px-4 bg-slate-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-emerald-500" />
                            <span className="text-slate-700">{lesson.title}</span>
                          </div>
                          <span className="text-sm text-slate-400">{lesson.duration}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
