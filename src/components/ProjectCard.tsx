import { motion } from 'framer-motion';
import { Code2, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Project } from '@/data/portfolio';

interface ProjectCardProps {
  project: Project;
  isDark: boolean;
  index: number;
}

export const ProjectCard = ({ project, isDark, index }: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      className={cn(
        "group relative rounded-3xl overflow-hidden h-full flex flex-col glass-card cursor-pointer",
        isDark ? "bg-neutral-900/40" : "bg-white/60"
      )}
    >
      {/* Gradient Blob Effect */}
      <div className={cn(
        "absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-all duration-700 ease-out pointer-events-none",
        `bg-gradient-to-br ${project.gradient}`
      )} />

      <div className="relative p-8 flex flex-col h-full z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <motion.div
            className={cn(
              "p-2.5 rounded-xl transition-colors duration-300",
              isDark ? "bg-white/5 group-hover:bg-white/10" : "bg-black/5 group-hover:bg-black/10"
            )}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Code2 className={cn("w-6 h-6", isDark ? "text-violet-300" : "text-violet-600")} />
          </motion.div>

          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 10 }}
            whileHover={{ scale: 1.1 }}
            className={cn(
              "p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100",
              isDark ? "text-white hover:bg-white/10" : "text-black hover:bg-black/5"
            )}
            style={{ opacity: 0 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ArrowUpRight className="w-5 h-5" />
          </motion.a>
        </div>

        {/* Content */}
        <div className="mb-auto">
          <h3 className={cn(
            "text-2xl font-bold mb-3 tracking-tight transition-colors duration-300",
            isDark
              ? "text-white group-hover:text-violet-300"
              : "text-slate-900 group-hover:text-violet-600"
          )}>
            {project.title}
          </h3>
          <p className={cn(
            "text-base leading-relaxed transition-colors duration-300",
            isDark ? "text-neutral-400" : "text-slate-600"
          )}>
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className={cn(
          "mt-8 pt-6 border-t flex flex-wrap gap-2",
          isDark ? "border-white/5" : "border-slate-100"
        )}>
          {project.tech.map((tech, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05, type: "spring", stiffness: 300 }}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all duration-300",
                isDark
                  ? "bg-white/5 text-violet-200 border border-white/5 hover:bg-violet-500/20 hover:border-violet-400/30"
                  : "bg-violet-50 text-violet-700 border border-violet-100 hover:bg-violet-100"
              )}
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};