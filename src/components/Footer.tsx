interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0D] text-[#F4F4F6] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand */}
        <div>
          <p className="font-display text-lg font-bold tracking-[0.18em] text-[#E5C567]">
            DANIEL CLOTHINGS
          </p>
          <p className="text-xs text-white/60 mt-3 leading-relaxed">
            Where Tradition Meets Modern Elegance. Luxury Nigerian couture, Senator wear, and bespoke corporate tailoring.
          </p>
        </div>

        {/* Column 2: Contact Us */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4">
            Contact Us
          </h3>
          <ul className="space-y-2.5 text-xs text-white/65">
            <li>Lagos Flagship Atelier, Nigeria</li>
            <li>
              <a
                href="https://wa.me/2349132715125"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5C567] transition-colors"
              >
                WhatsApp: +234 913 271 5125
              </a>
            </li>
            <li>
              <a
                href="https://t.me/DanielClothings000"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#E5C567] transition-colors"
              >
                Telegram: @DanielClothings000
              </a>
            </li>
            <li>atelier@danielclothings.com</li>
          </ul>
        </div>

        {/* Column 3: Collections */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4">
            Collections
          </h3>
          <ul className="space-y-2.5 text-xs text-white/65">
            {['Ankara Collection', 'Agbada Collection', 'Senator Collection', 'Corporate Collection'].map(
              (label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => onNavigate('collections')}
                    className="hover:text-[#E5C567] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Column 4: Explore */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4">
            Explore
          </h3>
          <ul className="space-y-2.5 text-xs text-white/65">
            {[
              { label: 'Featured Pieces', id: 'featured' },
              { label: 'Portfolio Lookbook', id: 'lookbook' },
              { label: 'Heritage Journal', id: 'story' },
              { label: 'Client Reviews', id: 'reviews' },
            ].map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="hover:text-[#E5C567] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-6 sm:px-8">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
          <p>© 2026 Daniel Clothings. All Rights Reserved.</p>
          <p>Lagos, Nigeria · Fashion Crafted For Confidence</p>
        </div>
      </div>
    </footer>
  );
}
