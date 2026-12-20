import React, { useState, useRef, useEffect } from 'react';
import { VolumeX, Volume2, Sparkles } from 'lucide-react';
import YouTube from 'react-youtube';
import PetalRain from './components/PetalRain';
import Hero from './components/Hero';
import Story from './components/Story';
import Details from './components/Details';
import Guestbook from './components/Guestbook';
import RSVPModal from './components/RSVPModal';

export default function App() {
  const [isMuted, setIsMuted] = useState(true);
  const [showRSVPModal, setShowRSVPModal] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: string} | null>(null);
  const [playerInfo, setPlayerInfo] = useState<any>(null);

  const showToast = (message: string, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const toggleAudio = () => {
    if (isMuted) {
      setIsMuted(false);
      showToast("Music enabled 🎵 Enjoy the celebration vibe!");
      if (playerInfo) {
        playerInfo.playVideo();
      }
    } else {
      setIsMuted(true);
      if (playerInfo) {
        playerInfo.pauseVideo();
      }
    }
  };

  const onReady = (event: any) => {
    setPlayerInfo(event.target);
  };

  return (
    <div className="relative min-h-screen">
      <PetalRain />

      <div className="hidden">
        <YouTube 
          videoId="ryD8BqVexJI" 
          opts={{
            playerVars: {
              autoplay: 0,
              controls: 0,
              loop: 1,
              playlist: 'ryD8BqVexJI'
            }
          }}
          onReady={onReady} 
        />
      </div>

      {notification && (
        <div className="fixed top-6 right-6 z-[60] flex items-center gap-3 bg-wedding-burgundy text-wedding-cream px-6 py-4 rounded-xl shadow-2xl border-2 border-wedding-gold/30 animate-fade-in-up">
          <Sparkles className="w-5 h-5 text-wedding-gold" />
          <span className="font-medium text-sm md:text-base font-sans">{notification.message}</span>
        </div>
      )}

      {/* Navigation */}
      <div className="sticky top-0 z-40 bg-wedding-cream/95 backdrop-blur-md border-b border-wedding-gold/10 px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-serif text-2xl font-bold tracking-widest text-wedding-burgundy">G & S</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-sans font-medium text-xs uppercase tracking-widest text-stone-600">
          <a href="#hero" className="hover:text-wedding-rose transition">Save The Date</a>
          <a href="#about" className="hover:text-wedding-rose transition">Our Journey</a>
          <a href="#details" className="hover:text-wedding-rose transition">Timeline</a>
          <a href="#guestbook" className="hover:text-wedding-rose transition">Love Notes</a>
        </nav>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleAudio}
            className="p-2.5 rounded-full bg-stone-100 hover:bg-wedding-goldLight/20 text-stone-700 transition"
            title="Toggle Romantic Backdrop Music"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <button 
            onClick={() => setShowRSVPModal(true)}
            className="px-5 py-2 rounded-full bg-wedding-burgundy text-wedding-cream text-xs font-bold uppercase tracking-widest hover:bg-wedding-rose transition shadow-md border border-wedding-gold/20"
          >
            RSVP
          </button>
        </div>
      </div>

      <Hero onRSVPClick={() => setShowRSVPModal(true)} />
      <Story />
      <Details />
      <Guestbook onToast={showToast} />

      {showRSVPModal && (
        <RSVPModal onClose={() => setShowRSVPModal(false)} onToast={showToast} />
      )}

      {/* Footer */}
      <footer className="py-16 bg-wedding-burgundy text-wedding-cream text-center relative border-t-2 border-wedding-gold">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="font-serif text-4xl italic text-wedding-goldLight tracking-widest">G & S</div>
          <div className="h-[1px] w-24 bg-wedding-goldLight/20 mx-auto"></div>
          
          <h3 className="font-display text-2xl md:text-3xl font-light">Sreenath & Gopika</h3>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-wedding-goldLight">February 13, 2027</p>
          <p className="font-sans text-xs tracking-[0.15em] uppercase text-stone-200">
            <a
              href="https://share.google/oylsZMyoqU1ENFjGH"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-wedding-goldLight transition underline decoration-wedding-goldLight/40 underline-offset-4"
            >
              Village Canopy, Kumbalangi
            </a>
          </p>
          
          <div className="flex justify-center gap-6 text-xs text-stone-300 font-sans">
            <span>#GoyiSreeAdventure</span>
            <span>#SreeGoyiWedding2027</span>
          </div>

          <div className="text-[10px] text-stone-400 font-sans pt-8">
            Designed with love. Ready to share stories & blessings forever.
            <br />
            &copy; Finearch
          </div>
        </div>
      </footer>
    </div>
  );
}
