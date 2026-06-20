import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="font-serif text-xl font-semibold text-white mb-6 block">
            CloseRate Mastery
          </span>

          <div className="flex items-center justify-center gap-6 text-sm text-slate-400 mb-6">
            <a href="#" className="hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
            <span className="text-slate-600">|</span>
            <a href="#" className="hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
          </div>

          <p className="text-sm text-slate-500">
            &copy; {currentYear} CloseRate Mastery. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
