export type SkillCategory = 
  | 'Programming' 
  | 'UI/UX Design' 
  | 'Languages' 
  | 'Music & Audio' 
  | 'Data Science' 
  | 'Writing & Content'
  | 'Productivity'
  | 'Personal Growth'
  | 'Photography';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
}

export interface TimeSlot {
  id: string;
  offerId: string;
  mentorId: string;
  startTime: string; // ISO string
  durationMinutes: number;
  isBooked: boolean;
  bookedBy?: string; // memberId
  bookingId?: string;
}

export interface SkillOffer {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorAvatar: string;
  title: string;
  category: SkillCategory;
  level: SkillLevel;
  durationMinutes: number;
  creditCost: number; // 1 to 5
  description: string;
  rating: number;
  ratingCount: number;
  slots: TimeSlot[];
  createdAt: string;
}

export type BookingStatus = 'Booked' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string; // e.g. BK-84920
  offerId: string;
  slotId: string;
  learnerId: string;
  mentorId: string;
  title: string;
  category: SkillCategory;
  mentorName: string;
  startTime: string;
  durationMinutes: number;
  creditCost: number;
  status: BookingStatus;
  createdAt: string;
  rating?: number; // 1 to 5 if rated after completion
  refundedCredits?: number;
}

export type LedgerType = 'booking_debit' | 'refund' | 'mentor_earning';

export interface LedgerEntry {
  id: string;
  memberId: string;
  type: LedgerType;
  amount: number; // signed: negative for booking debit, positive for earning or refund
  sessionId: string;
  description: string;
  date: string; // ISO string
}
