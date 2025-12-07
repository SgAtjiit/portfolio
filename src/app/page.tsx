'use client';

import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { useScrollVisibility } from '@/hooks/useScrollVisibility';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { PROJECTS_DATA } from '@/data/portfolio';

export default function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [filter, setFilter] = useState('All');
  const isNavVisible = useScrollVisibility();

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter(p => p.category === filter);
  }, [filter]);

  return (
    <div className={cn(
      "min-h-screen transition-colors duration-500 relative font-sans",
      isDark ? "bg-[#0a0a0a] text-white" : "bg-stone-50 text-slate-900"
    )}>
      {/* Background Grid Pattern */}
      <div className={cn(
        "fixed inset-0 pointer-events-none transition-opacity duration-500",
        isDark ? "opacity-[0.15]" : "opacity-[0.4]"
      )}>
        <div className="bg-grid-pattern w-full h-full" />
      </div>

      <Navbar
        isDark={isDark}
        isVisible={isNavVisible}
        onThemeToggle={() => setIsDark(!isDark)}
      />

      <main className="relative z-10">
        <HeroSection isDark={isDark} />

        <ProjectsSection
          isDark={isDark}
          filter={filter}
          onFilterChange={setFilter}
          filteredProjects={filteredProjects}
        />
      </main>

      <Footer isDark={isDark} />
    </div>
  );
}