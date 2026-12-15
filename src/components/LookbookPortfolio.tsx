import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import {
  LOOKBOOK_ENTRIES,
  SECTION_BANNER_IMAGES,
  formatNgn,
  type LookbookEntry,
} from '../data/catalog';
import { useCart } from '../context/CartContext';
import EditorialImage from './EditorialImage';

interface LookbookPortfolioProps {
  onBookFitting: () => void;
}

export default function LookbookPortfolio({ onBookFitting }: LookbookPortfolioProps) {
  const [selectedLook, setSelectedLook] = useState<LookbookEntry | null>(null);
  const { addItem } = useCart();

  return (
    <>
      <section className="w-full bg-studio border-y border-hairline">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-14 flex flex-col justify-center items-start lg:items-center lg:text-center order-2 lg:order-1"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
              Bespoke Atelier Privilege
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary">
              Complimentary Fitting
            </h2>
            <p className="text-sm sm:text-base text-secondary mt-3 max-w-md">
              Fashionable Women&apos;s Luxury &amp; Ceremonial Agbada tailored to your exact measurements with priority studio delivery.
            </p>
            <button
              type="button"
              onClick={onBookFitting}
              className="mt-7 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-200 cursor-pointer"
            >
              <span>Book Private Fitting</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          <div className="lg:col-span-6 min-h-[340px] lg:min-h-[420px] order-1 lg:order-2">
            <EditorialImage
              src={SECTION_BANNER_IMAGES.womensLuxury}
              alt="Daniel Clothings Women's Luxury Atelier Collection"
              className="lg:h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section id="lookbook" className="py-20 px-4 sm:px-8 bg-canvas">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
              Editorial Archive
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-primary">
              Portfolio Lookbook
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {LOOKBOOK_ENTRIES.map((look, index) => (
              <motion.button
                key={look.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedLook(look)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-studio border border-hairline text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <EditorialImage
                  src={look.image}
                  alt={look.title}
                  className="object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between gap-2 text-white">
                    <div className="min-w-0">
                      <p className="text-[11px] uppercase tracking-wider text-white/75 truncate">
                        {look.collection}
                      </p>
                      <p className="font-semibold text-sm truncate">{look.title}</p>
                    </div>
                    <Maximize2 className="w-4 h-4 shrink-0 text-[#E5C567]" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLook(null)}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-surface border border-hairline rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={selectedLook.title}
            >
              <div className="aspect-[4/5] md:aspect-auto bg-studio">
                <EditorialImage
                  src={selectedLook.image}
                  alt={selectedLook.title}
                  className="object-top"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                        {selectedLook.collection} · {selectedLook.season}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-primary mt-2">
                        {selectedLook.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedLook(null)}
                      aria-label="Close lookbook detail"
                      className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-primary hover:border-current cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm text-secondary mt-4 leading-relaxed">
                    {selectedLook.notes}
                  </p>

                  <p className="text-xl font-semibold text-primary mt-6 tabular-nums">
                    {formatNgn(selectedLook.priceNgn)}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: selectedLook.id,
                        name: selectedLook.title,
                        category: selectedLook.collection,
                        priceNgn: selectedLook.priceNgn,
                        size: 'Bespoke',
                        image: selectedLook.image,
                      });
                      setSelectedLook(null);
                    }}
                    className="w-full py-3.5 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Commission Look · Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedLook(null)}
                    className="w-full py-3 rounded-full border border-hairline text-xs font-semibold uppercase tracking-[0.14em] text-secondary hover:text-primary cursor-pointer"
                  >
                    Back to Lookbook
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
