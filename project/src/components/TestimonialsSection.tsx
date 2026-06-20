import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah J.',
    title: 'SaaS Founder',
    badge: 'Graduate — CloseRate Mastery',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    review: 'CloseRate Mastery tripled my revenue in 60 days. I went from closing 1 in 5 to 3 in 5. The scripts work in the real world.',
  },
  {
    name: 'Michael R.',
    title: 'Enterprise Account Executive',
    badge: 'Graduate — CloseRate Mastery',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    review: 'The objection handling module alone was worth 10x the investment. I now welcome pushback because I have the perfect response every single time.',
  },
  {
    name: 'Jennifer T.',
    title: 'Sales Director',
    badge: 'Team Enrollment',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    review: 'Our team close rate went from 22% to 41% in one quarter. The ROI is undeniable. This is mandatory training for every sales org.',
  },
  {
    name: 'David K.',
    title: 'VP of Sales',
    badge: 'Graduate — CloseRate Mastery',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
    review: 'The buyer psychology module changed everything. I now understand what drives decisions at an executive level. My deal sizes are up 40%.',
  },
  {
    name: 'Priya M.',
    title: 'Startup Co-Founder',
    badge: 'Graduate — CloseRate Mastery',
    avatar: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150',
    review: 'As a founder with no sales background, I was terrified of closing. This program gave me a system. I closed my first $50K deal in week 3.',
  },
];

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'right' ? 340 : -340, behavior: 'smooth' });
  };

  return (
    <section className="py-20 md:py-28 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase mb-3">Student Voices</p>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900">
              Results from our students
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-100 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-100 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scrollable row — full width bleed */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-hide px-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] pb-4"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex-shrink-0 w-72 sm:w-80 bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col"
            style={{ scrollSnapAlign: 'start' }}
          >
            <div className="h-40 overflow-hidden relative">
              <img
                src={t.avatar.replace('w=150', 'w=400')}
                alt={t.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <span className="absolute bottom-3 left-3 text-xs font-bold text-white/80 uppercase tracking-wider">
                {t.badge}
              </span>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-500" fill="currentColor" />
                ))}
              </div>
              <p className="text-slate-700 leading-relaxed text-sm flex-1 italic">
                "{t.review}"
              </p>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                <p className="text-xs text-slate-500">{t.title}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
