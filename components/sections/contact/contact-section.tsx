"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { GradientText } from "@/components/ui/gradient-text";
import { AvailabilityBadge } from "./availability-badge";
import { ContactCard } from "./contact-card";
import { ContactForm } from "./contact-form";
import { SocialGrid } from "./social-grid";
import { QuickActions } from "./quick-actions";
import { LocationMap } from "./location-map";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-10 md:py-16 overflow-hidden dark:bg-black/40 bg-slate-100/70 border-y dark:border-white/5 border-slate-200">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-primary-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] bg-primary-green/5 rounded-full blur-3xl" />
      </div>
      
      <Container className="relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-[700px] mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 text-xs font-semibold text-primary-green tracking-wider uppercase mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary-green animate-pulse" />
            📬 Contact
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-heading font-bold mb-6 text-foreground leading-tight"
          >
            Let's Build Something <br />
            <GradientText>Amazing Together</GradientText>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground mb-10"
          >
            Have a project idea, collaboration opportunity or simply want to say hello? I'd love to hear from you.
          </motion.p>
          
          <AvailabilityBadge />
        </div>

        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <ContactCard />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <ContactForm />
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-center font-heading text-2xl font-bold mb-10">Quick Actions</h3>
          <QuickActions />
        </div>

        {/* Social & Map Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border-t border-white/10 pt-16">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left min-w-0">
            <h3 className="text-2xl font-bold mb-4">Connect Around the Web</h3>
            <p className="text-muted-foreground mb-8 max-w-md">Follow my journey across multiple platforms, explore open-source code, and watch educational tech videos.</p>
            <SocialGrid />
          </div>
          
          {/* Location Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <LocationMap />
          </motion.div>
        </div>

      </Container>
    </section>
  );
}
