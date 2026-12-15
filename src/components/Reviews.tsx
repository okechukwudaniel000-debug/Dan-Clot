import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  "Outstanding quality and excellent customer service. The fit was perfect.",
  "Daniel Clothings exceeded my expectations. Elegant and professional.",
  "Beautiful traditional attire. I received compliments throughout the event.",
  "The craftsmanship is exceptional.",
];

export default function Reviews() {
  return (
    <section className="py-20 bg-black text-white px-6">
      <h2 className="text-4xl font-cinzel text-center gold-text mb-16">Customer Reviews</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {reviews.map((r, i) => (
          <div key={i} className="p-8 border border-gold/20 rounded-2xl glass">
            <div className="flex text-gold mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="font-serif italic text-white/80 leading-relaxed">{r}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
