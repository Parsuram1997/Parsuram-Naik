"use client";

import { motion, useMotionValue, useSpring, useTransform, Variants } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { AnimatedName } from "@/components/ui/animated-name";
import { GradientText } from "@/components/ui/gradient-text";
import { SocialIcon } from "@/components/ui/social-icon";
import { HeroIllustration } from "./hero-illustration";
import { HeroStats } from "./hero-stats";

import { FaYoutube, FaInstagram, FaFacebookF, FaGithub, FaLinkedinIn } from "@/components/ui/brand-icons";
import { Mail, ArrowRight, ChevronDown, Download } from "lucide-react";
import { useResumeModal } from "@/components/providers/resume-provider";

// Stagger variant for the left content
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function HeroSection() {
  const { openResumeModal } = useResumeModal();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { stiffness: 50, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax for background orbs
  const bgX = useTransform(smoothX, [-1, 1], [-20, 20]);
  const bgY = useTransform(smoothY, [-1, 1], [-20, 20]);

  let ticking = false;
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ticking) {
      const clientX = e.clientX;
      const clientY = e.clientY;
      window.requestAnimationFrame(() => {
        const x = (clientX / window.innerWidth) * 2 - 1;
        const y = (clientY / window.innerHeight) * 2 - 1;
        mouseX.set(x);
        mouseY.set(y);
        ticking = false;
      });
      ticking = true;
    }
  };

  const scrollToNext = () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section 
      id="home"
      className="relative min-h-[100dvh] pt-[72px] sm:pt-[84px] pb-8 lg:pb-12 overflow-x-clip flex flex-col justify-center"
      onMouseMove={handleMouseMove}
    >
      {/* --- Premium Background --- */}
      {/* Base Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-30"></div>
      
      {/* Soft Vignette Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--background),0.4)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] -z-10 mix-blend-multiply dark:mix-blend-overlay" />
      
      {/* Tiny Glowing Particles (Lightweight CSS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-20">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-white/20 blur-[1px]"
            style={{
              top: `${(i * 23 + 10) % 80}%`,
              left: `${(i * 31 + 15) % 85}%`,
            }}
          />
        ))}
      </div>
      
      {/* Static GPU Background Glows */}
      <div className="absolute top-0 left-[-10%] w-[50%] h-[50%] pointer-events-none -z-20 flex items-center justify-center">
        <div className="w-full h-full bg-primary-blue/10 rounded-full blur-3xl transform-gpu" />
      </div>
      
      <div className="absolute bottom-0 right-[-10%] w-[50%] h-[50%] pointer-events-none -z-20 flex items-center justify-center">
        <div className="w-full h-full bg-primary-green/10 rounded-full blur-3xl transform-gpu" />
      </div>
      {/* ------------------------- */}

      <Container className="relative z-10 flex flex-col flex-1 justify-center mt-4 md:mt-16 lg:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          
          {/* LEFT SIDE: Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start min-w-0 order-2 lg:order-1 mt-4 lg:mt-0"
          >
            <motion.h1 variants={itemVariants} className="w-full font-heading text-[1.65rem] min-[390px]:text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] mb-6 text-foreground tracking-tight break-words">
              <AnimatedName />
              <span className="block h-3 sm:h-4"></span>
              <GradientText>Android Developer.</GradientText>
              <br />
              <GradientText>AI Builder.</GradientText>
              <br />
              <GradientText>Computer Educator.</GradientText>
              <span className="block h-3 sm:h-4"></span>
              <span className="text-xl min-[390px]:text-2xl sm:text-4xl text-foreground/90">Building Apps that solve real-world problems.</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="w-full text-base sm:text-lg md:text-xl text-muted-foreground max-w-[600px] mb-8 sm:mb-10 leading-relaxed font-medium"
            >
              I design and build modern Android applications, intelligent web platforms and educational content that help thousands of people learn technology, manage money smarter and build digital products.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 w-full sm:w-auto mb-12">
              <Button size="lg" className="rounded-full w-full sm:w-auto group cursor-pointer" onClick={() => {
                const el = document.getElementById('apps');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                  window.history.pushState(null, '', '#apps');
                } else {
                  window.location.href = '/#apps';
                }
              }}>
                Explore My Apps
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full w-full sm:w-auto hover:bg-foreground hover:text-background transition-colors group" onClick={() => window.open('https://www.youtube.com/@me.parsuramnaik', '_blank')}>
                <FaYoutube className="mr-2 h-5 w-5 text-red-500 group-hover:text-background transition-colors" />
                Visit YouTube
              </Button>
              <Button size="lg" variant="outline" className="rounded-full w-full sm:w-auto hover:bg-foreground hover:text-background transition-colors group cursor-pointer" onClick={openResumeModal}>
                <Download className="mr-2 h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
                Download Resume
              </Button>
            </motion.div>

            {/* Trust Text */}
            <motion.p 
              variants={itemVariants}
              className="text-sm text-muted-foreground/80 font-medium mb-12 flex items-center gap-2"
            >
              <span className="flex items-center text-yellow-500">
                ★★★★★
              </span>
              Trusted by thousands of learners and app users.
            </motion.p>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="w-full sm:w-auto flex flex-nowrap sm:flex-wrap items-center justify-between sm:justify-start gap-2 sm:gap-3 md:gap-4">
              <SocialIcon title="YouTube" href="https://www.youtube.com/@me.parsuramnaik" icon={<FaYoutube className="h-5 w-5 hover:text-red-500 transition-colors" />} />
              <SocialIcon title="Instagram" href="https://www.instagram.com/instantaiupdate/" icon={<FaInstagram className="h-5 w-5 hover:text-pink-500 transition-colors" />} />
              <SocialIcon title="Facebook" href="https://www.facebook.com/profile.php?id=61575542696446" icon={<FaFacebookF className="h-5 w-5 hover:text-blue-500 transition-colors" />} />
              <SocialIcon title="GitHub" href="https://github.com/Parsuram1997/Parsuram-Naik" icon={<FaGithub className="h-5 w-5 hover:text-foreground transition-colors" />} />
              <SocialIcon title="LinkedIn" href="https://linkedin.com" icon={<FaLinkedinIn className="h-5 w-5 hover:text-blue-400 transition-colors" />} />
              <SocialIcon title="Email" href="mailto:business@parsuramnaik.in" icon={<Mail className="h-5 w-5 hover:text-primary-green transition-colors" />} />
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE: Illustration */}
          <div className="w-full min-w-0 order-1 lg:order-2 flex justify-center mt-0 lg:mt-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="w-full max-w-[420px] sm:max-w-[500px] lg:max-w-none"
            >
              <HeroIllustration mouseX={smoothX} mouseY={smoothY} />
            </motion.div>
          </div>

        </div>

        {/* BELOW HERO: Stats */}
        <HeroStats />

        {/* Scroll Indicator (normal flow — never overlaps stats cards) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-8 sm:mt-10 mx-auto flex flex-col items-center gap-1.5 cursor-pointer z-20 text-muted-foreground hover:text-foreground transition-colors w-fit"
          onClick={scrollToNext}
        >
          <span className="text-xs font-semibold tracking-widest uppercase">Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
        
      </Container>
      
    </section>
  );
}
