import { motion } from 'motion/react';

const collections = [
  { name: 'Ankara Collection', desc: 'Vibrant prints, timeless culture.', img: 'https://images.unsplash.com/photo-1596704017254-9bd6c2444694?auto=format&fit=crop&q=80&w=600' },
  { name: 'Agbada Collection', desc: 'The mark of distinction.', img: 'https://images.unsplash.com/photo-1525507119023-524673854580?auto=format&fit=crop&q=80&w=600' },
  { name: 'Senator Collection', desc: 'Simple, sharp, sophisticated.', img: 'https://images.unsplash.com/photo-1593030761757-715e451368b6?auto=format&fit=crop&q=80&w=600' },
  { name: 'Corporate Collection', desc: 'Professional elegance redefined.', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600' },
  { name: 'Women\'s Luxury Collection', desc: 'Grace in every drape.', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600' },
  { name: 'Casual Collection', desc: 'Effortless style for every day.', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600' },
];

export default function FeaturedCollections() {
  return (
    <section className="py-20 bg-theme text-theme px-6 transition-colors duration-500">
      <h2 className="text-5xl font-cinzel text-center gold-text mb-16">Featured Collections</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {collections.map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="border border-gold/20 bg-surface glass rounded-2xl overflow-hidden cursor-pointer group transition-all"
            onClick={() => console.log(`Clicked ${c.name}`)}
          >
            <div className="h-64 overflow-hidden">
              <img src={c.img} alt={c.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-cinzel text-theme mb-4">{c.name}</h3>
              <p className="text-theme/60 mb-6 font-body">{c.desc}</p>
              <button className="text-gold font-cinzel font-bold text-sm tracking-widest uppercase border-b border-gold pb-1 hover:text-white transition-colors">Explore</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
