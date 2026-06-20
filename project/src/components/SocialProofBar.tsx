import { motion } from 'framer-motion';

const companies = ['Forbes', 'Business Insider', 'TechCrunch', 'Inc.', 'Entrepreneur', 'HubSpot'];

export default function SocialProofBar() {
  return (
    <section className="py-14 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-center text-xs font-semibold tracking-widest text-slate-400 uppercase mb-8">
            Trusted by sales teams at the world's most innovative companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 sm:gap-x-14 gap-y-6">
            {companies.map((name, i) => (
              <motion.span
                key={name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="text-xl sm:text-2xl font-serif font-semibold text-slate-300 hover:text-slate-500 transition-colors duration-200"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
