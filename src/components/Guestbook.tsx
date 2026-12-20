import React, { useState, useEffect } from 'react';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, increment, serverTimestamp } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../firebase';

type Wish = {
  id: string;
  name: string;
  message: string;
  design: string;
  relationship: string;
  likes: number;
  timestamp: number;
};

export default function Guestbook({ onToast }: { onToast: (msg: string, type?: 'success' | 'error') => void }) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [newWish, setNewWish] = useState({ name: '', message: '', design: 'gold', relationship: 'Friend' });

  useEffect(() => {
    const q = query(collection(db, 'wishes'), orderBy('timestamp', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const wishesData: Wish[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        wishesData.push({
          id: doc.id,
          name: data.name || '',
          message: data.message || '',
          design: data.design || 'gold',
          relationship: data.relationship || 'Friend',
          likes: data.likes || 0,
          timestamp: data.timestamp || Date.now(),
        });
      });
      setWishes(wishesData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'wishes');
    });

    return () => unsubscribe();
  }, []);

  const handlePostWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWish.name.trim() || !newWish.message.trim()) {
      onToast("Please write both your name and a heartwarming wish!", "error");
      return;
    }

    try {
      await addDoc(collection(db, 'wishes'), {
        name: newWish.name,
        message: newWish.message,
        design: newWish.design,
        relationship: newWish.relationship,
        likes: 0,
        timestamp: Date.now()
      });
      onToast("Your warm blessing is posted on Goyi & Sree's Wall!");
      setNewWish({ name: '', message: '', design: 'gold', relationship: 'Friend' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'wishes');
    }
  };

  const handleLike = async (wishId: string) => {
    try {
      const wishRef = doc(db, 'wishes', wishId);
      await updateDoc(wishRef, {
        likes: increment(1)
      });
      onToast("Flower petal tossed on this message! 🌸");
    } catch (error) {
       handleFirestoreError(error, OperationType.UPDATE, `wishes/${wishId}`);
    }
  };

  return (
    <section id="guestbook" className="py-20 bg-wedding-cream border-t border-wedding-gold/10 relative">
      <div className="max-w-6xl mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Wish form */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-wedding-rose">Interactive Guestbook</span>
              <h2 className="font-display text-4xl text-wedding-burgundy font-light">Bless the Couple</h2>
              <p className="text-sm text-stone-600 leading-relaxed font-sans">
                Share your sweet stories, advice for Goyi & Sree, or send an interactive wedding card directly to their love wall!
              </p>
            </div>

            <form onSubmit={handlePostWish} className="bg-white rounded-3xl p-6 md:p-8 border border-wedding-gold/20 shadow-xl space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-2">Your Name</label>
                <input 
                  type="text" 
                  value={newWish.name}
                  onChange={(e) => setNewWish({...newWish, name: e.target.value})}
                  placeholder="e.g. Rahul, Vineetha & family"
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-wedding-rose text-sm font-sans"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-2">Your Relationship / Group</label>
                <select 
                  value={newWish.relationship}
                  onChange={(e) => setNewWish({...newWish, relationship: e.target.value})}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-wedding-rose text-sm font-sans"
                >
                  <option value="Friend">Friend</option>
                  <option value="Best Friend">Best Friend</option>
                  <option value="Family Member">Family</option>
                  <option value="Well Wisher">Well Wisher</option>
                  <option value="Colleague">Colleague</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-2">Your Beautiful Wish / Memory</label>
                <textarea 
                  value={newWish.message}
                  onChange={(e) => setNewWish({...newWish, message: e.target.value})}
                  placeholder="Write your funny stories, congratulations, or marriage tips here..."
                  rows={4}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:border-wedding-rose text-sm font-sans"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-600 mb-2">Select Card Accent Style</label>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                  <button 
                    type="button"
                    onClick={() => setNewWish({...newWish, design: 'gold'})}
                    className={`py-2 rounded-xl border text-xs font-semibold ${newWish.design === 'gold' ? 'bg-wedding-goldLight/30 border-wedding-gold text-wedding-burgundy' : 'bg-stone-50 border-stone-200'}`}
                  >
                    ✨ Gold
                  </button>
                  <button 
                    type="button"
                    onClick={() => setNewWish({...newWish, design: 'burgundy'})}
                    className={`py-2 rounded-xl border text-xs font-semibold ${newWish.design === 'burgundy' ? 'bg-wedding-rose/10 border-wedding-rose text-wedding-rose' : 'bg-stone-50 border-stone-200'}`}
                  >
                    🍷 Burgundy
                  </button>
                  <button 
                    type="button"
                    onClick={() => setNewWish({...newWish, design: 'sage'})}
                    className={`py-2 rounded-xl border text-xs font-semibold ${newWish.design === 'sage' ? 'bg-wedding-sage/20 border-wedding-sage text-stone-800' : 'bg-stone-50 border-stone-200'}`}
                  >
                    🌿 Sage
                  </button>
                  <button 
                    type="button"
                    onClick={() => setNewWish({...newWish, design: 'watercolor'})}
                    className={`py-2 rounded-xl border text-xs font-semibold ${newWish.design === 'watercolor' ? 'bg-purple-50 border-purple-300 text-purple-800' : 'bg-stone-50 border-stone-200'}`}
                  >
                    🎨 Tint
                  </button>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-wedding-burgundy text-wedding-cream rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-wedding-rose transition shadow-md"
              >
                Pin Wish to Memory Wall
              </button>
            </form>
          </div>

          {/* Wishes List Masonry */}
          <div className="lg:col-span-7 space-y-6 lg:pl-12">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-wedding-burgundy">Blessings & Stories ({wishes.length})</h3>
              <button 
                onClick={() => onToast("You showered love & petals! ✨")}
                className="text-xs font-semibold text-wedding-rose hover:underline flex items-center gap-1.5"
              >
                🌸 Shower Blessings
              </button>
            </div>

            {/* Scrollable Love Wall */}
            <div className="max-h-[600px] overflow-y-auto space-y-4 pr-2 pb-4">
              {wishes.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 border border-wedding-gold/10 text-center text-stone-500">
                  No wishes yet. Be the first to leave Goyi & Sree a warm note!
                </div>
              ) : (
                wishes.map((wish) => {
                  let designClass = "bg-amber-50/50 border-wedding-gold/30";
                  if (wish.design === 'burgundy') designClass = "bg-rose-50/50 border-wedding-rose/20";
                  if (wish.design === 'sage') designClass = "bg-emerald-50/50 border-wedding-sage/30";
                  if (wish.design === 'watercolor') designClass = "bg-purple-50/40 border-purple-200";

                  return (
                    <div 
                      key={wish.id} 
                      className={`p-6 rounded-2xl border ${designClass} shadow-md hover:shadow-lg transition space-y-4 relative overflow-hidden`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="font-serif text-lg font-bold text-wedding-burgundy">{wish.name}</h4>
                          <span className="text-[10px] uppercase font-bold tracking-wider text-wedding-rose bg-white px-2 py-0.5 rounded border border-stone-100 inline-block mt-1">
                            {wish.relationship || 'Guest'}
                          </span>
                        </div>
                        <span className="text-xs text-stone-400">
                          {new Date(wish.timestamp).toLocaleDateString()}
                        </span>
                      </div>

                      <p className="font-sans text-stone-700 text-sm italic leading-relaxed whitespace-pre-wrap">
                        "{wish.message}"
                      </p>

                      <div className="flex items-center justify-between pt-2 border-t border-stone-200/40">
                        <button 
                          onClick={() => handleLike(wish.id)}
                          className="flex items-center gap-2 text-xs font-semibold text-wedding-rose hover:scale-105 transition"
                        >
                          <span>🌸 Heart This</span>
                          <span className="bg-white px-2 py-0.5 rounded-full border border-stone-200 text-stone-600">
                            {wish.likes || 0}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
