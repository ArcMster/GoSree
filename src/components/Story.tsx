import React from 'react';
import { Camera, Map, Heart } from 'lucide-react';

export default function Story() {
  return (
    <section id="about" className="py-20 bg-wedding-cream border-t border-wedding-gold/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="font-sans text-xs font-bold tracking-[0.3em] uppercase text-wedding-rose">Our Journey</span>
          <h2 className="font-display text-4xl md:text-5xl text-wedding-burgundy font-light">Parallel Lines</h2>
          <p className="font-serif text-lg text-stone-600 italic">"Some souls are destined to orbit each other long before they ever collide."</p>
          <div className="h-[2px] w-16 bg-wedding-gold mx-auto mt-4"></div>
        </div>

        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Traditional Elegant Image - gosree1.jpeg */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative p-4 bg-white rounded-3xl shadow-2xl max-w-md w-full">
                <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-wedding-gold rounded-tl-3xl pointer-events-none"></div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-wedding-gold rounded-br-3xl pointer-events-none"></div>
                <img 
                  src="https://i.ibb.co/359F1Rdk/Us-Gibli.webp" 
                  alt="Gopika and Sreenath Studio Ghibli style" 
                  className="rounded-2xl w-full h-auto object-cover min-h-[400px] bg-stone-100 object-center"
                  onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x900/581825/FCF9F2?text=Gopika+and+Sreenath'; }}
                />
              </div>
            </div>

            {/* Couple Stories - Part 1 */}
            <div className="lg:col-span-6 space-y-8">
              <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base">
                For years, they were two parallel lines cutting through the exact same crowded city. They traveled the same roads every morning, grabbed coffee at the same local spots, and sat in the very same dim theaters, completely oblivious to the person sitting just a few rows away. They shared a zip code, but their worlds were oceans apart.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-full bg-wedding-goldLight/20 text-wedding-gold"><Camera size={20} /></span>
                  <h3 className="font-serif text-2xl font-bold text-wedding-burgundy">Two Lives, Two Horizons</h3>
                </div>
                <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base">
                  Their origins belonged to different corners of Kerala. Gopika, born in Karoor, Thrissur, was a whirlwind of athletic energy from the start. Her childhood was defined by the red dirt of sports fields, early morning drills, and an unyielding competitive drive. She moved cities to chase her athletic dreams, rapidly transforming into one of the state's elite athletes. Her hard work paid off in a spectacular haul of medals at the school, state, and national levels. As the proud captain of Kerala's Women Softball team, she led them to a national championship. Having conquered the field, her next aspiration was stability and public service—a goal she realized when she secured a government position at the Taluk Office in Chalakudy.
                </p>
                <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base mt-4">
                  Sreenath, born in Palluruthy, Ernakulam, lived a teenage life driven by curiosity rather than a single track. He was a creative chameleon. Initially, he wanted to be a writer, a passion that led him to switch schools. There, the wonders of science captured his imagination, shifting his ambition toward becoming a scientist and leading him to pursue a Bachelor of Science. But fate had one more pivot in store: a fascination with microprocessors opened the door to the world of programming. Sreenath found his true calling in logic and code. He graduated as his batch topper, landed a coveted role at Infosys, and later transitioned to a company called inTEUtion, driven by a deep desire to build, create, and leave an impact on the world.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
            <div className="lg:col-span-6 space-y-8 order-2 lg:order-1">
               <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-full bg-wedding-goldLight/20 text-wedding-gold"><Map size={20} /></span>
                    <h3 className="font-serif text-2xl font-bold text-wedding-burgundy">The Digital Spark</h3>
                  </div>
                  <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base">
                    Two distinct forces—one grounded in discipline, teamwork, and public service; the other fueled by innovation, code, and entrepreneurial dreams. They were completely out of sync, until a digital algorithm and a ticking clock intervened.
                  </p>
                  <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base">
                    In the beginning of 2025, one day both Gopika and Sreenath installed Bumble to find a new partner. 
                    <br/><br/>
                    Sreenath’s subscription was down to the wire, but fate only needs a fraction of a second to rewrite a story. Facing a strict limitation, he came across a profile that stood out from the endless digital noise. Taking a leap of faith, he used one of the messages to send her: <strong>"I've seen your Instagram profile, your contents are really impressive"</strong>. This single message made them cross paths.
                  </p>
                  
                  <div className="mt-6 flex justify-center lg:justify-start">
                    <div className="relative p-2 bg-white rounded-2xl shadow-md max-w-[280px] rotate-[-2deg]">
                      <img 
                        src="https://i.ibb.co/F4dpR7F7/first-Message.jpg" 
                        alt="The first message" 
                        className="rounded-xl w-full h-auto object-cover border border-stone-100"
                      />
                      <div className="mt-2 font-serif text-xs italic text-stone-500 text-center">The Digital Spark</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-full bg-wedding-goldLight/20 text-wedding-gold"><Heart size={20} /></span>
                    <h3 className="font-serif text-2xl font-bold text-wedding-burgundy">The Beautiful Mess of Forever</h3>
                  </div>
                  <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base">
                    What followed wasn't a seamless fairy tale, but something much better: it was real. That single notification sparked an intense connection. They started to chat, became friends, fell in love, they fought, they broke up and took a break of almost half a year, then started talking again.
                  </p>
                  <p className="text-stone-600 leading-relaxed font-sans text-sm md:text-base">
                    The time apart didn't fade their bond; it only proved how deeply it ran. The space between them showed them that the noise of the world was nothing compared to the quiet certainty of what they shared. They had good days, bad days, worst days, still they choose each other and finally they are getting married.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="relative p-2 bg-white rounded-2xl shadow-md rotate-2">
                       <img src="https://i.ibb.co/nqBg5gBT/Favourite.jpg" alt="Favourite Memory Animated" className="rounded-xl w-full h-auto object-cover aspect-square border border-stone-100" />
                    </div>
                    <div className="relative p-2 bg-white rounded-2xl shadow-md rotate-[-1deg]">
                       <img src="https://i.ibb.co/4R1RRcdx/first-Photo.jpg" alt="First Photo Together" className="rounded-xl w-full h-auto object-cover aspect-[4/5] border border-stone-100"/>
                    </div>
                  </div>
                  <div className="bg-white/80 p-6 rounded-2xl border border-wedding-gold/20 shadow-lg italic font-serif text-stone-600 mt-6 text-center">
                    "The parallel lines have finally converged, and the next chapter is just beginning."
                  </div>
                </div>
            </div>

            {/* US portrait */}
            <div className="lg:col-span-6 flex flex-col items-center order-1 lg:order-2 space-y-8">
              <div className="relative w-full max-w-md p-4 bg-white rounded-[2rem] shadow-xl">
                <div className="absolute inset-0 bg-wedding-goldLight/5 rounded-[2rem] border border-wedding-gold/20 pointer-events-none"></div>
                <img 
                    src="https://i.ibb.co/M5c6fHvN/US.jpg" 
                    alt="Goyi & Sree" 
                    className="rounded-[1.7rem] w-full h-auto object-cover min-h-[400px] bg-stone-100 object-center"
                    onError={(e) => { e.currentTarget.src = 'https://placehold.co/600x800/F3E5AB/8C304F?text=Goyi+and+Sree'; }}
                />
                <div className="mt-4 font-serif text-sm italic text-stone-500 text-center">Together, we paint our own vibrant world.</div>

                <div className="mt-8 relative w-full max-w-sm p-3 bg-white rounded-2xl shadow-lg rotate-2">
                   <img src="https://i.ibb.co/WW12V4rp/WE.jpg" alt="We" className="rounded-xl w-full h-auto object-cover border border-stone-100" />
                   <div className="mt-2 font-serif text-xs italic text-stone-500 text-center">You are my favorite shade of life.</div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
