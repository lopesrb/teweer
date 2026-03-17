interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

interface FooterProps {
  brand: { name: string };
  tagline: string;
  columns: FooterColumn[];
  copyright: string;
}

export function Footer({ brand, tagline, columns, copyright }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="text-white font-bold text-xl">
              {brand.name}
            </a>
            <p className="mt-3 text-sm leading-relaxed">{tagline}</p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white text-sm font-semibold mb-4">{col.heading}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-center">
          {copyright}
        </div>
      </div>
    </footer>
  );
}
