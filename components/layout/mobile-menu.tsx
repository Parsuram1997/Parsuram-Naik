"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  X,
  Home,
  User,
  Smartphone,
  Globe,
  GraduationCap,
  BookOpen,
  Mail,
  ChevronRight,
  Search,
  Server,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SocialIcon } from "@/components/ui/social-icon";
import { Button } from "@/components/ui/button";
import { FaYoutube, FaInstagram, FaGithub, FaLinkedinIn, FiYoutube } from "@/components/ui/brand-icons";
import { useConnect } from "@/components/providers/connect-provider";
import { useSearch } from "@/components/providers/search-provider";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
}

const iconByName: Record<string, React.ElementType> = {
  Home,
  About: User,
  Apps: Smartphone,
  Websites: Globe,
  Courses: GraduationCap,
  YouTube: FiYoutube,
  Blog: BookOpen,
  Contact: Mail,
};

export function MobileMenu({ isOpen, onClose, navLinks }: MobileMenuProps) {
  const { openConnect } = useConnect();
  const { openSearch } = useSearch();

  // Lock body scroll and close on Escape
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    onClose();
    const isHomePage = window.location.pathname === "/";

    if (href === "/") {
      if (isHomePage) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.pushState(null, "", "/");
      }
      return;
    }

    if (href.startsWith("#") && isHomePage) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top: y, behavior: "smooth" });
        window.history.pushState(null, "", href);
      }
    }
  };

  const handleConnect = () => {
    onClose();
    openConnect();
  };

  const handleSearch = () => {
    onClose();
    openSearch();
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
      />

      {/* Slide-out Drawer */}
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 260 }}
        className="fixed top-0 right-0 z-[70] w-[74vw] max-w-[268px] h-[100dvh] bg-background border-l border-white/10 shadow-2xl flex flex-col lg:hidden"
      >
        {/* Sticky Drawer Header */}
        <div className="h-12 px-3 flex items-center justify-between gap-2 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-primary-blue to-primary-green p-0.5 shrink-0 overflow-hidden border border-white/20">
              <img
                src="/parsuram.png"
                alt="Parsuram Naik"
                className="w-full h-full object-cover object-top rounded-[4px]"
              />
            </div>
            <span className="font-heading font-bold text-xs tracking-tight whitespace-nowrap truncate text-foreground">
              PARSURAM <span className="text-primary-blue">NAIK</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="w-7 h-7 rounded-md glass border border-white/10 flex items-center justify-center text-foreground hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-2 space-y-2.5">
          <div>
            <p className="px-2 mb-1 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
              Navigation
            </p>
            <div className="flex flex-col gap-0.5">
              {navLinks.map((link) => {
                const Icon = iconByName[link.name] || ChevronRight;
                const resolvedHref = link.href.startsWith("#") ? `/${link.href}` : link.href;
                return (
                  <Link
                    key={link.name}
                    href={resolvedHref}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="group flex items-center justify-between px-2 py-1.5 rounded-md text-[13px] font-semibold text-foreground/90 hover:text-foreground hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-primary-blue group-hover:text-primary-green group-hover:border-primary-blue/30 transition-colors shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate leading-tight">{link.name}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Featured Link */}
          <div>
            <p className="px-2 mb-1 text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
              Featured
            </p>
            <Link
              href="/hostinger"
              onClick={onClose}
              className="group flex items-center justify-between px-2 py-1.5 rounded-md text-[13px] font-semibold bg-purple-500/10 border border-purple-500/25 hover:border-purple-400/50 transition-all"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-6 h-6 rounded-md bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                  <Server className="w-3.5 h-3.5" />
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="text-foreground truncate leading-tight">Hostinger Deal</span>
                  <span className="text-[9px] text-purple-300 font-medium leading-tight">
                    Recommended Hosting
                  </span>
                </span>
              </span>
              <span className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30 shrink-0">
                Offer
              </span>
            </Link>
          </div>
        </nav>

        {/* Pinned Drawer Footer */}
        <div className="px-3 py-2.5 border-t border-white/10 bg-background/95 space-y-2 shrink-0">
          {/* Quick Utilities Row */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleSearch}
              className="flex-1 h-8 px-2.5 rounded-md glass border border-white/10 flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span>Search...</span>
            </button>
            <ThemeToggle />
          </div>

          {/* Primary CTA */}
          <Button className="w-full h-8 rounded-full text-xs font-semibold" onClick={handleConnect}>
            Let&apos;s Connect
          </Button>

          {/* Social Row */}
          <div className="flex items-center justify-between gap-1.5 pt-0.5">
            <SocialIcon
              title="YouTube"
              href="https://www.youtube.com/@me.parsuramnaik"
              icon={<FaYoutube className="h-3.5 w-3.5" />}
              className="w-8 h-8 rounded-md"
            />
            <SocialIcon
              title="Instagram"
              href="https://www.instagram.com/instantaiupdate/"
              icon={<FaInstagram className="h-3.5 w-3.5" />}
              className="w-8 h-8 rounded-md"
            />
            <SocialIcon
              title="GitHub"
              href="https://github.com/Parsuram1997/Parsuram-Naik"
              icon={<FaGithub className="h-3.5 w-3.5" />}
              className="w-8 h-8 rounded-md"
            />
            <SocialIcon
              title="LinkedIn"
              href="https://linkedin.com"
              icon={<FaLinkedinIn className="h-3.5 w-3.5" />}
              className="w-8 h-8 rounded-md"
            />
          </div>
        </div>
      </motion.aside>
    </>
  );
}
