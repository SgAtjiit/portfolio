import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { PROFILE_DATA } from '@/data/portfolio';

interface NavbarProps {
  isDark: boolean;
  isVisible: boolean;
  onThemeToggle: () => void;
}

export const Navbar = ({ isDark, isVisible, onThemeToggle }: NavbarProps) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <div className={cn(
        "pointer-events-auto flex items-center gap-6 px-6 py-3 rounded-full border shadow-lg backdrop-blur-xl transition-all duration-300",
        isDark
          ? "bg-neutral-900/80 border-white/10 shadow-black/20"
          : "bg-white/80 border-slate-200 shadow-slate-200/50"
      )}>
        <span className={cn(
          "text-sm font-semibold tracking-wide pl-2",
          isDark ? "text-white" : "text-slate-900"
        )}>
          {PROFILE_DATA.initials}
        </span>

        <div className={cn("w-px h-6", isDark ? "bg-white/10" : "bg-slate-200")} />

        <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
      </div>
    </motion.nav>
  );
};