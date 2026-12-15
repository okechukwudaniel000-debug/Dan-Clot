import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-8 bg-canvas border-t border-hairline">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
          Lagos &amp; Worldwide
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-primary">
          About Daniel Clothings
        </h2>
        <p className="text-base sm:text-lg text-secondary mt-5 leading-relaxed">
          Daniel Clothings is a beacon of excellence, authenticity, and craftsmanship. We blend modern fashion innovation with traditional Nigerian roots to provide unparalleled elegance for our cherished customers.
        </p>

        <div className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-hairline tabular-nums">
          <div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-primary">10K+</div>
            <div className="text-xs text-muted mt-1">Bespoke Commissions</div>
          </div>
          <div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-primary">4.9 / 5</div>
            <div className="text-xs text-muted mt-1">Client Satisfaction</div>
          </div>
          <div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-primary">6 Lines</div>
            <div className="text-xs text-muted mt-1">Signature Collections</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
