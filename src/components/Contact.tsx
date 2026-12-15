import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { INSTAGRAM_TILES } from '../data/catalog';
import EditorialImage from './EditorialImage';

interface ContactProps {
  onSelectLookbook: () => void;
}

export default function Contact({ onSelectLookbook }: ContactProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section id="contact" className="bg-surface border-t border-hairline">
      <div className="py-16 px-4 sm:px-8 border-b border-hairline">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
            Private Dispatches
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-primary">
            Join The Newsletter
          </h2>
          <p className="text-sm text-secondary mt-2">
            Receive seasonal lookbooks, private trunk show invitations, and bespoke atelier updates.
          </p>

          {subscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-studio border border-hairline text-sm font-medium text-primary">
              <CheckCircle2 className="w-4 h-4 text-gold" />
              <span>Welcome to the Daniel Clothings Atelier list.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-7 flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3 rounded-full bg-canvas border border-hairline text-sm text-primary placeholder:text-muted focus:outline-none focus:border-current"
              />
              <button
                type="submit"
                className="px-7 py-3 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}

          <div className="mt-10 pt-8 border-t border-hairline">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4">
              Direct Atelier Concierge · +234 913 271 5125
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/2349132715125"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-hairline bg-canvas text-xs font-semibold text-primary hover:border-current transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold" />
                <span>WhatsApp Concierge</span>
              </a>
              <a
                href="https://t.me/DanielClothings000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-hairline bg-canvas text-xs font-semibold text-primary hover:border-current transition-colors"
              >
                <Send className="w-4 h-4 text-gold" />
                <span>Telegram Atelier</span>
              </a>
              <a
                href="mailto:atelier@danielclothings.com"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-hairline bg-canvas text-xs font-semibold text-primary hover:border-current transition-colors"
              >
                <Mail className="w-4 h-4 text-gold" />
                <span>Email Studio</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="py-12 px-4 sm:px-8 max-w-[1280px] mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">
            Follow Us On Instagram <span className="text-gold">#DanielClothings</span>
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INSTAGRAM_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={onSelectLookbook}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-studio border border-hairline cursor-pointer"
              aria-label={`View ${tile.title} in lookbook`}
            >
              <EditorialImage
                src={tile.image}
                alt={tile.title}
                className="transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
