import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer = ({ darkMode }: FooterProps) => {
  return (
    <footer
      className={`py-8 ${darkMode ? 'bg-slate-900 border-t border-slate-800' : 'bg-white border-t border-slate-200'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            className={`text-sm flex items-center gap-2 ${
              darkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            © 2025 Saify K. Built with
            <Heart size={16} className="text-red-500 fill-red-500" />
            for remote opportunities
          </motion.p>

          <motion.div
            className={`text-sm flex items-center gap-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span>Powered by React, TypeScript & Framer Motion</span>
            <a
              href="https://linkedin.com/in/saify-eng"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-500"
            >
              LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
