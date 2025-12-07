import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PROFILE_DATA } from '@/data/portfolio';

interface FooterProps {
  isDark: boolean;
}

export const Footer = ({ isDark }: FooterProps) => {
  return (
    <footer className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className={cn(
            "text-4xl md:text-5xl font-bold mb-6 tracking-tight",
            isDark ? "text-white" : "text-slate-900"
          )}>
            Let's Build Something Amazing
          </h2>
          
          <motion.a
            href={`mailto:${PROFILE_DATA.email}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300",
              isDark
                ? "bg-white text-neutral-900 hover:bg-white/90"
                : "bg-slate-900 text-white hover:bg-slate-800"
            )}
          >
            Get In Touch
            <Mail className="w-5 h-5" />
          </motion.a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={cn(
            "mt-12 text-sm",
            isDark ? "text-white/40" : "text-slate-400"
          )}
        >
          © 2025 {PROFILE_DATA.name}. Crafted with precision.
        </motion.p>
      </div>
    </footer>
  );
};