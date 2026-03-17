import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teweer — Professional Websites for Local Businesses",
  description:
    "Teweer builds fast, professional websites for local businesses. Starter, Professional, and Premium packages tailored for small-town markets.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900 tracking-tight">
            Teweer
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#services" className="hover:text-gray-900 transition">
              Services
            </a>
            <a href="#how-it-works" className="hover:text-gray-900 transition">
              How It Works
            </a>
            <a href="#portfolio" className="hover:text-gray-900 transition">
              Portfolio
            </a>
            <a
              href="#contact"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Get a Quote
            </a>
          </div>
          <a
            href="#contact"
            className="md:hidden bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
          >
            Get a Quote
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-b from-indigo-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
            Fast turnaround · Local expertise · Proven results
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Professional websites
            <br />
            <span className="text-indigo-600">for local businesses</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            We build fast, mobile-first websites that help small businesses show
            up on Google and turn searchers into customers — delivered in days,
            not months.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
            >
              Get your free quote
            </a>
            <a
              href="#portfolio"
              className="border border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition"
            >
              See our work
            </a>
          </div>
          <p className="text-sm text-gray-400 mt-6">
            Starter sites from $600 · No monthly fees on one-time packages
          </p>
        </div>
      </section>

      {/* Social proof strip */}
      <section className="bg-gray-900 py-10 px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16 text-center">
          {[
            { value: "5–7 days", label: "Starter turnaround" },
            { value: "$600", label: "Starting price" },
            { value: "100%", label: "Mobile responsive" },
            { value: "< 1.5s", label: "Page load target" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Packages built for local business
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Every package is built from scratch for your business — no
              templates, no DIY builders.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition">
              <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                Starter
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">
                $600<span className="text-lg font-normal text-gray-500">–$800</span>
              </div>
              <div className="text-sm text-gray-400 mb-6">One-time · 5–7 day delivery</div>
              <ul className="space-y-3 text-gray-600 text-sm mb-8">
                {[
                  "Single-page mobile-first site",
                  "Services list, hours, address",
                  "Click-to-call phone button",
                  "Contact form",
                  "Google Maps embed",
                  "SSL certificate (https://)",
                  "Custom domain setup included",
                  "30-day post-launch support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="text-xs text-gray-400 mb-6">
                Best for restaurants, salons, barbershops, solo operators
              </div>
              <a
                href="#contact"
                className="block text-center border border-indigo-600 text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition"
              >
                Get started
              </a>
            </div>

            {/* Professional */}
            <div className="border-2 border-indigo-600 rounded-2xl p-8 shadow-xl shadow-indigo-100 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                Most Popular
              </div>
              <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                Professional
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">
                $1,500<span className="text-lg font-normal text-gray-500">–$2,500</span>
              </div>
              <div className="text-sm text-gray-400 mb-6">One-time · 2–3 week delivery</div>
              <ul className="space-y-3 text-gray-600 text-sm mb-8">
                {[
                  "4–6 page website with full navigation",
                  "Home, Services, About, Reviews, Contact",
                  "Local SEO (title tags, schema markup)",
                  "Google Business Profile setup",
                  "Quote request form with email alerts",
                  "Google Analytics setup",
                  "Review integration (Google/Yelp)",
                  "2 rounds of revisions",
                  "90-day post-launch support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="text-xs text-gray-400 mb-6">
                Best for electricians, plumbers, HVAC, auto repair
              </div>
              <a
                href="#contact"
                className="block text-center bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
              >
                Get started
              </a>
            </div>

            {/* Premium */}
            <div className="border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition">
              <div className="text-sm font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                Premium
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-1">
                $3,000<span className="text-lg font-normal text-gray-500">–$5,000/yr</span>
              </div>
              <div className="text-sm text-gray-400 mb-6">Annual retainer · 3–4 week delivery</div>
              <ul className="space-y-3 text-gray-600 text-sm mb-8">
                {[
                  "6–10+ page premium website",
                  "Full SEO campaign + monthly updates",
                  "Monthly blog post for SEO",
                  "Citation building (20+ directories)",
                  "Monthly Google Business Profile posts",
                  "Competitor gap analysis (quarterly)",
                  "Annual website redesign",
                  "Priority 24-hour support",
                  "Quarterly performance review",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="text-xs text-gray-400 mb-6">
                Best for established legacy businesses with 25+ years
              </div>
              <a
                href="#contact"
                className="block text-center border border-indigo-600 text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition"
              >
                Get started
              </a>
            </div>
          </div>

          <p className="text-center text-gray-400 text-sm mt-10">
            Not sure which package fits? We&apos;ll help you choose.{" "}
            <a href="#contact" className="text-indigo-600 hover:underline">
              Talk to us →
            </a>
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              From quote to live site in days
            </h2>
            <p className="text-gray-500 text-lg">
              No confusing process, no technical jargon. Here&apos;s how we work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                title: "We learn your business",
                desc: "A quick call or email exchange to understand your services, customers, hours, and goals. You don&apos;t need to prepare anything.",
              },
              {
                step: "02",
                title: "We build your site",
                desc: "Our team designs and codes your site from scratch — mobile-first, fast-loading, and optimized for local Google searches in your area.",
              },
              {
                step: "03",
                title: "You approve and go live",
                desc: "We walk you through the site, make your revisions, and launch. Your site is live with a custom domain, SSL, and hosting all set up.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-6xl font-black text-indigo-100 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p
                  className="text-gray-500 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: item.desc }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Real sites for real local businesses
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Every demo below was built for an actual business in the target
              market. These are not generic templates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Jeff Phillips Electrical",
                category: "Electrician · Gadsden, AL",
                tag: "Professional",
                tagColor: "bg-indigo-100 text-indigo-700",
                desc: "BBB-accredited electrician with local SEO focus and quote request form.",
                href: "/demos/jeff-phillips-electrical",
              },
              {
                name: "Gene's Front End Repair",
                category: "Auto Repair · Lufkin, TX",
                tag: "Premium",
                tagColor: "bg-amber-100 text-amber-700",
                desc: "50-year family legacy told through heritage design and trust signals.",
                href: "/demos/genes-front-end-repair",
              },
              {
                name: "Ramos Automotive",
                category: "Auto Repair · Lufkin, TX",
                tag: "Professional",
                tagColor: "bg-indigo-100 text-indigo-700",
                desc: "Converts 81 Google reviews into visible trust with review integration.",
                href: "/demos/ramos-automotive",
              },
              {
                name: "Temple Electric Co",
                category: "Electrician · Gadsden, AL",
                tag: "Premium",
                tagColor: "bg-amber-100 text-amber-700",
                desc: "Founded 1954 — 70-year story anchors the site's authority-building narrative.",
                href: "/demos/temple-electric",
              },
              {
                name: "Barney's Barber Shop",
                category: "Barber · Ponca City, OK",
                tag: "Starter",
                tagColor: "bg-green-100 text-green-700",
                desc: "60-year neighborhood institution with a clean, mobile-first one-pager.",
                href: "/demos/barneys-barber-shop",
              },
            ].map((demo) => (
              <a
                key={demo.name}
                href={demo.href}
                className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition"
              >
                <div className="bg-gradient-to-br from-gray-100 to-gray-200 h-44 flex items-center justify-center">
                  <span className="text-5xl">
                    {demo.category.includes("Electrician")
                      ? "⚡"
                      : demo.category.includes("Auto")
                      ? "🔧"
                      : demo.category.includes("Barber")
                      ? "✂️"
                      : "🏢"}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${demo.tagColor}`}
                    >
                      {demo.tag}
                    </span>
                    <span className="text-xs text-gray-400">{demo.category}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition mb-1">
                    {demo.name}
                  </h3>
                  <p className="text-sm text-gray-500">{demo.desc}</p>
                </div>
              </a>
            ))}

            {/* Browse all CTA card */}
            <a
              href="/templates"
              className="group border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-indigo-300 hover:bg-indigo-50 transition min-h-[200px]"
            >
              <div className="text-4xl mb-3">→</div>
              <div className="font-semibold text-gray-700 group-hover:text-indigo-600 transition">
                Browse all templates
              </div>
              <div className="text-sm text-gray-400 mt-1">
                See our full template library
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Why Teweer */}
      <section className="py-24 px-4 bg-indigo-900 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Why local businesses choose Teweer
            </h2>
            <p className="text-indigo-200 text-lg max-w-xl mx-auto">
              We&apos;re not a national agency or a DIY builder. We focus specifically
              on small-town local businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: "⚡",
                title: "Faster than any agency",
                desc: "Regional agencies take 3–6 months and charge $3,000–$8,000 for the same work. We deliver Starter sites in 5–7 days.",
              },
              {
                icon: "📍",
                title: "Built for local search",
                desc: "Every site is optimized for \"[business type] near me\" searches. We set up Google Business Profile and add schema markup so you rank faster.",
              },
              {
                icon: "💰",
                title: "One new customer pays for it",
                desc: "A plumber job is $200–$400. An electrical job is $300+. Our sites typically pay for themselves within the first month from new customers.",
              },
              {
                icon: "📱",
                title: "Mobile-first, always",
                desc: "Most local searches happen on phones. Our sites are built mobile-first with click-to-call buttons and sub-1.5s load times on cellular.",
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="text-3xl shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-indigo-200 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-indigo-700 pt-10">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-indigo-300">
                    <th className="text-left pb-4 pr-6 font-medium"></th>
                    <th className="pb-4 pr-6 font-medium">Teweer</th>
                    <th className="pb-4 pr-6 font-medium">DIY (Wix/Squarespace)</th>
                    <th className="pb-4 pr-6 font-medium">Regional Agency</th>
                  </tr>
                </thead>
                <tbody className="text-indigo-100">
                  {[
                    ["Price", "$600–$800", "$16–$50/mo", "$2,500–$8,000"],
                    ["Turnaround", "5–7 days", "You do it (never)", "3–6 months"],
                    ["Local SEO", "✓ Included", "❌ Generic", "✓ Extra cost"],
                    ["Support", "✓ Included", "❌ Self-serve", "✓ Extra cost"],
                  ].map(([label, ...cells]) => (
                    <tr key={label} className="border-t border-indigo-800">
                      <td className="py-3 pr-6 font-medium text-white">
                        {label}
                      </td>
                      {cells.map((cell, i) => (
                        <td
                          key={i}
                          className={`py-3 pr-6 text-center ${
                            i === 0
                              ? "text-green-400 font-semibold"
                              : "text-indigo-300"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / CTA */}
      <section id="contact" className="py-24 px-4 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Get a free quote today
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Tell us about your business and we&apos;ll send you a proposal within
            24 hours. No commitment required.
          </p>

          <form className="text-left space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your name
                </label>
                <input
                  type="text"
                  placeholder="John Smith"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Business name
                </label>
                <input
                  type="text"
                  placeholder="Smith's Electrical"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone number
                </label>
                <input
                  type="tel"
                  placeholder="(555) 000-0000"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  placeholder="john@smithelectrical.com"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Package interest
              </label>
              <select className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white">
                <option value="">Not sure yet — help me choose</option>
                <option value="starter">Starter ($600–$800)</option>
                <option value="professional">Professional ($1,500–$2,500)</option>
                <option value="premium">Premium ($3,000–$5,000/yr)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tell us about your business
              </label>
              <textarea
                rows={4}
                placeholder="What does your business do? Where are you located? What are your goals for the website?"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
            >
              Send me a free quote →
            </button>
            <p className="text-center text-sm text-gray-400">
              We respond within 24 hours. No spam, no commitment.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
            <div>
              <div className="text-white font-bold text-xl mb-2">Teweer</div>
              <p className="text-sm max-w-xs leading-relaxed">
                Professional websites for local businesses. Fast delivery,
                local expertise, proven results.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm">
              <div>
                <div className="text-white font-medium mb-3">Services</div>
                <ul className="space-y-2">
                  <li>
                    <a href="#services" className="hover:text-white transition">
                      Starter Package
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition">
                      Professional Package
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-white transition">
                      Premium Package
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-white font-medium mb-3">Company</div>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#how-it-works"
                      className="hover:text-white transition"
                    >
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a href="#portfolio" className="hover:text-white transition">
                      Portfolio
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-white transition">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-sm text-center">
            © 2026 Teweer. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
