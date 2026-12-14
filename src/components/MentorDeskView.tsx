import React, { useState } from 'react';
import { useStore } from '../store';
import { SkillCategory, SkillLevel } from '../types';
import { PlusCircle, CheckCircle2, Clock, Coins, AlertCircle, Calendar, ShieldCheck, UserCheck } from 'lucide-react';

export const MentorDeskView: React.FC = () => {
  const { currentMember, offers, bookings, createOffer, completeBooking, members } = useStore();

  // Create Offer Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Programming');
  const [level, setLevel] = useState<SkillLevel>('Beginner');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [creditCost, setCreditCost] = useState<number>(2);
  const [description, setDescription] = useState('');
  
  // Slot date inputs (we allow adding up to 3 slots)
  const [slotDate1, setSlotDate1] = useState('');
  const [slotDate2, setSlotDate2] = useState('');

  const [formFeedback, setFormFeedback] = useState<{ success?: boolean; message?: string } | null>(null);
  const [completionFeedback, setCompletionFeedback] = useState<{ id: string; success: boolean; message: string } | null>(null);

  // Filter offers created by current member
  const myOffers = offers.filter(o => o.mentorId === currentMember.id);

  // Filter bookings made on current member's offers, sorted by start time
  const myMentorBookings = bookings
    .filter(b => b.mentorId === currentMember.id)
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());

  const handleCreateOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormFeedback(null);

    const slotList: string[] = [];
    if (slotDate1) slotList.push(new Date(slotDate1).toISOString());
    if (slotDate2) slotList.push(new Date(slotDate2).toISOString());

    const res = createOffer({
      title,
      category,
      level,
      durationMinutes,
      creditCost,
      description,
      slots: slotList,
    });

    setFormFeedback(res);

    if (res.success) {
      setTitle('');
      setDescription('');
      setSlotDate1('');
      setSlotDate2('');
    }
  };

  const handleComplete = (bookingId: string) => {
    setCompletionFeedback(null);
    const res = completeBooking(bookingId);
    setCompletionFeedback({ id: bookingId, success: res.success, message: res.message });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-12">
      
      <div>
        <h1 className="font-display text-3xl text-[#09090B]">Mentor Desk</h1>
        <p className="text-sm font-medium text-zinc-600">Create new skill offers with time slots, manage student bookings, and complete sessions to earn credits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Create Offer Form (Col 7) */}
        <div className="lg:col-span-7 neo-box bg-white p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-2 border-b-2 border-[#09090B] pb-4">
            <PlusCircle className="w-6 h-6 text-[#09090B]" />
            <h2 className="font-display text-xl text-[#09090B]">Create New Skill Offer</h2>
          </div>

          <form onSubmit={handleCreateOfferSubmit} className="space-y-4">
            
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-700">Skill Title</label>
              <input
                type="text"
                placeholder="e.g. Advanced Rust Memory Management"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
                className="neo-input w-full text-sm font-bold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-700">Category</label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as any)}
                  className="neo-input w-full text-sm font-bold cursor-pointer"
                >
                  <option value="Programming">Programming</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Languages">Languages</option>
                  <option value="Music & Audio">Music & Audio</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Writing & Content">Writing & Content</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-700">Level</label>
                <select
                  value={level}
                  onChange={e => setLevel(e.target.value as any)}
                  className="neo-input w-full text-sm font-bold cursor-pointer"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-700">Duration</label>
                <select
                  value={durationMinutes}
                  onChange={e => setDurationMinutes(Number(e.target.value))}
                  className="neo-input w-full text-sm font-bold cursor-pointer"
                >
                  <option value={30}>30 Minutes</option>
                  <option value={60}>60 Minutes</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-700">Credit Cost (1 - 5)</label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={creditCost}
                  onChange={e => setCreditCost(Number(e.target.value))}
                  required
                  className="neo-input w-full text-sm font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-zinc-700">Description</label>
              <textarea
                rows={3}
                placeholder="Describe what students will learn and achieve..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
                className="neo-input w-full text-sm"
              />
            </div>

            {/* Time Slots */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
                Future Time Slots (At least one required)
              </label>

              <div className="space-y-2">
                <div>
                  <span className="block text-[11px] font-bold text-zinc-500 mb-1">Slot 1 (Required)</span>
                  <input
                    type="datetime-local"
                    value={slotDate1}
                    onChange={e => setSlotDate1(e.target.value)}
                    required
                    className="neo-input w-full text-sm"
                  />
                </div>
                <div>
                  <span className="block text-[11px] font-bold text-zinc-500 mb-1">Slot 2 (Optional)</span>
                  <input
                    type="datetime-local"
                    value={slotDate2}
                    onChange={e => setSlotDate2(e.target.value)}
                    className="neo-input w-full text-sm"
                  />
                </div>
              </div>
            </div>

            {formFeedback && (
              <div className={`p-4 border-2 border-[#09090B] text-xs font-bold shadow-[3px_3px_0_#09090B] flex items-center gap-2 ${
                formFeedback.success ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
              }`}>
                {formFeedback.success ? <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" /> : <AlertCircle className="w-5 h-5 text-red-700 shrink-0" />}
                <span>{formFeedback.message}</span>
              </div>
            )}

            <button
              type="submit"
              className="neo-button w-full bg-[#D2E823] py-3 text-sm font-bold hover:bg-[#c4d81b]"
            >
              Publish Offer & Open Slots
            </button>

          </form>
        </div>

        {/* Mentor Overview / Bookings (Col 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="neo-box bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-3">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-[#09090B]" />
                <h3 className="font-display text-lg text-[#09090B]">Your Published Offers</h3>
              </div>
              <span className="text-xs font-bold bg-[#D2E823] border border-[#09090B] px-2 py-0.5">
                {myOffers.length} Active
              </span>
            </div>

            {myOffers.length === 0 ? (
              <p className="text-xs text-zinc-500">You haven't published any skill offers yet.</p>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {myOffers.map(offer => (
                  <div key={offer.id} className="p-3 border-2 border-[#09090B] bg-zinc-50 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="uppercase text-[10px] bg-[#D2E823] border border-[#09090B] px-1.5 py-0.5">{offer.category}</span>
                      <span className="text-amber-700">{offer.creditCost} Credits</span>
                    </div>
                    <h4 className="font-display text-sm text-[#09090B]">{offer.title}</h4>
                    <span className="text-[11px] text-zinc-500">{offer.slots.length} Slots ({offer.slots.filter(s => s.isBooked).length} Booked)</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Student Bookings on My Offers */}
          <div className="neo-box bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#09090B]" />
                <h3 className="font-display text-lg text-[#09090B]">Incoming Bookings</h3>
              </div>
              <span className="text-xs font-bold bg-[#D2E823] border border-[#09090B] px-2 py-0.5">
                {myMentorBookings.length} Total
              </span>
            </div>

            {myMentorBookings.length === 0 ? (
              <p className="text-xs text-zinc-500">No student bookings on your offers yet.</p>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                {myMentorBookings.map(b => {
                  const now = new Date().getTime();
                  const start = new Date(b.startTime).getTime();
                  const canComplete = now >= start && b.status === 'Booked';

                  return (
                    <div key={b.id} className="p-4 border-2 border-[#09090B] bg-zinc-50 space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className={`px-2 py-0.5 border border-[#09090B] ${
                          b.status === 'Booked' ? 'bg-blue-100 text-blue-900' : b.status === 'Completed' ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
                        }`}>
                          {b.status}
                        </span>
                        <span className="font-mono text-[10px]">ID: {b.id}</span>
                      </div>

                      <h4 className="font-display text-sm text-[#09090B]">{b.title}</h4>

                      <div className="text-xs font-medium text-zinc-600 space-y-1">
                        <div>
                          <span className="font-bold text-zinc-900">Learner:</span> {members.find(m => m.id === b.learnerId)?.name || 'Student'}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{new Date(b.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Coins className="w-3.5 h-3.5 text-amber-600" />
                          <span>Reward: {b.creditCost} Credits</span>
                        </div>
                      </div>

                      {completionFeedback && completionFeedback.id === b.id && (
                        <div className={`p-2 border border-[#09090B] text-[11px] font-bold ${
                          completionFeedback.success ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
                        }`}>
                          {completionFeedback.message}
                        </div>
                      )}

                      {b.status === 'Booked' && (
                        <div className="pt-2">
                          <button
                            onClick={() => handleComplete(b.id)}
                            disabled={!canComplete}
                            className={`neo-button w-full py-2 text-xs font-bold ${
                              canComplete 
                                ? 'bg-[#D2E823] hover:bg-[#c4d81b]' 
                                : 'bg-zinc-200 text-zinc-500 cursor-not-allowed shadow-none'
                            }`}
                          >
                            {canComplete ? 'Mark Completed & Claim Credits' : 'Can Complete After Start Time'}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
