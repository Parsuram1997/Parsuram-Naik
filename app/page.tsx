import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero/hero-section";

const AboutSection = dynamic(() => import("@/components/sections/about/about-section").then(m => m.AboutSection));
const AppsSection = dynamic(() => import("@/components/sections/apps/apps-section").then(m => m.AppsSection));
const WebsitesSection = dynamic(() => import("@/components/sections/websites/websites-section").then(m => m.WebsitesSection));
const SkillsSection = dynamic(() => import("@/components/sections/skills/skills-section").then(m => m.SkillsSection));
const JourneySection = dynamic(() => import("@/components/sections/journey/journey-section").then(m => m.JourneySection));
const YouTubeSection = dynamic(() => import("@/components/sections/youtube/youtube-section").then(m => m.YouTubeSection));
const AcademySection = dynamic(() => import("@/components/sections/courses/academy-section").then(m => m.AcademySection));
const BlogSection = dynamic(() => import("@/components/sections/blog/blog-section").then(m => m.BlogSection));
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials/testimonials-section").then(m => m.TestimonialsSection));
const FAQSection = dynamic(() => import("@/components/sections/faq/faq-section").then(m => m.FAQSection));
const ContactSection = dynamic(() => import("@/components/sections/contact/contact-section").then(m => m.ContactSection));

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-background relative selection:bg-primary-blue/30 selection:text-white">
      <HeroSection />
      <AboutSection />
      <AppsSection />
      <WebsitesSection />
      <SkillsSection />
      <JourneySection />
      <YouTubeSection />
      <AcademySection />
      <BlogSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
