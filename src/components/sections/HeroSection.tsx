import { motion } from 'framer-motion';
import Image from 'next/image';
import { SocialLink } from '@/components/ui/SocialLink';
import { PROFILE_DATA } from '@/data/portfolio';
import { cn } from '@/lib/utils';

interface HeroSectionProps {
  isDark: boolean;
}

export const HeroSection = ({ isDark }: HeroSectionProps) => {
  return (
    <section className="relative pt-40 pb-20 px-4 min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Animated Background Blobs */}
      <div className={cn(
        "absolute inset-0 overflow-hidden pointer-events-none transition-opacity duration-500",
        isDark ? "opacity-30" : "opacity-20"
      )}>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          {/* Profile Image */}
          <div className="profile-image-wrapper">
            <div className={cn(
              "profile-image-inner",
              isDark ? "bg-neutral-950" : "bg-white"
            )}>
              <Image
                src={PROFILE_DATA.profileImage}
                alt={PROFILE_DATA.name}
                width={160}
                height={160}
                priority
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Name */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter">
            <span className={cn(isDark ? "text-white" : "text-slate-900")}>
              Hello, I'm{" "}
            </span>
            <span className={cn(
              "inline-block bg-clip-text text-transparent bg-gradient-to-r bg-300% animate-gradient",
              isDark
                ? "from-white via-violet-200 to-white"
                : "from-violet-600 via-purple-600 to-indigo-600"
            )}>
              {PROFILE_DATA.name}
            </span>
          </h1>

          {/* Tagline */}
          <p className={cn(
            "text-xl md:text-2xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed",
            isDark ? "text-neutral-400" : "text-slate-600"
          )}>
            {PROFILE_DATA.tagline}
          </p>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-6"
        >
          {PROFILE_DATA.socials.map((social, i) => (
            <SocialLink key={i} social={social} isDark={isDark} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};