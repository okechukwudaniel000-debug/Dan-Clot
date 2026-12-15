import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, formatNgn, type CollectionItem } from '../data/catalog';
import EditorialImage from './EditorialImage';
import type { CoutureFinishKey } from '../three/proceduralTextures';

interface FeaturedCollectionsProps {
  onSelectCollection: (collection: CollectionItem) => void;
  onPreviewFinish: (finish: CoutureFinishKey) => void;
}

const FILTER_TABS: Array<'All' | CollectionItem['category']> = [
  'All',
  'Traditional',
  'Corporate',
  'Luxury & Casual',
];

export default function FeaturedCollections({
  onSelectCollection,
  onPreviewFinish,
}: FeaturedCollectionsProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | CollectionItem['category']>('All');

  const visibleCollections =
    activeCategory === 'All'
      ? COLLECTIONS
      : COLLECTIONS.filter((item) => item.category === activeCategory);

  return (
    <section id="collections" className="py-20 px-4 sm:px-8 bg-canvas">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
            Signature Series
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-primary">
            Curated Collections
          </h2>

          <div
            role="tablist"
            aria-label="Filter collections by category"
            className="mt-6 inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-lg bg-subtle border border-hairline"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-surface text-primary shadow-sm'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleCollections.map((collection, index) => (
            <motion.article
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                onPreviewFinish(collection.finishKey);
                onSelectCollection(collection);
              }}
              className="group bg-surface border border-hairline rounded-xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-200 flex flex-col"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-studio">
                <EditorialImage
                  src={collection.image}
                  alt={collection.name}
                  className="object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6 text-center flex flex-col items-center flex-1 justify-between gap-4">
                <div>
                  <div className="text-xs text-muted mb-1.5">
                    <span>{collection.category}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="tabular-nums">From {formatNgn(collection.priceNgn)}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-primary">
                    {collection.name}
                  </h3>
                  <p className="text-sm text-secondary mt-1.5">{collection.desc}</p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPreviewFinish(collection.finishKey);
                    onSelectCollection(collection);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-200 cursor-pointer"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
