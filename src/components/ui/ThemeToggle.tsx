import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ANIMATION_VARIANTS } from '@/lib/animations';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

export const ThemeToggle = ({ isDark, onToggle }: ThemeToggleProps) => {
  return (
    <motion.button
      onClick={onToggle}
      className={cn(
        "relative w-14 h-14 rounded-full flex items-center justify-center",
        "backdrop-blur-xl border transition-colors duration-300",
        isDark 
          ? "bg-neutral-900/80 border-white/10 hover:border-white/20" 
          : "bg-white/80 border-stone-200 hover:border-stone-300"
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait">
        {isDark ? (
          <motion.div
            key="moon"
            {...ANIMATION_VARIANTS.iconRotate.moon}
            transition={{ duration: 0.2 }}
          >
            <Moon className="w-5 h-5 text-amber-400" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            {...ANIMATION_VARIANTS.iconRotate.sun}
            transition={{ duration: 0.2 }}
          >
            <Sun className="w-5 h-5 text-amber-600" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};