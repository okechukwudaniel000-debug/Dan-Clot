import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FEATURED_PRODUCTS, formatNgn, type ProductPiece } from '../data/catalog';
import { useCart } from '../context/CartContext';
import EditorialImage from './EditorialImage';

interface FeaturedProductsProps {
  onInspectProduct: (product: ProductPiece) => void;
}

export default function FeaturedProducts({ onInspectProduct }: FeaturedProductsProps) {
  const { addItem } = useCart();

  return (
    <section id="featured" className="py-20 px-4 sm:px-8 bg-canvas">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
            Curated Atelier Release
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-primary">
            Featured Pieces
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRODUCTS.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onInspectProduct(product)}
              className="group bg-surface border border-hairline rounded-xl overflow-hidden cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="relative aspect-[4/5] w-full bg-studio overflow-hidden">
                <EditorialImage
                  src={product.image}
                  alt={product.name}
                  className="object-top transition-transform duration-700 group-hover:scale-105"
                />

                {product.editionNote && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-surface/90 text-primary text-[11px] font-medium tracking-wide border border-hairline">
                    {product.editionNote}
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col gap-2">
                <div className="text-[11px] uppercase tracking-wider text-muted truncate">
                  {product.collection}
                </div>
                <h3 className="font-semibold text-sm text-primary truncate">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between pt-2 border-t border-hairline mt-1">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-sm font-semibold text-primary">
                      {formatNgn(product.priceNgn)}
                    </span>
                    {product.originalPriceNgn && (
                      <span className="text-xs text-muted line-through">
                        {formatNgn(product.originalPriceNgn)}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem({
                        id: product.id,
                        name: product.name,
                        category: product.collection,
                        priceNgn: product.priceNgn,
                        size: 'L',
                        image: product.image,
                      });
                    }}
                    aria-label={`Add ${product.name} to bag`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-subtle hover:bg-[#111113] hover:text-white dark:hover:bg-[#F4F4F6] dark:hover:text-[#09090B] text-primary text-xs font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
