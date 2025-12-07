import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SocialLink as SocialLinkType } from '@/data/portfolio';

interface SocialLinkProps {
  social: SocialLinkType;
  isDark: boolean;
}

export const SocialLink = ({ social, isDark }: SocialLinkProps) => {
  const Icon = social.icon;

  return (
    <motion.a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1, y: -3 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "p-3 rounded-xl transition-all duration-300 border",
        isDark
          ? "bg-white/5 border-white/10 hover:bg-violet-500/20 hover:border-violet-400/50"
          : "bg-slate-100 border-slate-200 hover:bg-violet-100 hover:border-violet-300"
      )}
      aria-label={social.label}
    >
      <Icon className={cn(
        "w-5 h-5 transition-colors",
        isDark ? "text-white/70 hover:text-white" : "text-slate-600 hover:text-violet-600"
      )} />
    </motion.a>
  );
};