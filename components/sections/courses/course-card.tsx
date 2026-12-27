"use client";

import { motion } from "framer-motion";
import { CourseData } from "@/config/courses";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Clock, Globe, Users, Star, BookOpen, Lock, PlayCircle, FolderCode, Bell } from "lucide-react";

export function CourseCard({ course, index }: { course: CourseData; index: number }) {
  
  const getBadgeColor = (status: string) => {
    switch (status) {
      case "Free": return "bg-green-500/20 text-green-400 border-green-500/50";
      case "Premium": return "bg-primary-blue/20 text-primary-blue border-primary-blue/50";
      case "Coming Soon": return "bg-orange-500/20 text-orange-400 border-orange-500/50";
      default: return "bg-slate-200/80 dark:bg-white/10 text-foreground border-slate-300 dark:border-white/20";
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Beginner": return "text-emerald-400";
      case "Intermediate": return "text-yellow-400";
      case "Advanced": return "text-red-400";
      case "All Levels": return "text-primary-blue";
      default: return "text-white";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "150px" }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.2) }}
      className="h-full"
    >
      <GlassCard className="p-0 overflow-hidden border-white/5 hover:border-primary-blue/30 transition-all duration-500 h-full flex flex-col group hover:-translate-y-2">
        {/* Thumbnail */}
        <div className="relative h-36 sm:h-48 md:h-56 w-full overflow-hidden shrink-0">
          <img 
            src={course.thumbnailUrl} 
            alt={course.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" decoding="async" />
          {/* Status Badge */}
          <div className={`absolute top-2.5 left-2.5 sm:top-4 sm:left-4 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest border backdrop-blur-md ${getBadgeColor(course.status)}`}>
            {course.status}
          </div>
          {/* Price Overlay if Premium */}
          {course.status === "Premium" && course.price && (
            <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 px-2.5 sm:px-3 py-0.5 sm:py-1 bg-black/80 rounded-full text-xs sm:text-sm font-bold text-white border border-white/20 backdrop-blur-md">
              ${course.price}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 flex flex-col flex-grow">
          <div className="flex items-center justify-between mb-1.5 sm:mb-3 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="text-primary-green">{course.category}</span>
            <span className={getDifficultyColor(course.difficulty)}>{course.difficulty}</span>
          </div>

          <h3 className="text-base sm:text-xl leading-snug font-bold text-foreground mb-1.5 sm:mb-3 group-hover:text-primary-blue transition-colors line-clamp-2">
            {course.title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-6 line-clamp-2">
            {course.description}
          </p>

          {/* Key Meta */}
          <div className="grid grid-cols-2 gap-y-1.5 sm:gap-y-3 gap-x-2 text-[11px] sm:text-xs text-muted-foreground font-medium mb-3.5 sm:mb-6 mt-auto border-t border-b border-slate-200 dark:border-white/5 py-2.5 sm:py-4">
            <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 shrink-0" /> {course.duration}</div>
            <div className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 shrink-0" /> {course.language}</div>
            <div className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5 shrink-0" /> {course.lessons} Lessons</div>
            <div className="flex items-center gap-1.5"><FolderCode className="w-3.5 h-3.5 shrink-0" /> {course.projects} Projects</div>
            {course.status !== "Coming Soon" && (
              <>
                <div className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 shrink-0" /> {course.students.toLocaleString()} Students</div>
                <div className="flex items-center gap-1.5 text-yellow-500"><Star className="w-3.5 h-3.5 fill-current shrink-0" /> {course.rating}</div>
              </>
            )}
          </div>

          {/* Action Button */}
          <Button 
            className={`w-full h-9 sm:h-11 text-xs sm:text-sm rounded-full group/btn font-bold transition-all border-0 text-white ${
              course.status === "Coming Soon" ? "bg-gradient-to-r from-orange-500 to-amber-500 shadow-[0_0_20px_rgba(249,115,22,0.25)] hover:shadow-[0_0_25px_rgba(249,115,22,0.45)] hover:opacity-95" : 
              course.status === "Free" ? "bg-none bg-primary-green hover:bg-primary-green/90" : 
              "bg-gradient-to-r from-primary-blue to-primary-green hover:opacity-95"
            }`}
          >
            {course.status === "Free" && <><PlayCircle className="w-4 h-4 mr-2" /> Start Learning</>}
            {course.status === "Premium" && <><Lock className="w-4 h-4 mr-2" /> Enroll Now</>}
            {course.status === "Coming Soon" && <><Bell className="w-4 h-4 mr-2" /> Notify Me</>}
          </Button>
        </div>
      </GlassCard>
    </motion.div>
  );
}
