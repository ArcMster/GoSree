import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function RSVPModal({ onClose, onToast }: { onClose: () => void, onToast: (msg: string) => void }) {
  const [rsvpForm, setRsvpForm] = useState({ name: '', attending: 'yes', guests: 1, message: '' });

  const handleRSVPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpForm.name.trim()) return;

    // Simulate saving to DB
    setTimeout(() => {
      onToast(`Thank you! Your RSVP has been received, ${rsvpForm.name}.`);
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/65 backdrop-blur-sm animate-fade-in">
      <div className="bg-wedding-cream rounded-3xl w-full max-w-lg border-2 border-wedding-gold overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-800 z-10"
        >
          <X size={24} />
        </button>

        <div className="p-6 md:p-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-wedding-rose">You are Cordially Invited</span>
            <h3 className="font-display text-3xl text-wedding-burgundy">RSVP to Celebration</h3>
            <div className="h-[1px] w-12 bg-wedding-gold mx-auto"></div>
          </div>

          <form onSubmit={handleRSVPSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-1">Your Full Name</label>
              <input 
                type="text" 
                value={rsvpForm.name}
                onChange={(e) => setRsvpForm({...rsvpForm, name: e.target.value})}
                placeholder="e.g. Gopika & Sreenath"
                className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-wedding-rose text-sm font-sans"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-1">Will You Attend?</label>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button"
                  onClick={() => setRsvpForm({...rsvpForm, attending: 'yes'})}
                  className={`py-3 rounded-xl border text-sm font-semibold transition font-sans ${rsvpForm.attending === 'yes' ? 'bg-wedding-burgundy text-wedding-cream border-wedding-burgundy' : 'bg-white border-stone-200 text-stone-700'}`}
                >
                  Joyfully Accept
                </button>
                <button 
                  type="button"
                  onClick={() => setRsvpForm({...rsvpForm, attending: 'no'})}
                  className={`py-3 rounded-xl border text-sm font-semibold transition font-sans ${rsvpForm.attending === 'no' ? 'bg-stone-200 text-stone-800 border-stone-300' : 'bg-white border-stone-200 text-stone-700'}`}
                >
                  Regretfully Decline
                </button>
              </div>
            </div>

            {rsvpForm.attending === 'yes' && (
              <div className="animate-fade-in-up">
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-1">Number of Attending Guests</label>
                <div className="flex items-center gap-3">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button 
                      key={num}
                      type="button"
                      onClick={() => setRsvpForm({...rsvpForm, guests: num})}
                      className={`flex-1 py-2 rounded-lg border text-xs font-semibold font-sans ${rsvpForm.guests === num ? 'bg-wedding-gold/20 border-wedding-gold text-wedding-burgundy' : 'bg-white border-stone-200'}`}
                    >
                      {num}{num === 5 && '+'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-1">Dietary Preferences or Notes</label>
              <input 
                type="text" 
                value={rsvpForm.message}
                onChange={(e) => setRsvpForm({...rsvpForm, message: e.target.value})}
                placeholder="e.g. Vegetarian, nut allergy, excited for Sadya!"
                className="w-full px-4 py-3 bg-white border border-stone-200 rounded-xl focus:outline-none focus:border-wedding-rose text-sm font-sans"
              />
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-wedding-burgundy text-wedding-cream rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-wedding-rose transition shadow-md mt-4 font-sans"
            >
              Confirm My Attendance
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
