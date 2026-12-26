"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  ExternalLink,
  Globe,
  Headphones,
  Info,
  LayoutDashboard,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { GradientText } from "@/components/ui/gradient-text";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { hostingerConfig, type HostingBenefit } from "@/config/hostinger";

const iconMap: Record<HostingBenefit["icon"], React.ElementType> = {
  Zap,
  Globe,
  ShieldCheck,
  Headphones,
  LayoutDashboard,
  RefreshCw,
};

export function HostingerPageClient() {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCopyCoupon = async () => {
    if (!hostingerConfig.couponCode) return;
    try {
      await navigator.clipboard.writeText(hostingerConfig.couponCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <main className="relative min-h-screen pt-20 sm:pt-24 pb-24 overflow-x-clip">
      {/* Subtle Ambient Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-20 pointer-events-none" />
      <div className="absolute top-12 left-[-10%] w-[45%] h-[40%] bg-purple-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute top-40 right-[-10%] w-[45%] h-[40%] bg-primary-blue/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <Container>
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        {/* HERO */}
        <section className="max-w-4xl mx-auto text-center mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/30 text-xs font-semibold tracking-wider uppercase text-purple-400 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {hostingerConfig.lastUpdatedLabel}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground mb-6 break-words"
          >
            Launch Your Website Fast with{" "}
            <span className="bg-gradient-to-r from-purple-400 via-primary-blue to-primary-green bg-clip-text text-transparent">
              Hostinger
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8"
          >
            Fast NVMe servers, free SSL, easy hPanel dashboard, and free domain on eligible plans.
            Use my referral link below to grab the latest active discount at no extra cost to you.
          </motion.p>

          {/* Optional Coupon Code Box */}
          {hostingerConfig.couponCode && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl glass border border-primary-green/30 mb-8"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Coupon:
              </span>
              <code className="font-mono font-bold text-primary-green tracking-wider text-sm sm:text-base">
                {hostingerConfig.couponCode}
              </code>
              <button
                type="button"
                onClick={handleCopyCoupon}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-primary-green/15 hover:bg-primary-green/25 text-primary-green text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </motion.div>
          )}

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <Button size="lg" asChild className="rounded-full w-full sm:w-auto px-8 group">
              <a
                href={hostingerConfig.referralUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
              >
                {hostingerConfig.discountHeadline}
                <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-full w-full sm:w-auto">
              <a href="#plans">
                Compare Plans
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-muted-foreground"
          >
            {hostingerConfig.trustBadges.map((badge) => (
              <span key={badge} className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-primary-green shrink-0" />
                {badge}
              </span>
            ))}
          </motion.div>
        </section>

        {/* PLANS */}
        <section id="plans" className="scroll-mt-24 mb-12 md:mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Which Plan Should <GradientText>You Choose?</GradientText>
            </h2>
            <p className="text-muted-foreground">
              Click any plan to view Hostinger&apos;s live regional pricing and apply the best active offer automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {hostingerConfig.plans.map((plan) => (
              <GlassCard
                key={plan.id}
                className={`relative p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  plan.highlighted
                    ? "border-primary-blue/50 shadow-[0_0_35px_rgba(37,99,235,0.18)] ring-1 ring-primary-blue/30"
                    : "border-white/10"
                }`}
              >
                {plan.badge && (
                  <span
                    className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                      plan.highlighted
                        ? "bg-gradient-to-r from-primary-blue to-primary-green text-white shadow-lg"
                        : "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="font-heading text-2xl font-bold text-foreground mt-2 mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-xs font-semibold text-primary-blue uppercase tracking-wider mb-4">
                    Best for: {plan.bestFor}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <Check className="w-4 h-4 text-primary-green shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  variant={plan.highlighted ? "default" : "outline"}
                  className="w-full rounded-full group"
                >
                  <a
                    href={plan.referralUrl || hostingerConfig.referralUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                  >
                    {plan.ctaLabel}
                    <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </Button>
              </GlassCard>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            Note: Exact pricing, taxes, and promotional discounts vary by region and billing term. Always verify live details on Hostinger&apos;s checkout page.
          </p>
        </section>

        {/* WHY HOSTINGER */}
        <section className="mb-12 md:mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why I Recommend <GradientText>Hostinger</GradientText>
            </h2>
            <p className="text-muted-foreground">
              Practical features that matter most when you are launching portfolios, blogs, or client websites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hostingerConfig.benefits.map((benefit) => {
              const Icon = iconMap[benefit.icon];
              return (
                <GlassCard
                  key={benefit.title}
                  className="p-6 hover:-translate-y-1 hover:border-primary-blue/40 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-blue/20 to-primary-green/20 border border-white/10 flex items-center justify-center text-primary-blue mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* 3-STEP GUIDE */}
        <section className="mb-12 md:mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              How to Claim <GradientText>the Best Offer</GradientText>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hostingerConfig.steps.map((item) => (
              <GlassCard key={item.step} className="p-7 relative overflow-hidden">
                <span className="font-mono text-4xl font-black text-primary-blue/20 block mb-3">
                  {item.step}
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="text-center mb-10">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Frequently Asked <GradientText>Questions</GradientText>
            </h2>
          </div>

          <div className="space-y-3">
            {hostingerConfig.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <GlassCard key={faq.question} className="p-0 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-heading font-semibold text-sm sm:text-base text-foreground">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-primary-blue" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-white/5 pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              );
            })}
          </div>
        </section>

        {/* AFFILIATE DISCLOSURE */}
        <div className="max-w-3xl mx-auto mb-16 p-5 rounded-2xl border border-amber-500/25 bg-amber-500/5 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Affiliate Disclosure:</strong> This page contains a
            Hostinger referral/affiliate link. If you purchase hosting through my link, I may earn a
            small commission at <strong className="text-foreground">no extra cost to you</strong>.
            This helps support my free educational tutorials, videos, and open projects. Thank you!
          </p>
        </div>

        {/* FINAL CTA */}
        <GlassCard className="p-8 sm:p-12 text-center border-primary-blue/30 bg-gradient-to-br from-purple-600/10 via-primary-blue/10 to-primary-green/10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Ready to Take Your Website Live?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Start with reliable hosting, free SSL, and beginner-friendly tools — and get the best
            live discount through my referral link.
          </p>
          <Button size="lg" asChild className="rounded-full w-full sm:w-auto px-6 sm:px-10 group">
            <a
              href={hostingerConfig.referralUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              Get Hostinger Now
              <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </Button>
        </GlassCard>
      </Container>
    </main>
  );
}
