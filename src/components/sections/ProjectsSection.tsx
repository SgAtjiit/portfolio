import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { FilterButton } from '@/components/ui/FilterButton';
import { ProjectCard } from '@/components/ProjectCard';
import { CATEGORIES, Project, Category } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface ProjectsSectionProps {
  isDark: boolean;
  filter: string;
  onFilterChange: (category: string) => void;
  filteredProjects: Project[];
}

export const ProjectsSection = ({
  isDark,
  filter,
  onFilterChange,
  filteredProjects
}: ProjectsSectionProps) => {
  return (
    <section id="work" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className={cn(
            "text-4xl md:text-5xl font-bold mb-4 tracking-tight",
            isDark ? "text-white" : "text-slate-900"
          )}>
            Featured Work
          </h2>
          <p className={cn(
            "text-lg max-w-2xl mx-auto",
            isDark ? "text-neutral-400" : "text-slate-600"
          )}>
            A collection of projects that showcase my skills and passion
          </p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <FilterButton
                category={cat}
                isActive={filter === cat}
                onClick={() => onFilterChange(cat)}
                isDark={isDark}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Project Grid with smooth layout animations */}
        <LayoutGroup>
          <motion.div
            layout
            transition={{
              layout: {
                type: "spring",
                stiffness: 300,
                damping: 30
              }
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                      delay: index * 0.05
                    }
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    transition: { duration: 0.2, ease: "easeOut" }
                  }}
                  transition={{
                    layout: {
                      type: "spring",
                      stiffness: 300,
                      damping: 30
                    }
                  }}
                  className={cn(
                    project.featured ? "md:col-span-2" : "md:col-span-1"
                  )}
                >
                  <ProjectCard
                    project={project}
                    isDark={isDark}
                    index={index}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
};