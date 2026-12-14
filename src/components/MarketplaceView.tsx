import React, { useState } from 'react';
import { useStore } from '../store';
import { SkillOffer, SkillCategory, SkillLevel, TimeSlot } from '../types';
import { Search, Filter, ArrowUpDown, Star, Clock, Coins, CheckCircle2, AlertCircle, X, ShieldAlert } from 'lucide-react';
import { Confetti } from './Confetti';

interface MarketplaceViewProps {
  initialCategoryFilter?: SkillCategory | 'All';
  selectedOfferToBook?: SkillOffer | null;
  onClearSelectedOffer?: () => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({ 
  initialCategoryFilter = 'All',
  selectedOfferToBook = null,
  onClearSelectedOffer = () => {}
}) => {
  const { offers, currentMember, getMemberBalance, bookSlot } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<SkillCategory | 'All'>(initialCategoryFilter);
  const [levelFilter, setLevelFilter] = useState<SkillLevel | 'All'>('All');
  const [sortBy, setSortBy] = useState<'rating' | 'cost-asc' | 'cost-desc'>('rating');

  // Active booking modal state
  const [activeOfferModal, setActiveOfferModal] = useState<SkillOffer | null>(selectedOfferToBook);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('');
  const [bookingFeedback, setBookingFeedback] = useState<{ success?: boolean; message?: string; bookingId?: string } | null>(null);

  React.useEffect(() => {
    if (selectedOfferToBook) {
      setActiveOfferModal(selectedOfferToBook);
      setSelectedSlotId('');
      setBookingFeedback(null);
    }
  }, [selectedOfferToBook]);

  React.useEffect(() => {
    setActiveOfferModal(null);
    setSelectedSlotId('');
    setBookingFeedback(null);
    onClearSelectedOffer();
  }, [currentMember.id]);

  // Filter & Sort logic with trimmed case-insensitive search
  const filteredOffers = offers.filter(offer => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = q === '' ||
                          offer.title.toLowerCase().includes(q) ||
                          offer.mentorName.toLowerCase().includes(q) ||
                          offer.description.toLowerCase().includes(q);
    const matchesCategory = categoryFilter === 'All' || offer.category === categoryFilter;
    const matchesLevel = levelFilter === 'All' || offer.level === levelFilter;
    return matchesSearch && matchesCategory && matchesLevel;
  }).sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'cost-asc') return a.creditCost - b.creditCost;
    if (sortBy === 'cost-desc') return b.creditCost - a.creditCost;
    return 0;
  });

  const handleBookSubmit = (offerId: string, slotId: string) => {
    setBookingFeedback(null);
    const res = bookSlot(offerId, slotId);
    setBookingFeedback(res);
  };

  const currentBalance = getMemberBalance(currentMember.id);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
      
      {/* Header & Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl text-[#09090B]">Skill Marketplace</h1>
            <p className="text-sm font-medium text-zinc-600">Discover student experts, pick available time slots, and exchange time credits.</p>
          </div>

          <div className="flex items-center gap-2 bg-[#D2E823] border-2 border-[#09090B] px-4 py-2 shadow-[3px_3px_0_#09090B]">
            <Coins className="w-5 h-5 text-[#09090B]" />
            <span className="font-bold text-sm">Your Wallet: {currentBalance} Credits</span>
          </div>
        </div>

        {/* Filters and Search Control Bar */}
        <div className="neo-box bg-white p-4 flex flex-col lg:flex-row items-center gap-4">
          
          {/* Search Input */}
          <div className="relative w-full lg:flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by skill title or mentor name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="neo-input w-full pl-10 text-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="w-full lg:w-48">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as any)}
              aria-label="Filter by skill category"
              className="neo-input w-full text-sm font-bold cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Programming">Programming</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Languages">Languages</option>
              <option value="Music & Audio">Music & Audio</option>
              <option value="Data Science">Data Science</option>
              <option value="Writing & Content">Writing & Content</option>
            </select>
          </div>

          {/* Level Filter */}
          <div className="w-full lg:w-40">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as any)}
              aria-label="Filter by skill level"
              className="neo-input w-full text-sm font-bold cursor-pointer"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="w-full lg:w-48">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              aria-label="Sort offers by"
              className="neo-input w-full text-sm font-bold cursor-pointer"
            >
              <option value="rating">Sort: Highest Rated</option>
              <option value="cost-asc">Cost: Low to High</option>
              <option value="cost-desc">Cost: High to Low</option>
            </select>
          </div>

        </div>
      </div>

      {/* Offers Grid */}
      {filteredOffers.length === 0 ? (
        <div className="neo-box bg-white p-12 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-zinc-400 mx-auto" />
          <h3 className="font-display text-xl text-[#09090B]">No skill offers found</h3>
          <p className="text-sm text-zinc-600 max-w-md mx-auto">Try adjusting your search query, category filters, or level selector.</p>
          <button
            onClick={() => { setSearchQuery(''); setCategoryFilter('All'); setLevelFilter('All'); }}
            className="neo-button bg-[#D2E823] px-4 py-2 text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOffers.map(offer => {
            const openSlots = offer.slots.filter(s => !s.isBooked && new Date(s.startTime) > new Date()).length;
            const isFullyBooked = openSlots === 0;
            const isOwnOffer = offer.mentorId === currentMember.id;

            return (
              <div 
                key={offer.id} 
                className="neo-box bg-white p-6 flex flex-col justify-between hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#09090B] transition-all"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider bg-[#D2E823] border border-[#09090B] px-2.5 py-0.5">
                      {offer.category}
                    </span>
                    <span className="text-xs font-bold bg-zinc-100 border border-[#09090B] px-2 py-0.5">
                      {offer.level}
                    </span>
                  </div>

                  <h3 className="font-display text-lg text-[#09090B] mb-2">{offer.title}</h3>
                  <p className="text-xs text-zinc-600 line-clamp-3 mb-4">{offer.description}</p>
                </div>

                <div className="space-y-4 pt-4 border-t-2 border-[#09090B]/10">
                  
                  {/* Details strip */}
                  <div className="grid grid-cols-3 gap-2 text-xs font-bold text-zinc-700">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{offer.durationMinutes}m</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#09090B]">
                      <Coins className="w-3.5 h-3.5 text-amber-600" />
                      <span>{offer.creditCost} Credits</span>
                    </div>
                    <div className="flex items-center justify-end gap-1">
                      {offer.ratingCount === 0 ? (
                        <span className="text-[11px] font-medium text-zinc-500">New (0)</span>
                      ) : (
                        <>
                          <Star className="w-3.5 h-3.5 fill-[#09090B]" />
                          <span>{offer.rating}</span>
                          <span className="text-zinc-400">({offer.ratingCount})</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Mentor & Action */}
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <img src={offer.mentorAvatar} alt={offer.mentorName} className="w-8 h-8 rounded-full border border-[#09090B] object-cover" />
                      <div>
                        <span className="block text-xs font-bold text-zinc-900">{offer.mentorName}</span>
                        <span className="block text-[10px] text-zinc-500">{isOwnOffer ? '(Your Offer)' : 'Mentor'}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActiveOfferModal(offer);
                        setSelectedSlotId('');
                        setBookingFeedback(null);
                      }}
                      disabled={isFullyBooked}
                      className={`px-4 py-2 text-xs font-bold border-2 border-[#09090B] transition-all ${
                        isFullyBooked
                          ? 'bg-zinc-200 text-zinc-500 cursor-not-allowed shadow-none'
                          : isOwnOffer
                          ? 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 shadow-[2px_2px_0_#09090B]'
                          : 'bg-[#D2E823] shadow-[2px_2px_0_#09090B] hover:translate-x-0.5 hover:translate-y-0.5'
                      }`}
                    >
                      {isFullyBooked ? 'Fully Booked' : 'Book Session'}
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Booking Modal */}
      {activeOfferModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative neo-box bg-[#F8F4E8] w-full max-w-xl p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto animate-float">
            <Confetti active={Boolean(bookingFeedback?.success)} />
            
            <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-4">
              <div>
                <span className="text-xs font-bold bg-[#D2E823] border border-[#09090B] px-2 py-0.5 uppercase">
                  {activeOfferModal.category}
                </span>
                <h2 className="font-display text-xl text-[#09090B] mt-1">{activeOfferModal.title}</h2>
              </div>
              <button 
                onClick={() => { setActiveOfferModal(null); onClearSelectedOffer(); }}
                className="p-1.5 bg-white border-2 border-[#09090B] hover:bg-zinc-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Offer details inside modal */}
            <div className="space-y-4">
              <p className="text-sm text-zinc-700">{activeOfferModal.description}</p>
              
              <div className="grid grid-cols-3 gap-4 bg-white border-2 border-[#09090B] p-4 shadow-[3px_3px_0_#09090B]">
                <div>
                  <span className="block text-xs font-bold text-zinc-500">Mentor</span>
                  <span className="text-sm font-bold text-[#09090B]">{activeOfferModal.mentorName}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold text-zinc-500">Duration</span>
                  <span className="text-sm font-bold text-[#09090B]">{activeOfferModal.durationMinutes} Minutes</span>
                </div>
                <div>
                  <span className="block text-xs font-bold text-zinc-500">Credit Cost</span>
                  <span className="text-sm font-bold text-amber-600 flex items-center gap-1">
                    <Coins className="w-4 h-4" /> {activeOfferModal.creditCost} Credits
                  </span>
                </div>
              </div>

              {/* Self booking check notice */}
              {activeOfferModal.mentorId === currentMember.id && (
                <div className="bg-amber-100 border-2 border-[#09090B] p-3 text-xs font-bold flex items-center gap-2 shadow-[2px_2px_0_#09090B]">
                  <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0" />
                  <span>Notice: This is your own offer. You cannot book your own mentoring session.</span>
                </div>
              )}

              {/* Time Slots Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
                  Select an Available Time Slot ({activeOfferModal.slots.filter(s => !s.isBooked && new Date(s.startTime) > new Date()).length} Open):
                </label>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {activeOfferModal.slots.map(slot => {
                    const isPast = new Date(slot.startTime) < new Date();
                    const isTaken = slot.isBooked;
                    const isSelectable = !isPast && !isTaken;

                    return (
                      <button
                        key={slot.id}
                        disabled={!isSelectable}
                        onClick={() => setSelectedSlotId(slot.id)}
                        className={`w-full text-left p-3 border-2 border-[#09090B] flex items-center justify-between text-xs font-bold transition-all ${
                          selectedSlotId === slot.id
                            ? 'bg-[#D2E823] shadow-[3px_3px_0_#09090B]'
                            : isTaken
                            ? 'bg-zinc-200 text-zinc-500 cursor-not-allowed shadow-none'
                            : isPast
                            ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed shadow-none'
                            : 'bg-white hover:bg-zinc-50 shadow-[2px_2px_0_#09090B]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 shrink-0" />
                          <span>
                            {(() => {
                              const start = new Date(slot.startTime);
                              const end = new Date(start.getTime() + activeOfferModal.durationMinutes * 60000);
                              return `${start.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })} → ${end.toLocaleTimeString([], { timeStyle: 'short' })}`;
                            })()}
                          </span>
                        </div>
                        <div>
                          {isTaken && <span className="text-red-600 bg-red-50 px-2 py-0.5 border border-red-200">Taken</span>}
                          {isPast && <span className="text-zinc-500 bg-zinc-200 px-2 py-0.5">Past</span>}
                          {!isTaken && !isPast && <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200">Available</span>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback Message */}
              {bookingFeedback && (
                <div className={`p-4 border-2 border-[#09090B] text-xs font-bold shadow-[3px_3px_0_#09090B] flex items-start gap-3 ${
                  bookingFeedback.success ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
                }`}>
                  {bookingFeedback.success ? <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-700" /> : <AlertCircle className="w-5 h-5 shrink-0 text-red-700" />}
                  <div>
                    <span className="block text-sm font-display mb-1">{bookingFeedback.success ? 'Booking Successful!' : 'Booking Blocked'}</span>
                    <span>{bookingFeedback.message}</span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-[#09090B]">
                <button
                  onClick={() => { setActiveOfferModal(null); onClearSelectedOffer(); }}
                  className="neo-button bg-white px-4 py-2 text-xs"
                >
                  Close
                </button>

                {(!bookingFeedback || !bookingFeedback.success) && (
                  <button
                    disabled={!selectedSlotId || activeOfferModal.mentorId === currentMember.id}
                    onClick={() => handleBookSubmit(activeOfferModal.id, selectedSlotId)}
                    className={`neo-button px-6 py-2 text-xs ${
                      !selectedSlotId || activeOfferModal.mentorId === currentMember.id
                        ? 'bg-zinc-200 text-zinc-500 cursor-not-allowed shadow-none'
                        : 'bg-[#D2E823] hover:bg-[#c4d81b]'
                    }`}
                  >
                    Confirm Booking ({activeOfferModal.creditCost} Credits)
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
