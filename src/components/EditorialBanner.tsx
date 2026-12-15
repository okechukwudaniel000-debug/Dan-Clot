import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SECTION_BANNER_IMAGES } from '../data/catalog';
import EditorialImage from './EditorialImage';

interface EditorialBannerProps {
  onExplore: () => void;
}

export default function EditorialBanner({ onExplore }: EditorialBannerProps) {
  return (
    <section className="w-full bg-studio border-y border-hairline">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 min-h-[340px] lg:min-h-[440px]">
          <EditorialImage
            src={SECTION_BANNER_IMAGES.minimalSenator}
            alt="Daniel Clothings Minimal Senator and Corporate Collection"
            className="lg:h-full object-cover object-top"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-14 flex flex-col justify-center items-start lg:items-center lg:text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-3">
            Modern Nigerian Tailoring
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-primary max-w-md [text-wrap:balance]">
            Best Minimal &amp; Senator Collection
          </h2>
          <p className="text-sm sm:text-base text-secondary mt-4 max-w-md leading-relaxed">
            Precision-cut kaftans and double-breasted corporate attire engineered for clean lines, breathable comfort, and effortless command.
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="mt-7 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity duration-200 cursor-pointer"
          >
            <span>Shop Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
