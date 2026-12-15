import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const features = [
  'Premium Fabrics', 'Exceptional Craftsmanship', 'Authentic Nigerian Fashion',
  'Modern Corporate Styles', 'Fast Delivery', 'Customer Satisfaction'
];

export default function WhyChoose() {
  return (
    <section className="py-20 bg-black text-white px-6">
      <h2 className="text-4xl font-cinzel text-center gold-text mb-16">Why Choose Daniel Clothings</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center space-x-3 p-4 border border-gold/20 glass rounded-lg"
          >
            <Check className="text-gold w-6 h-6" />
            <span className="font-body text-sm md:text-base text-white/80">{f}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
