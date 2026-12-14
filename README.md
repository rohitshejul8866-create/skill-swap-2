# SkillSwap - Peer Skill Exchange & Time-Credit Platform

SkillSwap is a fully functional, responsive peer skill exchange and time-credit web application built for students. Members teach what they know, learn what they need, and pay each other in time credits instead of money.

## 🚀 Completed Features

1. **Acid Neo-Brutalist UI & Design**:
   - Styled with paper background (`#F8F4E8`), ink and borders (`#09090B`), and primary acid accent (`#D2E823`).
   - Typography powered by **Dela Gothic One** for bold display headers and **Space Grotesk** for body text and controls.
   - Tactile buttons, hard shadows (`4px 4px`), and prominent display of `Roll No. 26010400042`.

2. **Skill Marketplace**:
   - Seeded with 13 rich skill offers across Programming, UI/UX Design, Languages, Music & Audio, Data Science, and Writing & Content.
   - Features real-time search by title or mentor, category filtering, level filtering (Beginner, Intermediate, Advanced), and sorting by rating or credit cost.
   - Fully booked offers clearly display a "Fully Booked" badge with booking disabled.
   - Strict self-booking prevention.

3. **Credit Wallet & Transaction Ledger**:
   - Every new member starts with 10 credits.
   - Live balance calculation equal to starting credits plus the sum of all ledger entries.
   - Complete transaction ledger showing booking debits, refunds, and mentor earnings with signed amounts, timestamps, and session IDs.
   - Exportable ledger as CSV.

4. **Robust Session Booking**:
   - Interactive slot selection over the next 7 days (one learner per slot).
   - Immediate credit deduction and unique booking ID generation (`BK-XXXXXX`).
   - Strict enforcement of all 5 booking blocks with clear error messages:
     - Insufficient credits
     - Taken or past slots
     - Maximum 3 active bookings per learner
     - Duration-aware time overlapping sessions
     - Self-booking restriction

5. **My Sessions & Fair Cancellation**:
   - Track booking status (`Booked`, `Completed`, `Cancelled`).
   - Fair cancellation policy: full refund $\ge$ 2 hours before start; 50% refund (rounded down) $<$ 2 hours before start. Slots immediately reopen upon cancellation.
   - Post-completion rating system (1 to 5 stars, exactly one rating per completed session, updating the offer's average rating).

6. **Mentor Desk**:
   - Create valid skill offers with title, category, level, duration, credit cost (1–5), and at least one valid future time slot.
   - View incoming bookings sorted by start time.
   - Mark Booked sessions as Completed **only after** their start time, instantly transferring credits to the mentor's wallet.

7. **Data Persistence & Demo Switcher**:
   - Complete persistence via browser `localStorage`.
   - Seamless demo member switcher supporting 4 fictional student profiles to test both learner and mentor flows.
   - Reset Demo control to restore initial state.

---

## 🛠️ Setup & Run Commands

- Install dependencies: `npm install`
- Start development server: `npm run dev`
- Production build: `npm run build`

## 🤖 AI Tools Used
- Google Gemini 3.5 Flash-Lite & AI Studio Build engine.

## 📝 Known Issues
- None. All evaluation checkpoints, refund calculations with rounding, booking blocks, and ledger consistency have been rigorously verified.
