import React from 'react';
import { MapPin, Utensils, Music, ExternalLink } from 'lucide-react';

const VENUE_NAME = 'Village Canopy, Kumbalangi';
const VENUE_URL = 'https://share.google/oylsZMyoqU1ENFjGH';

export default function Details() {
  return (
    <section id="details" className="py-20 bg-stone-50 border-t border-wedding-gold/10 relative">
      <div className="max-w-6xl mx-auto px-4 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-wedding-rose">The Celebration</span>
          <h2 className="font-display text-4xl md:text-5xl text-wedding-burgundy font-light">Event Timeline</h2>
          <div className="h-[2px] w-16 bg-wedding-gold mx-auto mt-4"></div>
          <a
            href={VENUE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 pt-2 font-sans text-xs font-semibold tracking-widest uppercase text-wedding-burgundy hover:text-wedding-rose transition underline decoration-wedding-gold/60 underline-offset-4"
          >
            <MapPin size={15} className="text-wedding-rose shrink-0" />
            <span>{VENUE_NAME}</span>
            <ExternalLink size={13} className="shrink-0 opacity-70" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Event 1 */}
          <div className="bg-white rounded-3xl p-8 border border-wedding-gold/20 shadow-lg text-center space-y-4 hover:shadow-xl transition relative group mt-6 md:mt-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-wedding-burgundy text-wedding-cream w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-lg border-2 border-wedding-gold">
              1
            </div>
            <div className="pt-4 font-serif text-2xl font-bold text-wedding-burgundy">Muhurtham</div>
            <p className="font-sans text-xs tracking-widest text-wedding-rose font-bold uppercase">February 13, 2027</p>
            <div className="h-[1px] w-16 bg-wedding-goldLight mx-auto"></div>
            <p className="font-serif italic text-stone-500">05:00 PM onwards</p>
            <p className="font-sans text-xs text-stone-600 leading-relaxed">
              The sacred wedding rituals, exchanging of garlands, and blessings of elders.
            </p>
            <a
              href={VENUE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-wedding-rose hover:text-wedding-burgundy font-semibold text-xs tracking-widest uppercase transition hover:underline underline-offset-4"
            >
              <MapPin size={16} className="shrink-0" /> <span>{VENUE_NAME}</span>
            </a>
          </div>

          {/* Event 2 */}
          <div className="bg-white rounded-3xl p-8 border border-wedding-gold/20 shadow-lg text-center space-y-4 hover:shadow-xl transition relative group mt-10 md:mt-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-wedding-burgundy text-wedding-cream w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-lg border-2 border-wedding-gold">
              2
            </div>
            <div className="pt-4 font-serif text-2xl font-bold text-wedding-burgundy">The Grand Feast</div>
            <p className="font-sans text-xs tracking-widest text-wedding-rose font-bold uppercase">February 13, 2027</p>
            <div className="h-[1px] w-16 bg-wedding-goldLight mx-auto"></div>
            <p className="font-serif italic text-stone-500">07:00 PM onwards</p>
            <p className="font-sans text-xs text-stone-600 leading-relaxed">
              Join us for the feast, celebrating our union with delightful culinary flavors and warm conversations.
            </p>
            <a
              href={VENUE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-wedding-rose hover:text-wedding-burgundy font-semibold text-xs tracking-widest uppercase transition hover:underline underline-offset-4"
            >
              <Utensils size={16} className="shrink-0" /> <span>{VENUE_NAME}</span>
            </a>
          </div>

          {/* Event 3 */}
          <div className="bg-white rounded-3xl p-8 border border-wedding-gold/20 shadow-lg text-center space-y-4 hover:shadow-xl transition relative group mt-10 lg:mt-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-wedding-burgundy text-wedding-cream w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-lg border-2 border-wedding-gold">
              3
            </div>
            <div className="pt-4 font-serif text-2xl font-bold text-wedding-burgundy">Reception & Dance</div>
            <p className="font-sans text-xs tracking-widest text-wedding-rose font-bold uppercase">February 13, 2027</p>
            <div className="h-[1px] w-16 bg-wedding-goldLight mx-auto"></div>
            <p className="font-serif italic text-stone-500">08:00 PM onwards</p>
            <p className="font-sans text-xs text-stone-600 leading-relaxed">
              An intimate evening filled with joy, music, and hearty laughs. Let's make it a night to remember!
            </p>
            <a
              href={VENUE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-wedding-rose hover:text-wedding-burgundy font-semibold text-xs tracking-widest uppercase transition hover:underline underline-offset-4"
            >
              <Music size={16} className="shrink-0" /> <span>{VENUE_NAME}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
