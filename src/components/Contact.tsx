import { Mail, MessageCircle, Smartphone } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-20 bg-black text-white px-6 text-center">
      <h2 className="text-4xl font-cinzel gold-text mb-12">Connect With Us</h2>
      <div className="flex justify-center gap-8">
        <a href="https://wa.me/2349132715125" target="_blank" rel="noreferrer" className="p-4 border border-gold rounded-full text-gold hover:bg-gold hover:text-black transition-all glass">
          <MessageCircle size={32} />
        </a>
        <a href="https://t.me/DanielClothings000" target="_blank" rel="noreferrer" className="p-4 border border-gold rounded-full text-gold hover:bg-gold hover:text-black transition-all glass">
          <Smartphone size={32} />
        </a>
      </div>
    </section>
  );
}
