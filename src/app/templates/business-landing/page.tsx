import { businessLandingConfig } from "@/templates/business-landing/config";
import { Navbar } from "@/components/business-landing/Navbar";
import { Hero } from "@/components/business-landing/Hero";
import { Features } from "@/components/business-landing/Features";
import { Testimonials } from "@/components/business-landing/Testimonials";
import { Pricing } from "@/components/business-landing/Pricing";
import { CTA } from "@/components/business-landing/CTA";
import { Footer } from "@/components/business-landing/Footer";

const c = businessLandingConfig.content as {
  brand: { name: string; logo: string | null };
  nav: { links: { label: string; href: string }[]; cta: { label: string; href: string } };
  hero: {
    badge?: string;
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  features: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    items: { icon: string; title: string; description: string }[];
  };
  testimonials: {
    eyebrow: string;
    headline: string;
    items: { quote: string; author: string; role: string; avatar: string | null }[];
  };
  pricing: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    plans: {
      name: string;
      price: string;
      period: string;
      description: string;
      features: string[];
      cta: { label: string; href: string };
      highlighted: boolean;
      badge?: string;
    }[];
  };
  cta: {
    headline: string;
    subheadline: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  footer: {
    tagline: string;
    columns: { heading: string; links: { label: string; href: string }[] }[];
    copyright: string;
  };
};

export const metadata = {
  title: `${c.brand.name} — Modern Business Landing Page`,
  description: businessLandingConfig.description,
};

export default function BusinessLandingPage() {
  return (
    <>
      <Navbar brand={c.brand} links={c.nav.links} cta={c.nav.cta} />
      <main>
        <Hero
          badge={c.hero.badge}
          headline={c.hero.headline}
          subheadline={c.hero.subheadline}
          primaryCta={c.hero.primaryCta}
          secondaryCta={c.hero.secondaryCta}
        />
        <Features
          eyebrow={c.features.eyebrow}
          headline={c.features.headline}
          subheadline={c.features.subheadline}
          items={c.features.items}
        />
        <Testimonials
          eyebrow={c.testimonials.eyebrow}
          headline={c.testimonials.headline}
          items={c.testimonials.items}
        />
        <Pricing
          eyebrow={c.pricing.eyebrow}
          headline={c.pricing.headline}
          subheadline={c.pricing.subheadline}
          plans={c.pricing.plans}
        />
        <CTA
          headline={c.cta.headline}
          subheadline={c.cta.subheadline}
          primaryCta={c.cta.primaryCta}
          secondaryCta={c.cta.secondaryCta}
        />
      </main>
      <Footer
        brand={c.brand}
        tagline={c.footer.tagline}
        columns={c.footer.columns}
        copyright={c.footer.copyright}
      />
    </>
  );
}
