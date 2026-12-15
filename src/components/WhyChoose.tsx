import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Headphones, Scissors, ShieldCheck, Sparkles, Truck } from 'lucide-react';

const PILLARS = [
  {
    id: 'fabrics',
    title: 'Premium Fabrics',
    subtitle: 'Hand-sourced Aso-Oke, Ankara wax prints, and Super 130s wool.',
    icon: Sparkles,
  },
  {
    id: 'craft',
    title: 'Exceptional Craftsmanship',
    subtitle: 'Hand-guided Lagos embroidery and canvas-structured tailoring.',
    icon: Scissors,
  },
  {
    id: 'delivery',
    title: 'Fast Delivery',
    subtitle: 'Tracked express dispatch across Lagos, Abuja, and worldwide.',
    icon: Truck,
  },
  {
    id: 'support',
    title: 'Customer Satisfaction',
    subtitle: '24/7 bespoke fitting guidance on WhatsApp and Telegram.',
    icon: Headphones,
  },
  {
    id: 'heritage',
    title: 'Authentic Nigerian Fashion',
    subtitle: 'Agbada and Senator cuts rooted in royal West African tradition.',
    icon: Award,
  },
  {
    id: 'corporate',
    title: 'Modern Corporate Styles',
    subtitle: 'Sharp, breathable silhouettes tailored for modern executives.',
    icon: ShieldCheck,
  },
];

export default function WhyChoose() {
  const [activeId, setActiveId] = useState<string>('fabrics');

  return (
    <section className="py-16 px-4 sm:px-8 bg-surface border-y border-hairline">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
            The Atelier Standard
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-primary">
            Why Choose Daniel Clothings
          </h2>
        </div>

        {/* Clean 3x2 / 6-item monochrome service grid inspired by reference service strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            const isSelected = activeId === pillar.id;
            return (
              <motion.button
                key={pillar.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setActiveId(pillar.id)}
                className={`p-6 rounded-xl border text-left transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                  isSelected
                    ? 'bg-studio border-current shadow-sm'
                    : 'bg-canvas border-hairline hover:border-current/40'
                }`}
              >
                <div className="w-11 h-11 rounded-lg bg-surface border border-hairline flex items-center justify-center shrink-0 text-primary">
                  <Icon className="w-5 h-5" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-primary">{pillar.title}</h3>
                  <p className="text-xs text-secondary mt-1.5 leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
