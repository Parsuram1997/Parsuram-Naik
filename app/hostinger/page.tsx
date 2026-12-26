import type { Metadata } from "next";
import { HostingerPageClient } from "@/components/hostinger/hostinger-page-client";

export const metadata: Metadata = {
  title: "Hostinger Hosting Deal & Recommendation",
  description:
    "Get fast, reliable, and beginner-friendly web hosting with Hostinger using Parsuram Naik's referral link. Compare plans and claim the latest active discount.",
  openGraph: {
    title: "Best Hostinger Hosting Deal | Parsuram Naik",
    description:
      "Launch your portfolio, blog, or business website with Hostinger. Compare recommended plans and grab the latest referral offer.",
    url: "https://parsuramnaik.com/hostinger",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Hostinger Hosting Deal | Parsuram Naik",
    description:
      "Launch your website fast with Hostinger. Use my referral link for the latest discount.",
  },
  alternates: {
    canonical: "/hostinger",
  },
};

export default function HostingerPage() {
  return <HostingerPageClient />;
}
