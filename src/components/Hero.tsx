import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';
import type { CoutureFinishKey } from '../three/proceduralTextures';

interface HeroProps {
  activeFinish: CoutureFinishKey;
  onSelectFinish: (finish: CoutureFinishKey) => void;
  scrollProgressRef: { current: number };
  onExploreCollections: () => void;
  onExploreFeatured: () => void;
}

const FINISH_OPTIONS: Array<{ key: CoutureFinishKey; label: string; swatch: string }> = [
  { key: 'agbada', label: 'Agbada Damask', swatch: '#D4AF37' },
  { key: 'ankara', label: 'Royal Ankara', swatch: '#9E2A2B' },
  { key: 'corporate', label: 'Corporate Wool', swatch: '#2B303C' },
  { key: 'luxury', label: 'Atelier Silk', swatch: '#DFD3BC' },
];

export default function Hero({
  activeFinish,
  onSelectFinish,
  scrollProgressRef,
  onExploreCollections,
  onExploreFeatured,
}: HeroProps) {
  return (
    <section
      id="home"
      className="relative w-full bg-studio border-b border-hairline overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[580px] lg:min-h-[660px]">
        {/* Left Column: Editorial Headline & Primary CTA */}
        <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 py-12 lg:py-20 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
              Nigerian Couture &amp; Corporate Atelier
            </p>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-bold leading-[1.08] tracking-tight text-primary [text-wrap:balance]">
              Fashion Crafted For Confidence
            </h1>

            <p className="text-base sm:text-lg text-secondary max-w-lg leading-relaxed">
              Where Nigerian sartorial heritage meets contemporary executive tailoring. Discover hand-embroidered Agbada, vibrant Ankara, sharp Senator sets, and bespoke suiting.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreCollections}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-200 cursor-pointer"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreFeatured}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-hairline bg-surface text-primary text-xs font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 hover:border-current transition-colors duration-200 cursor-pointer"
              >
                <span>Explore Styles</span>
              </button>
            </div>

            {/* Live 3D Atelier Fabric Switcher */}
            <div className="pt-6 border-t border-hairline">
              <div className="text-xs font-medium text-muted mb-3">
                Preview Live 3D Atelier Finish
              </div>
              <div className="flex flex-wrap gap-2">
                {FINISH_OPTIONS.map((option) => {
                  const active = activeFinish === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => onSelectFinish(option.key)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                        active
                          ? 'bg-surface text-primary border-current shadow-sm'
                          : 'bg-transparent text-secondary border-hairline hover:text-primary'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                        style={{ backgroundColor: option.swatch }}
                        aria-hidden="true"
                      />
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Unobstructed 3D WebGL Atelier Showcase */}
        <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full">
          <Hero3DCanvas activeFinish={activeFinish} scrollProgressRef={scrollProgressRef} />
          <div className="pointer-events-none absolute bottom-4 right-6 text-[11px] font-medium tracking-wide text-muted">
            Drag to rotate · Scroll to glide
          </div>
        </div>
      </div>
    </section>
  );
}
