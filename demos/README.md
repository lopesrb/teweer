# Demo Websites — Batch 001

Personalized website demos built for the top 5 leads from `leads/batch-001.json`. Each demo is a standalone HTML file using real business data, designed to show prospects exactly what their website could look like.

## Demos

| File | Business Name | Lead ID | Industry | Location | Key Signal |
|------|--------------|---------|----------|----------|------------|
| `ramos-automotive.html` | Ramos Automotive | lead-003 | Auto Repair | Lufkin, TX | 81 reviews on Birdeye |
| `lancons-mechanic-shop.html` | Lancon's Mechanic Shop | lead-002 | Auto Repair | Lufkin, TX | 4.3 stars, 28 reviews |
| `amadors-auto-repair.html` | Amador's Auto Repair | lead-004 | Auto Repair | Lufkin, TX | Tier 1, confirmed no website |
| `sdm-electric.html` | SDM Electric | lead-012 | Electrician | Gadsden, AL | Social media presence (@sdm_electric) |
| `genes-front-end-repair.html` | Gene's Front End Repair Services | lead-001 | Auto Repair | Lufkin, TX | BBB A+, in business since 1976 |

## Lead Selection Criteria

Leads were scored and ranked by:
1. **Tier 1** status (+100 pts)
2. **Confirmed** no-website confidence (+50 pts)
3. **Review count** (high social proof signals strong business activity)
4. **Google/Birdeye rating** (quality signal)

## Design Approach

Each demo is a self-contained HTML file with:
- **Tailwind CSS via CDN** — no build step required, fully portable
- **Real business data** — name, address, phone from lead JSON
- **Industry-appropriate design** — color scheme and services tailored to each industry
- **Responsive layout** — mobile-first, works on all screen sizes
- **Conversion-focused sections**: Hero → Services → About → Reviews → Contact CTA
- **Click-to-call** phone links for easy prospect action

### Color Themes
- Ramos Automotive: Blue (`#2563eb`) — trustworthy, professional
- Lancon's Mechanic Shop: Green (`#166534`) — reliable, established
- Amador's Auto Repair: Indigo (`#4338ca`) — modern, quality
- SDM Electric: Amber/Dark (`#f59e0b`) — energy, expertise
- Gene's Front End Repair: Red (`#b91c1c`) — heritage, strength

## Usage

Open any `.html` file directly in a browser — no server required.
