import React, { useState, useEffect } from 'react';

export default function Hero({ onRSVPClick }: { onRSVPClick: () => void }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const weddingDate = new Date('Feb 13, 2027 09:00:00').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4 md:px-12 bg-stone-50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-wedding-cream opacity-90 z-0"></div>
      
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Invitation Text Frame */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6 md:space-y-8 order-2 lg:order-1 animate-fade-in-up">
          <div className="space-y-2">
            <span className="font-sans text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-wedding-rose">We Are Getting Hitched</span>
            <div className="h-[2px] w-24 bg-wedding-gold mx-auto lg:mx-0 mt-2"></div>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-wedding-burgundy font-light tracking-wide leading-none">
            Sreenath <br className="hidden md:inline"/>
            <span className="font-serif italic text-wedding-rose text-4xl md:text-5xl lg:text-6xl my-2 block">&amp;</span> 
            Gopika
          </h1>

          <p className="font-serif text-lg md:text-2xl text-stone-600 max-w-lg mx-auto lg:mx-0 italic font-light">
            "Love is our Greatest Adventure, and we can’t wait to start this journey together."
          </p>

          {/* Countdown Widget */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-wedding-gold/20 max-w-md mx-auto lg:mx-0">
            <p className="font-sans text-xs uppercase tracking-widest text-wedding-rose font-bold mb-3 text-center sm:text-left">Counting Down to Feb 13, 2027</p>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="p-2 bg-wedding-cream rounded-xl">
                <span className="font-serif text-3xl font-bold text-wedding-burgundy block">{timeLeft.days}</span>
                <span className="text-[10px] uppercase text-stone-500 font-medium">Days</span>
              </div>
              <div className="p-2 bg-wedding-cream rounded-xl">
                <span className="font-serif text-3xl font-bold text-wedding-burgundy block">{timeLeft.hours}</span>
                <span className="text-[10px] uppercase text-stone-500 font-medium">Hours</span>
              </div>
              <div className="p-2 bg-wedding-cream rounded-xl">
                <span className="font-serif text-3xl font-bold text-wedding-burgundy block">{timeLeft.minutes}</span>
                <span className="text-[10px] uppercase text-stone-500 font-medium">Mins</span>
              </div>
              <div className="p-2 bg-wedding-cream rounded-xl">
                <span className="font-serif text-3xl font-bold text-wedding-burgundy block">{timeLeft.seconds}</span>
                <span className="text-[10px] uppercase text-stone-500 font-medium">Secs</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button 
              onClick={onRSVPClick}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-wedding-burgundy text-wedding-cream text-sm font-semibold tracking-widest uppercase hover:bg-wedding-rose transition shadow-xl border border-wedding-gold/20"
            >
              Share Attendance / RSVP
            </button>
            <a 
              href="#guestbook" 
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-stone-800 text-sm font-semibold tracking-widest uppercase hover:bg-stone-50 transition border border-stone-200 shadow-md text-center"
            >
              Leave a Blessing
            </a>
          </div>
        </div>

        {/* Invitation Card Image - GoSree2.png */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
          <div className="relative group p-3 bg-white rounded-[2rem] shadow-2xl rotate-2 transition duration-500 hover:rotate-0 max-w-sm md:max-w-md w-full">
            <div className="absolute inset-0 bg-gradient-to-tr from-wedding-gold/20 to-wedding-rose/20 rounded-[2rem] opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <img 
              src="https://i.ibb.co/cSGMdsZ7/ourfav.jpg" 
              alt="Sreenath and Gopika - Save the Date Poster" 
              className="rounded-[1.7rem] w-full h-auto object-cover border border-stone-100 min-h-[400px] bg-stone-100 object-center"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x1000/F3E5AB/581825?text=GoSree+Save+The+Date+Feb+13+2027'; }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
