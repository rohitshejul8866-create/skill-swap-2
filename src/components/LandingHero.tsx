import React from 'react';
import { useStore } from '../store';
import { SkillCategory, SkillOffer } from '../types';
import { ArrowRight, Sparkles, Star, Clock, Coins, ShieldCheck, Zap, ChevronLeft, ChevronRight } from 'lucide-react';

interface LandingHeroProps {
  onSelectCategory: (cat: SkillCategory | 'All') => void;
  onExploreClick: () => void;
  onSelectOffer: (offer: SkillOffer) => void;
}

const CATEGORIES: { name: SkillCategory | 'All'; icon: string; count: number }[] = [
  { name: 'Programming', icon: '💻', count: 12 },
  { name: 'UI/UX Design', icon: '🎨', count: 8 },
  { name: 'Languages', icon: '🗣️', count: 6 },
  { name: 'Music & Audio', icon: '🎸', count: 7 },
  { name: 'Data Science', icon: '📊', count: 9 },
  { name: 'Writing & Content', icon: '✍️', count: 5 },
];

export const LandingHero: React.FC<LandingHeroProps> = ({ onSelectCategory, onExploreClick, onSelectOffer }) => {
  const { currentMember, getMemberBalance, offers } = useStore();
  const balance = getMemberBalance(currentMember.id);
  const featuredOffers = offers.slice(0, 5);

  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="space-y-16 pb-12">
      
      {/* Marquee Banner */}
      <div className="bg-[#09090B] text-[#D2E823] py-2.5 overflow-hidden border-b-2 border-[#09090B]">
        <div className="animate-marquee whitespace-nowrap font-display text-xs tracking-wider flex items-center gap-8">
          <span>★ TEACH ONE HOUR · LEARN ONE HOUR ★</span>
          <span>NO MONEY NEEDED · TIME CREDITS ONLY</span>
          <span>10 STARTING CREDITS FOR NEW STUDENTS</span>
          <span>100% FAIR PEER EXCHANGE</span>
          <span>★ TEACH ONE HOUR · LEARN ONE HOUR ★</span>
          <span>NO MONEY NEEDED · TIME CREDITS ONLY</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#D2E823] border-2 border-[#09090B] px-3 py-1 shadow-[2px_2px_0_#09090B] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#09090B]" />
              Roll No. 26010400042 • Student Time-Credit Exchange
            </div>

            <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.05] text-[#09090B]">
              TEACH A SKILL.<br />
              LEARN A SKILL.
            </h1>

            <p className="text-lg md:text-xl text-zinc-700 max-w-xl font-medium leading-relaxed">
              Every student knows something valuable. Trade your expertise for time credits and master new languages, coding tools, design systems, and instruments without spending cash.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="neo-button bg-[#D2E823] px-6 py-3.5 text-base flex items-center gap-2 hover:bg-[#c4d81b]"
              >
                Browse Marketplace <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 text-sm font-bold text-zinc-800">
                <div className="flex -space-x-2">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" className="w-8 h-8 rounded-full border-2 border-[#09090B] object-cover" alt="Student" />
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" className="w-8 h-8 rounded-full border-2 border-[#09090B] object-cover" alt="Student" />
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80" className="w-8 h-8 rounded-full border-2 border-[#09090B] object-cover" alt="Student" />
                </div>
                <span>400+ Active Students</span>
              </div>
            </div>

            {/* Quick Stats Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t-2 border-[#09090B]">
              <div>
                <div className="font-display text-2xl text-[#09090B]">12+</div>
                <div className="text-xs font-bold text-zinc-600">Expert Skill Offers</div>
              </div>
              <div>
                <div className="font-display text-2xl text-[#09090B]">10 Cr</div>
                <div className="text-xs font-bold text-zinc-600">Starting Balance</div>
              </div>
              <div>
                <div className="font-display text-2xl text-[#09090B]">2h</div>
                <div className="text-xs font-bold text-zinc-600">Fair Cancellation Rule</div>
              </div>
            </div>

          </div>

          {/* Right Illustrated Card & Wallet Box */}
          <div className="lg:col-span-5 relative">
            <div className="neo-box bg-white p-6 md:p-8 space-y-6 relative z-10">
              
              <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-4">
                <div className="flex items-center gap-3">
                  <img src={currentMember.avatar} alt={currentMember.name} className="w-12 h-12 rounded-full border-2 border-[#09090B] object-cover" />
                  <div>
                    <h3 className="font-display text-base text-[#09090B]">{currentMember.name}</h3>
                    <p className="text-xs font-bold text-zinc-500">{currentMember.role}</p>
                  </div>
                </div>
                <span className="bg-[#D2E823] border-2 border-[#09090B] px-2.5 py-1 text-xs font-bold">Active Member</span>
              </div>

              {/* Overlapping Wallet Card */}
              <div className="neo-box-accent p-5 transform hover:scale-[1.02] transition-transform animate-float">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Coins className="w-6 h-6 text-[#09090B]" />
                    <span className="font-display text-sm tracking-tight">Time Credit Wallet</span>
                  </div>
                  <span className="text-xs font-bold bg-[#09090B] text-[#D2E823] px-2 py-0.5">Live Balance</span>
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-display text-4xl text-[#09090B]">{balance}</span>
                  <span className="text-sm font-bold text-zinc-800">Credits Available</span>
                </div>
                <div className="mt-3 text-xs font-medium text-zinc-800 border-t border-[#09090B]/20 pt-2 flex items-center justify-between">
                  <span>Ledger Status: Fully Reconciled</span>
                  <ShieldCheck className="w-4 h-4 text-[#09090B]" />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs font-medium text-zinc-700">
                  <Zap className="w-4 h-4 text-[#09090B] shrink-0 mt-0.5" />
                  <span>Immediate credit deduction on booking with unique verification IDs.</span>
                </div>
                <div className="flex items-start gap-3 text-xs font-medium text-zinc-700">
                  <Clock className="w-4 h-4 text-[#09090B] shrink-0 mt-0.5" />
                  <span>Full refund &ge; 2 hours before session; 50% rounded down within 2 hours.</span>
                </div>
              </div>

            </div>

            {/* Decorative background shadow box */}
            <div className="absolute inset-0 bg-[#D2E823] border-2 border-[#09090B] translate-x-3 translate-y-3 z-0"></div>
          </div>

        </div>
      </div>

      {/* Bento Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl text-[#09090B]">Explore by Category</h2>
          <button 
            onClick={() => onSelectCategory('All')} 
            className="text-xs font-bold underline hover:text-zinc-600"
          >
            View All Offers →
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => {
                onSelectCategory(cat.name);
                onExploreClick();
              }}
              className="neo-box p-4 text-left hover:bg-[#D2E823]/20 transition-all flex flex-col justify-between group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <div>
                <h3 className="font-display text-sm text-[#09090B] mb-1">{cat.name}</h3>
                <span className="text-xs font-bold text-zinc-500">{cat.count} offers</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Skills Horizontal Strip */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl text-[#09090B]">Featured Skills</h2>
            <p className="text-sm font-medium text-zinc-600">Top-rated peer sessions ready for immediate booking.</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => scroll('left')}
              className="p-2.5 bg-white border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] hover:translate-x-0.5 hover:translate-y-0.5"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-2.5 bg-white border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] hover:translate-x-0.5 hover:translate-y-0.5"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 pt-1 px-1 scrollbar-none snap-x"
        >
          {featuredOffers.map(offer => {
            const openSlots = offer.slots.filter(s => !s.isBooked && new Date(s.startTime) > new Date()).length;
            const isFullyBooked = openSlots === 0;

            return (
              <div 
                key={offer.id}
                className="min-w-[320px] max-w-[320px] neo-box bg-white p-6 flex flex-col justify-between snap-start shadow-[8px_8px_0_#09090B]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider bg-[#D2E823] border border-[#09090B] px-2 py-0.5">
                      {offer.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-[#09090B]" />
                      <span>{offer.rating}</span>
                      <span className="text-zinc-400">({offer.ratingCount})</span>
                    </div>
                  </div>

                  <h3 className="font-display text-base text-[#09090B] mb-2 line-clamp-2">{offer.title}</h3>
                  <p className="text-xs text-zinc-600 line-clamp-2 mb-4">{offer.description}</p>
                </div>

                <div className="space-y-4 pt-4 border-t-2 border-[#09090B]/10">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <div className="flex items-center gap-1 text-zinc-700">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{offer.durationMinutes} mins</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#09090B]">
                      <Coins className="w-3.5 h-3.5" />
                      <span>{offer.creditCost} Credits</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={offer.mentorAvatar} alt={offer.mentorName} className="w-7 h-7 rounded-full border border-[#09090B] object-cover" />
                      <span className="text-xs font-bold text-zinc-800">{offer.mentorName}</span>
                    </div>

                    <button
                      onClick={() => onSelectOffer(offer)}
                      disabled={isFullyBooked}
                      className={`px-3 py-1.5 text-xs font-bold border-2 border-[#09090B] transition-all ${
                        isFullyBooked 
                          ? 'bg-zinc-200 text-zinc-500 cursor-not-allowed shadow-none' 
                          : 'bg-[#D2E823] shadow-[2px_2px_0_#09090B] hover:translate-x-0.5 hover:translate-y-0.5'
                      }`}
                    >
                      {isFullyBooked ? 'Fully Booked' : `${openSlots} Slots Open`}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
