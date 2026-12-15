import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const sections = [
  { title: 'Our Journey', content: 'Founded in excellence, inspired by tradition.' },
  { title: 'Inspired By Nigerian Culture', content: 'Weaving heritage into every thread.' },
  { title: 'Modern Corporate Excellence', content: 'Crafted for the leaders of tomorrow.' },
  { title: 'Designed For Confidence', content: 'Elegance that empowers.' },
];

export default function Storytelling() {
  return (
    <div className="space-y-32 py-20 bg-stone-950 text-white px-6">
      {sections.map((section, index) => (
        <Section key={index} {...section} />
      ))}
    </div>
  );
}

function Section({ title, content }: { title: string; content: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className="max-w-4xl mx-auto text-center space-y-4"
    >
      <h2 className="text-4xl md:text-6xl font-heading text-amber-500">{title}</h2>
      <p className="text-lg md:text-2xl font-body text-gray-300">{content}</p>
    </motion.div>
  );
}
