"use client";

import { motion } from "framer-motion";
import { Lightbulb, Award, Zap, BookOpen, Repeat, Users, LucideIcon } from "lucide-react";

interface EthicsItem {
  title: string;
  icon: string;
}

const IconMap: Record<string, LucideIcon> = {
  lightbulb: Lightbulb,
  award: Award,
  zap: Zap,
  "book-open": BookOpen,
  repeat: Repeat,
  users: Users,
};

export function AboutWorkEthics({ data }: { data: EthicsItem[] }) {
  return (
    <div className="mb-12 md:mb-16">
      <h4 className="text-xl font-heading font-bold mb-6 text-foreground">Work Ethics</h4>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4">
        {data.map((ethic, idx) => {
          const Icon = IconMap[ethic.icon] || Lightbulb;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass px-3 sm:px-4 py-2.5 sm:py-3.5 rounded-xl border border-slate-200 dark:border-white/10 flex items-center gap-2.5 sm:gap-3 min-w-0 overflow-hidden hover:border-primary-green/30 hover:shadow-soft transition-all"
            >
              <div className="p-1.5 sm:p-2 rounded-lg bg-slate-900/5 dark:bg-white/5 border border-slate-200 dark:border-white/10 shrink-0">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary-green" />
              </div>
              <span className="text-xs sm:text-sm leading-tight font-semibold text-foreground/90 min-w-0 break-words">
                {ethic.title}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
