import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Spiraling Imagery */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        className="absolute inset-0 opacity-20"
      >
        <div className="absolute inset-0 border border-gold rounded-full" />
      </motion.div>

      <div className="relative z-10 text-center space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-7xl md:text-9xl font-display gold-text"
        >
          Daniel Clothings
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-3xl font-accent text-white"
        >
          "Fashion Crafted For Confidence."
        </motion.p>
        <div className="flex justify-center gap-6 pt-8">
          <button className="px-10 py-5 gold-gradient text-black font-cinzel font-bold text-sm tracking-widest uppercase hover:scale-105 transition-transform">
            Shop Collection
          </button>
          <button className="px-10 py-5 border border-gold text-white font-cinzel text-sm tracking-widest uppercase glass">
            Explore Styles
          </button>
        </div>
      </div>
    </section>
  );
}
