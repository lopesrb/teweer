interface CTAProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CTA({ headline, subheadline, primaryCta, secondaryCta }: CTAProps) {
  return (
    <section id="cta" className="py-24 bg-indigo-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {headline}
        </h2>
        <p className="mt-4 text-lg text-indigo-200 max-w-2xl mx-auto">
          {subheadline}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={primaryCta.href}
            className="inline-flex items-center justify-center bg-white text-indigo-700 font-semibold px-7 py-3.5 rounded-xl hover:bg-indigo-50 transition-colors shadow-sm"
          >
            {primaryCta.label}
          </a>
          {secondaryCta && (
            <a
              href={secondaryCta.href}
              className="inline-flex items-center justify-center text-white border border-indigo-400 font-semibold px-7 py-3.5 rounded-xl hover:bg-indigo-700 transition-colors"
            >
              {secondaryCta.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
