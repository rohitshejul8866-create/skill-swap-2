import React, { createContext, useContext, useState, useEffect } from 'react';
import { Member, SkillOffer, Booking, LedgerEntry, TimeSlot } from './types';
import { DEMO_MEMBERS, INITIAL_OFFERS, INITIAL_BOOKINGS, INITIAL_LEDGERS } from './mockData';

interface BookingResult {
  success: boolean;
  message?: string;
  bookingId?: string;
}

interface StoreContextType {
  currentMember: Member;
  setCurrentMemberId: (id: string) => void;
  members: Member[];
  offers: SkillOffer[];
  bookings: Booking[];
  ledgers: LedgerEntry[];
  getMemberBalance: (memberId: string) => number;
  getMemberLedger: (memberId: string) => LedgerEntry[];
  getMemberBookings: (memberId: string) => Booking[];
  bookSlot: (offerId: string, slotId: string) => BookingResult;
  cancelBooking: (bookingId: string) => { success: boolean; message: string; refunded?: number };
  completeBooking: (bookingId: string) => { success: boolean; message: string };
  rateBooking: (bookingId: string, rating: number) => { success: boolean; message: string };
  createOffer: (offerData: {
    title: string;
    category: any;
    level: any;
    durationMinutes: number;
    creditCost: number;
    description: string;
    slots: string[]; // ISO strings
  }) => { success: boolean; message: string };
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  OFFERS: 'skillswap_offers_v1',
  BOOKINGS: 'skillswap_bookings_v1',
  LEDGERS: 'skillswap_ledgers_v1',
  CURRENT_MEMBER: 'skillswap_current_member_v1',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentMemberId, setCurrentMemberIdState] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.CURRENT_MEMBER) || DEMO_MEMBERS[0].id;
  });

  const [offers, setOffers] = useState<SkillOffer[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.OFFERS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_OFFERS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_BOOKINGS;
  });

  const [ledgers, setLedgers] = useState<LedgerEntry[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LEDGERS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_LEDGERS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.OFFERS, JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LEDGERS, JSON.stringify(ledgers));
  }, [ledgers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_MEMBER, currentMemberId);
  }, [currentMemberId]);

  const currentMember = DEMO_MEMBERS.find(m => m.id === currentMemberId) || DEMO_MEMBERS[0];

  const setCurrentMemberId = (id: string) => {
    setCurrentMemberIdState(id);
  };

  // Every member starts with 10 credits + sum of their ledger entries
  const getMemberBalance = (memberId: string): number => {
    const memberLedgers = ledgers.filter(l => l.memberId === memberId);
    const sum = memberLedgers.reduce((acc, l) => acc + l.amount, 0);
    return 10 + sum;
  };

  const getMemberLedger = (memberId: string): LedgerEntry[] => {
    return ledgers
      .filter(l => l.memberId === memberId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const getMemberBookings = (memberId: string): Booking[] => {
    return bookings
      .filter(b => b.learnerId === memberId || b.mentorId === memberId)
      .sort((a, b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());
  };

  // Booking validation checks:
  // 1. Cannot book own offer
  // 2. Insufficient credits
  // 3. Slot taken or in the past
  // 4. Max 3 active bookings ('Booked') for learner
  // 5. Overlapping sessions
  const bookSlot = (offerId: string, slotId: string): BookingResult => {
    const offer = offers.find(o => o.id === offerId);
    if (!offer) return { success: false, message: 'Skill offer not found.' };

    const slot = offer.slots.find(s => s.id === slotId);
    if (!slot) return { success: false, message: 'Time slot not found.' };

    // Check 1: Own offer
    if (offer.mentorId === currentMember.id) {
      return { success: false, message: 'Blocked: You cannot book your own skill offer.' };
    }

    // Check 2: Slot already taken or in the past
    if (slot.isBooked) {
      return { success: false, message: 'Blocked: This slot is already taken by another learner.' };
    }

    const now = new Date();
    const slotDate = new Date(slot.startTime);
    if (slotDate < now) {
      return { success: false, message: 'Blocked: This time slot is in the past.' };
    }

    // Check 3: Insufficient credits
    const balance = getMemberBalance(currentMember.id);
    if (balance < offer.creditCost) {
      return { success: false, message: `Blocked: Not enough credits. You have ${balance} credits, but this session costs ${offer.creditCost} credits.` };
    }

    // Check 4: Max 3 active bookings
    const activeLearnerBookings = bookings.filter(
      b => b.learnerId === currentMember.id && b.status === 'Booked'
    );
    if (activeLearnerBookings.length >= 3) {
      return { success: false, message: 'Blocked: You already have 3 active bookings. Complete or cancel a booking before booking another.' };
    }

    // Check 5: Overlapping sessions for learner
    // New session time range: [slotDate, slotDate + durationMinutes]
    const newStart = slotDate.getTime();
    const newEnd = newStart + offer.durationMinutes * 60 * 1000;

    for (const b of activeLearnerBookings) {
      const bStart = new Date(b.startTime).getTime();
      const bEnd = bStart + b.durationMinutes * 60 * 1000;
      // Overlap condition: max(start1, start2) < min(end1, end2)
      if (Math.max(newStart, bStart) < Math.min(newEnd, bEnd)) {
        return { success: false, message: `Blocked: This session overlaps with another active booking (${b.title} at ${new Date(b.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}).` };
      }
    }

    // All checks passed! Proceed with booking
    const randomHex = Math.floor(100000 + Math.random() * 900000);
    const bookingId = `BK-${randomHex}`;

    // Update slot
    const updatedOffers = offers.map(o => {
      if (o.id === offerId) {
        return {
          ...o,
          slots: o.slots.map(s => {
            if (s.id === slotId) {
              return { ...s, isBooked: true, bookedBy: currentMember.id, bookingId };
            }
            return s;
          })
        };
      }
      return o;
    });
    setOffers(updatedOffers);

    // Create booking record
    const newBooking: Booking = {
      id: bookingId,
      offerId,
      slotId,
      learnerId: currentMember.id,
      mentorId: offer.mentorId,
      title: offer.title,
      category: offer.category,
      mentorName: offer.mentorName,
      startTime: slot.startTime,
      durationMinutes: offer.durationMinutes,
      creditCost: offer.creditCost,
      status: 'Booked',
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => [newBooking, ...prev]);

    // Record ledger entry (immediate credit deduction)
    const newLedger: LedgerEntry = {
      id: `l-${Date.now()}`,
      memberId: currentMember.id,
      type: 'booking_debit',
      amount: -offer.creditCost,
      sessionId: bookingId,
      description: `Booked session: ${offer.title} with ${offer.mentorName}`,
      date: new Date().toISOString(),
    };
    setLedgers(prev => [newLedger, ...prev]);

    return { success: true, bookingId, message: `Successfully booked! Booking ID: ${bookingId}. ${offer.creditCost} credits deducted.` };
  };

  // Cancellation rule:
  // - Allowed only while Booked
  // - at least 2 hours before start: full refund
  // - less than 2 hours before: 50% refund, rounded down Math.floor(cost / 2)
  // - frees slot and records refund in ledger
  const cancelBooking = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return { success: false, message: 'Booking not found.' };

    if (booking.status !== 'Booked') {
      return { success: false, message: `Cannot cancel a session that is already ${booking.status.toLowerCase()}.` };
    }

    if (booking.learnerId !== currentMember.id) {
      return { success: false, message: 'Only the learner who booked the session can cancel it.' };
    }

    const now = new Date().getTime();
    const start = new Date(booking.startTime).getTime();
    const diffHours = (start - now) / (1000 * 60 * 60);

    let refundAmount = 0;
    if (diffHours >= 2) {
      refundAmount = booking.creditCost; // full refund
    } else {
      refundAmount = Math.floor(booking.creditCost / 2); // 50% rounded down
    }

    // Update booking status
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'Cancelled', refundedCredits: refundAmount } : b));

    // Release slot
    setOffers(prev => prev.map(o => {
      if (o.id === booking.offerId) {
        return {
          ...o,
          slots: o.slots.map(s => {
            if (s.id === booking.slotId) {
              return { ...s, isBooked: false, bookedBy: undefined, bookingId: undefined };
            }
            return s;
          })
        };
      }
      return o;
    }));

    // Always add ledger entry for cancellation refund (even if 0 credits)
    const refundLedger: LedgerEntry = {
      id: `l-ref-${Date.now()}`,
      memberId: booking.learnerId,
      type: 'refund',
      amount: refundAmount,
      sessionId: booking.id,
      description: `Cancellation refund (${diffHours >= 2 ? 'Full' : '50% rounded down'}): ${refundAmount} credits for ${booking.title}`,
      date: new Date().toISOString(),
    };
    setLedgers(prev => [refundLedger, ...prev]);

    return {
      success: true,
      refund: refundAmount,
      message: diffHours >= 2 
        ? `Successfully cancelled. Full refund of ${refundAmount} credits issued. Slot is now available again.`
        : `Cancelled with less than 2 hours notice. 50% refund (${refundAmount} credits, rounded down) issued. Slot is now available again.`
    };
  };

  // Mentor completion rule:
  // - Mentor can mark Booked session as Completed only after its start time.
  // - Credits added to mentor's wallet with ledger entry.
  // - Cancelled session cannot be completed.
  const completeBooking = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return { success: false, message: 'Booking not found.' };

    if (booking.status === 'Cancelled') {
      return { success: false, message: 'Cannot complete a cancelled session.' };
    }
    if (booking.status === 'Completed') {
      return { success: false, message: 'Session is already marked as completed.' };
    }

    if (booking.mentorId !== currentMember.id) {
      return { success: false, message: 'Only the mentor for this session can mark it as completed.' };
    }

    const now = new Date().getTime();
    const start = new Date(booking.startTime).getTime();
    if (now < start) {
      return { success: false, message: 'Blocked: You cannot mark a session as completed before its scheduled start time.' };
    }

    // Update booking status
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'Completed' } : b));

    // Credit mentor
    const mentorLedger: LedgerEntry = {
      id: `l-earn-${Date.now()}`,
      memberId: booking.mentorId,
      type: 'mentor_earning',
      amount: booking.creditCost,
      sessionId: booking.id,
      description: `Earned credits for teaching: ${booking.title}`,
      date: new Date().toISOString(),
    };
    setLedgers(prev => [mentorLedger, ...prev]);

    return { success: true, message: `Session marked as completed! ${booking.creditCost} credits added to your wallet.` };
  };

  // Rating rule:
  // - After session is Completed, learner can leave one rating from 1 to 5.
  // - Offer's average rating updates.
  const rateBooking = (bookingId: string, rating: number) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return { success: false, message: 'Booking not found.' };

    if (booking.status !== 'Completed') {
      return { success: false, message: 'You can only rate completed sessions.' };
    }

    if (booking.learnerId !== currentMember.id) {
      return { success: false, message: 'Only the learner can rate this session.' };
    }

    if (booking.rating !== undefined) {
      return { success: false, message: 'Blocked: You have already rated this session (one rating per completed session).' };
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return { success: false, message: 'Rating must be an integer between 1 and 5.' };
    }

    // Update booking rating
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, rating } : b));

    // Update offer average rating
    setOffers(prev => prev.map(o => {
      if (o.id === booking.offerId) {
        const newCount = o.ratingCount + 1;
        const newAvg = Number(((o.rating * o.ratingCount + rating) / newCount).toFixed(1));
        return {
          ...o,
          rating: newAvg,
          ratingCount: newCount
        };
      }
      return o;
    }));

    return { success: true, message: `Thank you! Rating of ${rating}/5 submitted successfully.` };
  };

  // Mentor create offer rule:
  // - Create offer with title, category, level, duration, credit cost (1-5), and at least one valid future slot.
  const createOffer = (offerData: {
    title: string;
    category: any;
    level: any;
    durationMinutes: number;
    creditCost: number;
    description: string;
    slots: string[];
  }) => {
    if (!offerData.title || !offerData.title.trim()) {
      return { success: false, message: 'Validation Error: Skill title cannot be blank.' };
    }
    if (!offerData.description || !offerData.description.trim()) {
      return { success: false, message: 'Validation Error: Description cannot be blank.' };
    }
    if (offerData.durationMinutes !== 30 && offerData.durationMinutes !== 60) {
      return { success: false, message: 'Validation Error: Duration must be exactly 30 or 60 minutes.' };
    }
    if (!Number.isInteger(offerData.creditCost) || offerData.creditCost < 1 || offerData.creditCost > 5) {
      return { success: false, message: 'Validation Error: Credit cost must be an integer between 1 and 5.' };
    }
    if (!offerData.slots || offerData.slots.length === 0) {
      return { success: false, message: 'Validation Error: You must provide at least one valid future time slot.' };
    }

    const now = new Date().getTime();
    const seenTimes = new Set<string>();

    for (const isoTime of offerData.slots) {
      const slotTime = new Date(isoTime).getTime();
      if (isNaN(slotTime)) {
        return { success: false, message: 'Validation Error: One or more time slots have malformed or invalid dates.' };
      }
      if (slotTime <= now) {
        return { success: false, message: 'Validation Error: All time slots must be in the future.' };
      }
      if (seenTimes.has(isoTime)) {
        return { success: false, message: 'Validation Error: Duplicate start times are not allowed within the same offer.' };
      }
      seenTimes.add(isoTime);
    }

    const newOfferId = `offer-${Date.now()}`;
    const newSlots: TimeSlot[] = offerData.slots.map((isoTime, idx) => ({
      id: `s-${newOfferId}-${idx + 1}`,
      offerId: newOfferId,
      mentorId: currentMember.id,
      startTime: isoTime,
      durationMinutes: offerData.durationMinutes,
      isBooked: false,
    }));

    const newOffer: SkillOffer = {
      id: newOfferId,
      mentorId: currentMember.id,
      mentorName: currentMember.name,
      mentorAvatar: currentMember.avatar,
      title: offerData.title.trim(),
      category: offerData.category,
      level: offerData.level,
      durationMinutes: offerData.durationMinutes,
      creditCost: offerData.creditCost,
      description: offerData.description.trim(),
      rating: 5.0,
      ratingCount: 0,
      slots: newSlots,
      createdAt: new Date().toISOString(),
    };

    setOffers(prev => [newOffer, ...prev]);
    return { success: true, message: 'Skill offer created successfully with active slots!' };
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.OFFERS);
    localStorage.removeItem(STORAGE_KEYS.BOOKINGS);
    localStorage.removeItem(STORAGE_KEYS.LEDGERS);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_MEMBER);
    setOffers(INITIAL_OFFERS);
    setBookings(INITIAL_BOOKINGS);
    setLedgers(INITIAL_LEDGERS);
    setCurrentMemberIdState(DEMO_MEMBERS[0].id);
  };

  return (
    <StoreContext.Provider value={{
      currentMember,
      setCurrentMemberId,
      members: DEMO_MEMBERS,
      offers,
      bookings,
      ledgers,
      getMemberBalance,
      getMemberLedger,
      getMemberBookings,
      bookSlot,
      cancelBooking,
      completeBooking,
      rateBooking,
      createOffer,
      resetDemoData
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
