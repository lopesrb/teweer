import type { TemplateConfig } from "@/lib/types";

export const businessLandingConfig: TemplateConfig = {
  id: "business-landing",
  name: "Modern Business Landing Page",
  description:
    "A clean, conversion-focused landing page for professional services, agencies, and B2B businesses.",
  category: "business",
  tags: ["landing", "business", "professional", "b2b", "services"],
  previewPath: "/templates/business-landing",
  content: {
    brand: {
      name: "Acme Corp",
      logo: null, // set to image path or URL if desired
    },
    nav: {
      links: [
        { label: "Features", href: "#features" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Pricing", href: "#pricing" },
      ],
      cta: { label: "Get Started", href: "#cta" },
    },
    hero: {
      badge: "Now in public beta",
      headline: "The smarter way to grow your business",
      subheadline:
        "Acme Corp helps teams move faster, close more deals, and deliver results that actually matter.",
      primaryCta: { label: "Start for free", href: "#cta" },
      secondaryCta: { label: "See how it works", href: "#features" },
      image: null,
    },
    features: {
      eyebrow: "Features",
      headline: "Everything you need to succeed",
      subheadline:
        "Purpose-built tools that help your team focus on what matters.",
      items: [
        {
          icon: "bolt",
          title: "Lightning Fast",
          description:
            "Optimized from the ground up for speed. Your customers will never wait.",
        },
        {
          icon: "shield",
          title: "Enterprise Security",
          description:
            "Bank-grade encryption, SOC 2 compliance, and SSO out of the box.",
        },
        {
          icon: "chart",
          title: "Powerful Analytics",
          description:
            "Deep insights into your performance. Make decisions backed by data.",
        },
        {
          icon: "users",
          title: "Team Collaboration",
          description:
            "Built for teams of all sizes. Real-time collaboration that just works.",
        },
        {
          icon: "cog",
          title: "Easy Integrations",
          description:
            "Connect your existing tools in minutes. 200+ integrations available.",
        },
        {
          icon: "support",
          title: "24/7 Support",
          description:
            "Our team is always here to help. Average response time: 2 minutes.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      headline: "Loved by teams worldwide",
      items: [
        {
          quote:
            "Acme Corp transformed how our team operates. We closed 40% more deals in the first quarter.",
          author: "Sarah Chen",
          role: "VP of Sales, TechFlow Inc.",
          avatar: null,
        },
        {
          quote:
            "The analytics alone are worth the price. We finally understand what's driving growth.",
          author: "Marcus Johnson",
          role: "CEO, Northstar Agency",
          avatar: null,
        },
        {
          quote:
            "Onboarding took 20 minutes. The results were visible in the first week. Incredible product.",
          author: "Priya Patel",
          role: "Head of Operations, Lumex",
          avatar: null,
        },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      headline: "Simple, transparent pricing",
      subheadline: "No hidden fees. Cancel anytime.",
      plans: [
        {
          name: "Starter",
          price: "$29",
          period: "/month",
          description: "Perfect for small teams just getting started.",
          features: [
            "Up to 5 users",
            "10 projects",
            "Basic analytics",
            "Email support",
          ],
          cta: { label: "Start free trial", href: "#cta" },
          highlighted: false,
        },
        {
          name: "Growth",
          price: "$79",
          period: "/month",
          description: "For growing businesses that need more power.",
          features: [
            "Up to 25 users",
            "Unlimited projects",
            "Advanced analytics",
            "Priority support",
            "Custom integrations",
          ],
          cta: { label: "Start free trial", href: "#cta" },
          highlighted: true,
          badge: "Most popular",
        },
        {
          name: "Enterprise",
          price: "Custom",
          period: "",
          description: "Tailored solutions for large organizations.",
          features: [
            "Unlimited users",
            "Unlimited projects",
            "Full analytics suite",
            "Dedicated support",
            "SLA guarantee",
            "Custom onboarding",
          ],
          cta: { label: "Contact sales", href: "#cta" },
          highlighted: false,
        },
      ],
    },
    cta: {
      headline: "Ready to get started?",
      subheadline:
        "Join thousands of businesses already using Acme Corp. 14-day free trial, no credit card required.",
      primaryCta: { label: "Start for free", href: "#" },
      secondaryCta: { label: "Talk to sales", href: "#" },
    },
    footer: {
      tagline: "Building the future of business software.",
      columns: [
        {
          heading: "Product",
          links: [
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" },
            { label: "Changelog", href: "#" },
            { label: "Roadmap", href: "#" },
          ],
        },
        {
          heading: "Company",
          links: [
            { label: "About", href: "#" },
            { label: "Blog", href: "#" },
            { label: "Careers", href: "#" },
            { label: "Press", href: "#" },
          ],
        },
        {
          heading: "Legal",
          links: [
            { label: "Privacy", href: "#" },
            { label: "Terms", href: "#" },
            { label: "Security", href: "#" },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Acme Corp. All rights reserved.`,
    },
  },
};
