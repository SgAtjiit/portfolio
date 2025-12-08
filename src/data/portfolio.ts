import { Linkedin, Github, Mail, Code2, FileText, LucideIcon } from 'lucide-react';

// ==================== TYPES ====================
export interface SocialLink {
  icon: LucideIcon;
  href: string;
  label: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tech: string[];
  featured?: boolean;
  gradient: string;
  link: string;
}

export interface ProfileData {
  name: string;
  tagline: string;
  email: string;
  initials: string;
  profileImage: string;
  socials: SocialLink[];
}

// ==================== PROFILE DATA ====================
export const PROFILE_DATA: ProfileData = {
  name: "Shrish Gupta",
  tagline: "Architecting Systems. Crafting Intelligence.",
  email: "shrishpankajguptadbd6@gmail.com",
  initials: "SG",
  profileImage: "/profile.jpg", // Your image in public folder
  socials: [
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/shrish-gupta-94711b280",
      label: "LinkedIn"
    },
    {
      icon: Github,
      href: "https://github.com/SgAtjiit",
      label: "GitHub"
    },
    {
      icon: Code2,
      href: "https://leetcode.com/u/Shrish_Gupta/",
      label: "LeetCode"
    },
    {
      icon: FileText,
      href: "https://drive.google.com/file/d/1hMXypz8c4N327Lr5b_Cb_qMdMWby80zx/view?usp=sharing",
      label: "Resume"
    },
    {
      icon: Mail,
      href: "mailto:shrishpankajguptadbd6@gmail.com",
      label: "Email"
    }
  ]
};

// ==================== PROJECTS DATA ====================
export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "Synapse",
    description: "Real-time collaboration platform with Docs, Chat, and AI assistance.",
    category: "Full Stack",
    tech: ["MERN", "Socket.io", "Gemini AI"],
    featured: false,
    gradient: "from-violet-500 to-purple-600",
    link: "https://synapse.shrish.in.net/"
  },
  {
    id: 2,
    title: "HateShield-bn",
    description: "Bilingual hate speech detection from text,link and doc for safer online communities.",
    category: "Full Stack",
    tech: ["ML", "React", "Beautiful Soup", "Python", "NLP", "BERT", "FastApi"],
    gradient: "from-orange-500 to-red-600",
    link: "https://hateshieldbn.shrish.in.net/"
  },
  {
    id: 3,
    title: "ScholarSync",
    description: "Google Classroom integration with AI-powered App for intelligent study assistance for all your assignments.",
    category: "Full Stack",
    tech: ["MERN", "Gemini", "Google Classroom API"],
    featured: false,
    gradient: "from-emerald-500 to-teal-600",
    link: "https://scholarsync.shrish.in.net/"
  },
  {
    id: 4,
    title: "QuickShow",
    description: "Modern movie booking platform with seamless Stripe payments.",
    category: "Full Stack",
    tech: ["MERN", "Clerk", "Stripe", "Inngest"],
    gradient: "from-rose-500 to-pink-600",
    link: "https://quickshow.shrish.in.net/"
  },

  {
    id: 5,
    title: "Quizzo",
    description: "Instant AI-powered quiz generator from any title.",
    category: "Frontend",
    tech: ["Gemini", "React"],
    gradient: "from-lime-500 to-green-600",
    link: "https://quizzo.shrish.in.net/"
  },
  {
    id: 6,
    title: "Depression Detection AI using Text and Audio",
    description: "Multi-modal mental health analysis using advanced ML models for audio and text.",
    category: "AI/ML",
    tech: ["ML", "Python", "FastAPI", "React", "TypeScript"],
    featured: false,
    gradient: "from-blue-500 to-cyan-600",
    link: "#"
  },
  {
    id: 7,
    title: "VibePlayer",
    description: "Music Streaming Platform with YouTube Audio integration and playlist management.",
    category: "Frontend",
    tech: ["React", "YouTube API", "Tailwind", "Firebase"],
    gradient: "from-green-500 to-emerald-600",
    link: "https://vibe-player-gamma.vercel.app/"
  },


  {
    id: 8,
    title: "PlayListify",
    description: "Bulk Spotify playlist management and organization tool.",
    category: "Frontend",
    tech: ["React", "Spotify API", "OAuth", "Tailwind css"],
    gradient: "from-fuchsia-500 to-pink-600",
    link: "https://playlistify.shrish.in.net/"
  },

  {
    id: 9,
    title: "Planno",
    description: "AI-powered travel planner with Google Maps integration.",
    category: "Frontend",
    tech: ["React", "Gemini"],
    gradient: "from-amber-500 to-yellow-600",
    link: "https://planno-ai-travel-planner.vercel.app/"
  },
  {
    id: 10,
    title: "Billing System",
    description: "Professional retail billing application with inventory management.",
    category: "Systems",
    tech: ["Java", "Swing", "SOLID", "OOPS"],
    gradient: "from-slate-500 to-gray-600",
    link: "https://github.com/SgAtjiit/Online-Billing-and-Inventory-Management-System"
  },
  {
    id: 11,
    title: "CPU Scheduling Algorithm Visualiser",
    description: "Interactive CPU Scheduling Simulator with visual algorithm comparison.",
    category: "Systems",
    tech: ["Javascript", "Operating System"],
    gradient: "from-indigo-500 to-purple-600",
    link: "https://github.com/SgAtjiit/CPU-Scheduling-Simulator/"
  },
  {
    id: 12,
    title: "Sorting Visualizer",
    description: "Real-time sorting algorithm visualization with SFML graphics.",
    category: "Systems",
    tech: ["C++", "SFML", "Data Structures and Algorithms"],
    gradient: "from-cyan-500 to-blue-600",
    link: "https://github.com/SgAtjiit/Sorting-Visualizer"
  },
];

// ==================== CATEGORIES ====================
export const CATEGORIES = ['All', 'Full Stack', 'AI/ML', 'Frontend', 'Systems'] as const;

export type Category = typeof CATEGORIES[number];