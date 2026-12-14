import { Member, SkillOffer, Booking, LedgerEntry } from './types';

export const DEMO_MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'Alex Rivera',
    email: 'alex.rivera@university.edu',
    role: 'Computer Science (Junior)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'm2',
    name: 'Jordan Lee',
    email: 'jordan.lee@university.edu',
    role: 'Graphic Design (Senior)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'm3',
    name: 'Sam Chen',
    email: 'sam.chen@university.edu',
    role: 'Data Science (Sophomore)',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'm4',
    name: 'Taylor Morgan',
    email: 'taylor.morgan@university.edu',
    role: 'Music Composition (Senior)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  }
];

// Helper to generate ISO time offset from now
const getFutureDate = (daysAhead: number, hour: number) => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

const getPastDate = (daysAgo: number, hour: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

export const INITIAL_OFFERS: SkillOffer[] = [
  {
    id: 'offer-1',
    mentorId: 'm1',
    mentorName: 'Alex Rivera',
    mentorAvatar: DEMO_MEMBERS[0].avatar,
    title: 'Advanced TypeScript & React Hooks Mastery',
    category: 'Programming',
    level: 'Advanced',
    durationMinutes: 60,
    creditCost: 3,
    description: 'Master custom hooks, performance optimization, and rigorous TypeScript type patterns in React 19.',
    rating: 4.9,
    ratingCount: 14,
    createdAt: getPastDate(5, 10),
    slots: [
      { id: 's1-1', offerId: 'offer-1', mentorId: 'm1', startTime: getFutureDate(1, 14), durationMinutes: 60, isBooked: false },
      { id: 's1-2', offerId: 'offer-1', mentorId: 'm1', startTime: getFutureDate(2, 16), durationMinutes: 60, isBooked: false },
      { id: 's1-3', offerId: 'offer-1', mentorId: 'm1', startTime: getFutureDate(3, 10), durationMinutes: 60, isBooked: false },
    ]
  },
  {
    id: 'offer-2',
    mentorId: 'm2',
    mentorName: 'Jordan Lee',
    mentorAvatar: DEMO_MEMBERS[1].avatar,
    title: 'Figma Auto Layout & Design System Architectures',
    category: 'UI/UX Design',
    level: 'Intermediate',
    durationMinutes: 60,
    creditCost: 2,
    description: 'Learn how to construct scalable design systems with nested auto layout, variables, and component tokens.',
    rating: 4.8,
    ratingCount: 22,
    createdAt: getPastDate(4, 12),
    slots: [
      { id: 's2-1', offerId: 'offer-2', mentorId: 'm2', startTime: getFutureDate(1, 11), durationMinutes: 60, isBooked: false },
      { id: 's2-2', offerId: 'offer-2', mentorId: 'm2', startTime: getFutureDate(4, 15), durationMinutes: 60, isBooked: false },
      { id: 's2-past', offerId: 'offer-2', mentorId: 'm2', startTime: getPastDate(1, 11), durationMinutes: 60, isBooked: true, bookedBy: 'm1', bookingId: 'BK-PAST-TEST' },
    ]
  },
  {
    id: 'offer-3',
    mentorId: 'm3',
    mentorName: 'Sam Chen',
    mentorAvatar: DEMO_MEMBERS[2].avatar,
    title: 'Python Pandas & Data Cleaning Masterclass',
    category: 'Data Science',
    level: 'Beginner',
    durationMinutes: 60,
    creditCost: 2,
    description: 'Tackle messy datasets, handle missing values, merge dataframes, and perform vectorized transformations like a pro.',
    rating: 4.7,
    ratingCount: 9,
    createdAt: getPastDate(3, 9),
    slots: [
      { id: 's3-1', offerId: 'offer-3', mentorId: 'm3', startTime: getFutureDate(2, 13), durationMinutes: 60, isBooked: false },
      { id: 's3-2', offerId: 'offer-3', mentorId: 'm3', startTime: getFutureDate(5, 14), durationMinutes: 60, isBooked: false },
    ]
  },
  {
    id: 'offer-4',
    mentorId: 'm4',
    mentorName: 'Taylor Morgan',
    mentorAvatar: DEMO_MEMBERS[3].avatar,
    title: 'Acoustic Fingerstyle Guitar & Rhythm Fundamentals',
    category: 'Music & Audio',
    level: 'Beginner',
    durationMinutes: 30,
    creditCost: 1,
    description: 'Build independent thumb-index coordination and learn your first fingerpicking arrangements.',
    rating: 5.0,
    ratingCount: 18,
    createdAt: getPastDate(6, 14),
    slots: [
      { id: 's4-1', offerId: 'offer-4', mentorId: 'm4', startTime: getFutureDate(1, 18), durationMinutes: 30, isBooked: false },
      { id: 's4-2', offerId: 'offer-4', mentorId: 'm4', startTime: getFutureDate(3, 17), durationMinutes: 30, isBooked: false },
    ]
  },
  {
    id: 'offer-5',
    mentorId: 'm1',
    mentorName: 'Alex Rivera',
    mentorAvatar: DEMO_MEMBERS[0].avatar,
    title: 'Python for Algorithmic Problem Solving',
    category: 'Programming',
    level: 'Intermediate',
    durationMinutes: 60,
    creditCost: 3,
    description: 'Crack coding interview patterns: two pointers, sliding windows, graphs, and dynamic programming memoization.',
    rating: 4.6,
    ratingCount: 11,
    createdAt: getPastDate(7, 8),
    slots: [
      { id: 's5-1', offerId: 'offer-5', mentorId: 'm1', startTime: getFutureDate(4, 10), durationMinutes: 60, isBooked: false },
      { id: 's5-2', offerId: 'offer-5', mentorId: 'm1', startTime: getFutureDate(6, 11), durationMinutes: 60, isBooked: false },
    ]
  },
  {
    id: 'offer-6',
    mentorId: 'm2',
    mentorName: 'Jordan Lee',
    mentorAvatar: DEMO_MEMBERS[1].avatar,
    title: 'UI Motion Design & Micro-Interactions in After Effects',
    category: 'UI/UX Design',
    level: 'Advanced',
    durationMinutes: 60,
    creditCost: 4,
    description: 'Create buttery smooth UI transitions, easing curves, and Lottie animations that delight users.',
    rating: 4.9,
    ratingCount: 7,
    createdAt: getPastDate(2, 15),
    slots: [
      { id: 's6-1', offerId: 'offer-6', mentorId: 'm2', startTime: getFutureDate(3, 14), durationMinutes: 60, isBooked: false },
    ]
  },
  {
    id: 'offer-7',
    mentorId: 'm3',
    mentorName: 'Sam Chen',
    mentorAvatar: DEMO_MEMBERS[2].avatar,
    title: 'Conversational Mandarin for Tech Professionals',
    category: 'Languages',
    level: 'Beginner',
    durationMinutes: 30,
    creditCost: 1,
    description: 'Practical business and tech vocabulary, tones practice, and casual daily conversation starters.',
    rating: 4.8,
    ratingCount: 15,
    createdAt: getPastDate(10, 11),
    slots: [
      { id: 's7-1', offerId: 'offer-7', mentorId: 'm3', startTime: getFutureDate(1, 9), durationMinutes: 30, isBooked: false },
      { id: 's7-2', offerId: 'offer-7', mentorId: 'm3', startTime: getFutureDate(2, 9), durationMinutes: 30, isBooked: false },
    ]
  },
  {
    id: 'offer-8',
    mentorId: 'm4',
    mentorName: 'Taylor Morgan',
    mentorAvatar: DEMO_MEMBERS[3].avatar,
    title: 'Ableton Live: Electronic Music Production & Mixing',
    category: 'Music & Audio',
    level: 'Intermediate',
    durationMinutes: 60,
    creditCost: 3,
    description: 'EQ, compression, sidechaining, and structuring electronic music tracks from scratch.',
    rating: 4.9,
    ratingCount: 12,
    createdAt: getPastDate(8, 16),
    slots: [
      { id: 's8-1', offerId: 'offer-8', mentorId: 'm4', startTime: getFutureDate(5, 16), durationMinutes: 60, isBooked: false },
    ]
  },
  {
    id: 'offer-9',
    mentorId: 'm1',
    mentorName: 'Alex Rivera',
    mentorAvatar: DEMO_MEMBERS[0].avatar,
    title: 'SQL & Relational Database Design Principles',
    category: 'Data Science',
    level: 'Beginner',
    durationMinutes: 60,
    creditCost: 2,
    description: 'Master JOINs, aggregations, window functions, and normalization (1NF to 3NF) for robust apps.',
    rating: 4.7,
    ratingCount: 20,
    createdAt: getPastDate(12, 10),
    slots: [
      { id: 's9-1', offerId: 'offer-9', mentorId: 'm1', startTime: getFutureDate(2, 15), durationMinutes: 60, isBooked: false },
      { id: 's9-2', offerId: 'offer-9', mentorId: 'm1', startTime: getFutureDate(4, 15), durationMinutes: 60, isBooked: false },
    ]
  },
  {
    id: 'offer-10',
    mentorId: 'm2',
    mentorName: 'Jordan Lee',
    mentorAvatar: DEMO_MEMBERS[1].avatar,
    title: 'UX Research & Usability Testing Methods',
    category: 'UI/UX Design',
    level: 'Beginner',
    durationMinutes: 30,
    creditCost: 1,
    description: 'Conduct semi-structured user interviews, synthesize affinity maps, and run effective usability tests.',
    rating: 4.8,
    ratingCount: 13,
    createdAt: getPastDate(9, 14),
    slots: [
      { id: 's10-1', offerId: 'offer-10', mentorId: 'm2', startTime: getFutureDate(1, 16), durationMinutes: 30, isBooked: false },
    ]
  },
  {
    id: 'offer-11',
    mentorId: 'm3',
    mentorName: 'Sam Chen',
    mentorAvatar: DEMO_MEMBERS[2].avatar,
    title: 'Technical Whitepaper & Research Writing',
    category: 'Writing & Content',
    level: 'Advanced',
    durationMinutes: 60,
    creditCost: 3,
    description: 'Structure rigorous academic and technical documents, abstract writing, and peer-review preparation.',
    rating: 4.9,
    ratingCount: 8,
    createdAt: getPastDate(11, 13),
    slots: [
      { id: 's11-1', offerId: 'offer-11', mentorId: 'm3', startTime: getFutureDate(6, 13), durationMinutes: 60, isBooked: false },
    ]
  },
  {
    id: 'offer-12',
    mentorId: 'm4',
    mentorName: 'Taylor Morgan',
    mentorAvatar: DEMO_MEMBERS[3].avatar,
    title: 'Spanish Conversation & Idiomatic Fluency',
    category: 'Languages',
    level: 'Intermediate',
    durationMinutes: 60,
    creditCost: 2,
    description: 'Immersive conversational sessions focusing on natural idioms, subjunctive mood, and cultural nuances.',
    rating: 4.9,
    ratingCount: 25,
    createdAt: getPastDate(14, 9),
    slots: [
      { id: 's12-1', offerId: 'offer-12', mentorId: 'm4', startTime: getFutureDate(3, 11), durationMinutes: 60, isBooked: false },
      { id: 's12-2', offerId: 'offer-12', mentorId: 'm4', startTime: getFutureDate(5, 11), durationMinutes: 60, isBooked: false },
    ]
  },
  // Fully Booked Offer requirement test
  {
    id: 'offer-fully-booked',
    mentorId: 'm2',
    mentorName: 'Jordan Lee',
    mentorAvatar: DEMO_MEMBERS[1].avatar,
    title: 'Masterclass in Brand Identity & Typography (Fully Booked)',
    category: 'UI/UX Design',
    level: 'Advanced',
    durationMinutes: 60,
    creditCost: 5,
    description: 'An elite deep dive into typographic hierarchy, grid systems, and timeless brand identity design.',
    rating: 5.0,
    ratingCount: 30,
    createdAt: getPastDate(15, 10),
    slots: [
      { id: 's-fb-1', offerId: 'offer-fully-booked', mentorId: 'm2', startTime: getPastDate(1, 10), durationMinutes: 60, isBooked: true, bookedBy: 'm1', bookingId: 'BK-SAMPLE' },
      { id: 's-fb-2', offerId: 'offer-fully-booked', mentorId: 'm2', startTime: getPastDate(1, 14), durationMinutes: 60, isBooked: true, bookedBy: 'm3', bookingId: 'BK-SAMPLE2' },
    ]
  },
  // Overlap test offer with overlapping slots
  {
    id: 'offer-overlap-test',
    mentorId: 'm3',
    mentorName: 'Sam Chen',
    mentorAvatar: DEMO_MEMBERS[2].avatar,
    title: 'Data Visualization & D3.js (Overlap Test Offer)',
    category: 'Data Science',
    level: 'Intermediate',
    durationMinutes: 60,
    creditCost: 2,
    description: 'Build interactive charts and dashboards.',
    rating: 4.6,
    ratingCount: 5,
    createdAt: getPastDate(2, 10),
    slots: [
      { id: 's-ov-1', offerId: 'offer-overlap-test', mentorId: 'm3', startTime: getFutureDate(2, 15), durationMinutes: 60, isBooked: false },
      { id: 's-ov-2', offerId: 'offer-overlap-test', mentorId: 'm3', startTime: getFutureDate(2, 15), durationMinutes: 60, isBooked: false },
    ]
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'BK-SAMPLE',
    offerId: 'offer-fully-booked',
    slotId: 's-fb-1',
    learnerId: 'm1',
    mentorId: 'm2',
    title: 'Masterclass in Brand Identity & Typography (Fully Booked)',
    category: 'UI/UX Design',
    mentorName: 'Jordan Lee',
    startTime: getPastDate(1, 10),
    durationMinutes: 60,
    creditCost: 5,
    status: 'Completed',
    createdAt: getPastDate(5, 10),
    rating: 5
  },
  {
    id: 'BK-PAST-TEST',
    offerId: 'offer-2',
    slotId: 's2-past',
    learnerId: 'm1',
    mentorId: 'm2',
    title: 'Figma Auto Layout & Design System Architectures',
    category: 'UI/UX Design',
    mentorName: 'Jordan Lee',
    startTime: getPastDate(1, 11),
    durationMinutes: 60,
    creditCost: 2,
    status: 'Booked',
    createdAt: getPastDate(2, 10),
  }
];

export const INITIAL_LEDGERS: LedgerEntry[] = [
  {
    id: 'l-sample-1',
    memberId: 'm1',
    type: 'booking_debit',
    amount: -5,
    sessionId: 'BK-SAMPLE',
    description: 'Booked Masterclass in Brand Identity & Typography',
    date: getPastDate(5, 10)
  },
  {
    id: 'l-sample-2',
    memberId: 'm2',
    type: 'mentor_earning',
    amount: 5,
    sessionId: 'BK-SAMPLE',
    description: 'Completed session: Masterclass in Brand Identity & Typography',
    date: getPastDate(1, 11)
  },
  {
    id: 'l-past-test',
    memberId: 'm1',
    type: 'booking_debit',
    amount: -2,
    sessionId: 'BK-PAST-TEST',
    description: 'Booked Figma Auto Layout & Design System Architectures with Jordan Lee',
    date: getPastDate(2, 10)
  }
];
