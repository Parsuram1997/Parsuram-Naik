export interface HostingPlan {
  id: string;
  name: string;
  badge?: string;
  highlighted?: boolean;
  bestFor: string;
  description: string;
  features: string[];
  ctaLabel: string;
  referralUrl?: string;
}

export interface HostingBenefit {
  title: string;
  description: string;
  icon: "Zap" | "Globe" | "ShieldCheck" | "Headphones" | "LayoutDashboard" | "RefreshCw";
}

export interface HostingFAQ {
  question: string;
  answer: string;
}

export const hostingerConfig = {
  // Hostinger referral / affiliate link
  referralUrl: "https://www.hostinger.com/in?REFERRALCODE=16ZPARSURJ6G",

  // Optional: Add your Hostinger coupon code if you have one (leave empty to hide the coupon box)
  couponCode: "",
  discountHeadline: "Get Up to Extra Referral Discount",
  lastUpdatedLabel: "Recommended Hosting by Parsuram Naik",

  trustBadges: [
    "99.9% Uptime Guarantee",
    "Free Domain (Eligible Plans)",
    "Free SSL Certificate",
    "30-Day Money-Back Guarantee",
  ],

  benefits: [
    {
      title: "Blazing-Fast LiteSpeed Servers",
      description:
        "Modern NVMe SSD storage and LiteSpeed web servers keep your WordPress, portfolio, or business website loading quickly.",
      icon: "Zap",
    },
    {
      title: "Free Domain & Business Email",
      description:
        "Eligible plans include a free domain for the first year plus custom business email addresses to look professional from day one.",
      icon: "Globe",
    },
    {
      title: "Built-In Security & Free SSL",
      description:
        "Automatic SSL certificates, DDoS protection, malware scanning, and weekly or daily backups depending on your plan.",
      icon: "ShieldCheck",
    },
    {
      title: "Beginner-Friendly hPanel",
      description:
        "Install WordPress, connect domains, manage emails, and set up staging in a few clicks without touching complicated cPanel menus.",
      icon: "LayoutDashboard",
    },
    {
      title: "24/7 Live Chat Support",
      description:
        "Round-the-clock customer support helps you troubleshoot domain, DNS, migration, or website issues anytime.",
      icon: "Headphones",
    },
    {
      title: "Free Website Migration",
      description:
        "Already have a site somewhere else? Hostinger's team can help migrate your existing website at no extra cost.",
      icon: "RefreshCw",
    },
  ] as HostingBenefit[],

  plans: [
    {
      id: "single",
      name: "Single Web Hosting",
      bestFor: "First personal website or small project",
      description:
        "A simple, budget-friendly starting point if you only need to launch one lightweight website.",
      features: [
        "1 website",
        "Standard SSD storage",
        "Free SSL certificate",
        "Managed WordPress support",
        "Weekly backups",
        "1 email account",
      ],
      ctaLabel: "Check Single Plan Offer",
    },
    {
      id: "premium",
      name: "Premium Web Hosting",
      badge: "Most Popular",
      highlighted: true,
      bestFor: "Portfolios, blogs, creators & client sites",
      description:
        "Best value for most beginners and developers—includes a free domain on annual plans and room for multiple projects.",
      features: [
        "Multiple websites supported",
        "Faster NVMe/SSD storage",
        "Free domain (1st year on eligible plans)",
        "Unlimited free SSL certificates",
        "Free business email accounts",
        "Weekly backups & easy staging",
      ],
      ctaLabel: "Claim Best Value Deal",
    },
    {
      id: "business",
      name: "Business Web Hosting",
      badge: "Best Performance",
      bestFor: "Growing businesses, stores & high traffic",
      description:
        "Built for higher speed and heavier workloads with NVMe storage, daily backups, and built-in CDN support.",
      features: [
        "More websites & higher resources",
        "Faster NVMe storage",
        "Daily backups & free CDN",
        "Free domain & business email",
        "Enhanced WordPress & AI tools",
        "Priority performance for e-commerce",
      ],
      ctaLabel: "Check Business Plan Offer",
    },
  ] as HostingPlan[],

  steps: [
    {
      step: "01",
      title: "Open My Referral Link",
      description:
        "Click any button on this page to go directly to Hostinger's official website with my referral offer attached.",
    },
    {
      step: "02",
      title: "Choose Your Plan & Duration",
      description:
        "Pick the hosting plan that fits your goal. Longer billing cycles usually unlock the lowest monthly rate and free domain.",
    },
    {
      step: "03",
      title: "Launch Your Website",
      description:
        "Complete checkout, claim your free domain & SSL inside hPanel, and install WordPress or upload your site in minutes.",
    },
  ],

  faqs: [
    {
      question: "Do I pay extra if I buy through your Hostinger link?",
      answer:
        "No, never. You pay the same price (or get an extra referral discount when available). Hostinger shares a small commission with me from their end, which helps support my free tutorials and projects.",
    },
    {
      question: "Which Hostinger plan should a beginner choose?",
      answer:
        "For most students, freelancers, and portfolio or blog creators, the Premium Web Hosting plan is the sweet spot because it supports multiple websites and includes a free domain on eligible annual plans.",
    },
    {
      question: "Why aren't exact prices listed here?",
      answer:
        "Hostinger updates seasonal offers, taxes, and billing-cycle discounts frequently across regions (India/global). Clicking through lets you see the exact live pricing and best active discount for your country.",
    },
    {
      question: "Is there a money-back guarantee?",
      answer:
        "Yes, Hostinger offers a 30-day money-back guarantee on standard hosting plans (check Hostinger's refund terms at checkout for domain registrations and add-ons).",
    },
    {
      question: "Can I host WordPress, portfolios, and multiple client sites?",
      answer:
        "Yes. You can easily install WordPress in one click, host static sites/landing pages, or manage multiple client projects from a single hPanel dashboard on multi-site plans.",
    },
  ] as HostingFAQ[],
};
