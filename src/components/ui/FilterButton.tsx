import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface FilterButtonProps {
  category: string;
  isActive: boolean;
  onClick: () => void;
  isDark: boolean;
}

export const FilterButton = ({
  category,
  isActive,
  onClick,
  isDark
}: FilterButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative border",
        isActive
          ? isDark
            ? "bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]"
            : "bg-black text-white border-black shadow-[0_0_15px_rgba(0,0,0,0.2)]"
          : isDark
            ? "bg-white/5 text-neutral-400 border-white/10 hover:border-white/30 hover:text-white"
            : "bg-black/5 text-slate-500 border-slate-200 hover:border-slate-400 hover:text-slate-900"
      )}
    >
      {category}
    </motion.button>
  );
};