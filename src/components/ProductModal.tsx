import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { formatNgn } from '../data/catalog';
import { useCart } from '../context/CartContext';
import EditorialImage from './EditorialImage';

export interface ModalSubject {
  id: string;
  name: string;
  category: string;
  priceNgn: number;
  fabric: string;
  description: string;
  image: string;
}

interface ProductModalProps {
  subject: ModalSubject | null;
  onClose: () => void;
}

const SIZES = ['S', 'M', 'L', 'XL', 'Bespoke'];

export default function ProductModal({ subject, onClose }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState('L');
  const { addItem } = useCart();

  return (
    <AnimatePresence>
      {subject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-surface border border-hairline rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label={subject.name}
          >
            <div className="aspect-[4/5] md:aspect-auto bg-studio">
              <EditorialImage src={subject.image} alt={subject.name} className="object-top" />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                      {subject.category}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-primary mt-1.5">
                      {subject.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close details"
                    className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-primary hover:border-current cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xl font-semibold text-primary mt-4 tabular-nums">
                  {formatNgn(subject.priceNgn)}
                </p>
                <p className="text-xs font-medium text-muted mt-1">{subject.fabric}</p>

                <p className="text-sm text-secondary mt-4 leading-relaxed">
                  {subject.description}
                </p>

                <div className="mt-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2.5">
                    Select Fit / Size
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SIZES.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] border-transparent'
                              : 'bg-canvas text-secondary border-hairline hover:text-primary'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      id: subject.id,
                      name: subject.name,
                      category: subject.category,
                      priceNgn: subject.priceNgn,
                      size: selectedSize,
                      image: subject.image,
                    });
                    onClose();
                  }}
                  className="w-full py-3.5 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Add To Bag · {selectedSize}
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] text-muted">
                  <Check className="w-3.5 h-3.5 text-gold" />
                  <span>Complimentary nationwide delivery &amp; fitting adjustments</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
