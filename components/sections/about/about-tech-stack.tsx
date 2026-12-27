"use client";

import { motion } from "framer-motion";
import { 
  SiAndroidstudio, 
  SiKotlin, 
  SiFirebase, 
  SiReact, 
  SiNextdotjs,
  SiFigma,
  SiGoogleplay
} from "@/components/ui/brand-icons";
import { FaJava, FaGithub } from "@/components/ui/brand-icons";
import { VscVscode } from "@/components/ui/brand-icons";

interface TechItem {
  name: string;
  icon: string;
}

const IconMap: Record<string, React.ElementType> = {
  android: SiAndroidstudio,
  kotlin: SiKotlin,
  java: FaJava,
  firebase: SiFirebase,
  react: SiReact,
  nextjs: SiNextdotjs,
  github: FaGithub,
  vscode: VscVscode,
  figma: SiFigma,
  playstore: SiGoogleplay,
};

const BrandColors: Record<string, string> = {
  android: "text-[#3DDC84]",     // Android Studio Green
  kotlin: "text-[#A97BFF]",      // Kotlin Purple/Indigo
  java: "text-[#F89820]",        // Java Orange
  firebase: "text-[#FFCA28]",    // Firebase Amber/Yellow
  react: "text-[#61DAFB]",       // React Cyan
  nextjs: "text-foreground",     // Next.js White
  github: "text-foreground",     // GitHub White
  vscode: "text-[#007ACC]",      // VS Code Blue
  figma: "text-[#F24E1E]",       // Figma Coral/Red
  playstore: "text-[#00C853]",   // Google Play Green
};

export function AboutTechStack({ data }: { data: TechItem[] }) {
  return (
    <div className="mb-16">
      <h4 className="text-xl font-heading font-bold mb-6 text-foreground">Tech Stack</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-3">
        {data.map((tech, idx) => {
          const Icon = IconMap[tech.icon] || FaGithub;
          const colorClass = BrandColors[tech.icon] || "text-primary-blue";

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="group glass w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 dark:border-white/10 flex items-center gap-2.5 sm:gap-3 cursor-default hover:border-primary-blue/40 dark:hover:border-white/30 transition-all shadow-sm hover:shadow-lg min-w-0"
            >
              <Icon className={`text-xl sm:text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110 ${colorClass}`} />
              <span className="text-xs sm:text-sm font-bold text-foreground tracking-wide truncate">{tech.name}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
