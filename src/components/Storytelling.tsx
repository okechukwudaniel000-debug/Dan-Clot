import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { STORY_CHAPTERS, type StoryChapter } from '../data/catalog';
import EditorialImage from './EditorialImage';

export default function Storytelling() {
  const [activeStory, setActiveStory] = useState<StoryChapter | null>(null);

  return (
    <section id="story" className="py-20 px-4 sm:px-8 bg-canvas">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
            Atelier Journal
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-primary">
            Heritage &amp; Craftsmanship Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STORY_CHAPTERS.map((story, index) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveStory(story)}
              className="group bg-surface border border-hairline rounded-xl overflow-hidden cursor-pointer flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200"
            >
              <div>
                <div className="aspect-[16/10] w-full bg-studio overflow-hidden">
                  <EditorialImage
                    src={story.image}
                    alt={story.title}
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-gold mb-2">{story.chapter}</p>
                  <h3 className="font-display text-xl font-semibold text-primary leading-snug">
                    {story.title}
                  </h3>
                  <p className="text-sm text-secondary mt-3 leading-relaxed">
                    {story.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary group-hover:text-gold transition-colors">
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStory(null)}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-surface border border-hairline rounded-2xl overflow-hidden shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label={activeStory.title}
            >
              <div className="aspect-[16/9] w-full bg-studio">
                <EditorialImage src={activeStory.image} alt={activeStory.title} />
              </div>
              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                      {activeStory.chapter}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-primary mt-1.5">
                      {activeStory.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveStory(null)}
                    aria-label="Close story"
                    className="w-9 h-9 rounded-full border border-hairline flex items-center justify-center text-primary hover:border-current cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm sm:text-base text-secondary mt-4 leading-relaxed">
                  {activeStory.fullText}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  className="mt-6 px-6 py-2.5 rounded-full bg-[#111113] text-white dark:bg-[#F4F4F6] dark:text-[#09090B] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                >
                  Close Chapter
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
