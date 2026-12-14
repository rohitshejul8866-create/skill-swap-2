import React, { useState } from 'react';
import { useStore } from '../store';
import { Calendar, Clock, Coins, Star, AlertCircle, CheckCircle2, XCircle, ShieldAlert } from 'lucide-react';

export const MySessionsView: React.FC = () => {
  const { currentMember, getMemberBookings, cancelBooking, rateBooking } = useStore();
  const sessions = getMemberBookings(currentMember.id);

  const [feedbackMessage, setFeedbackMessage] = useState<{ id: string; success: boolean; message: string } | null>(null);
  const [ratingInput, setRatingInput] = useState<{ [bookingId: number]: number }>({});

  const handleCancel = (bookingId: string) => {
    setFeedbackMessage(null);
    const res = cancelBooking(bookingId);
    setFeedbackMessage({ id: bookingId, success: res.success, message: res.message });
  };

  const handleRate = (bookingId: string, rating: number) => {
    setFeedbackMessage(null);
    const res = rateBooking(bookingId, rating);
    setFeedbackMessage({ id: bookingId, success: res.success, message: res.message });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
      
      <div>
        <h1 className="font-display text-3xl text-[#09090B]">My Sessions</h1>
        <p className="text-sm font-medium text-zinc-600">Track active bookings, cancel with fair 2-hour refund rules, and rate completed sessions.</p>
      </div>

      {sessions.length === 0 ? (
        <div className="neo-box bg-white p-12 text-center space-y-4">
          <Calendar className="w-12 h-12 text-zinc-400 mx-auto" />
          <h3 className="font-display text-xl text-[#09090B]">No sessions booked yet</h3>
          <p className="text-sm text-zinc-600 max-w-md mx-auto">Explore the marketplace to book expert sessions using your time credits.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sessions.map(session => {
            const isLearner = session.learnerId === currentMember.id;
            const isMentor = session.mentorId === currentMember.id;
            const now = new Date().getTime();
            const start = new Date(session.startTime).getTime();
            const diffHours = (start - now) / (1000 * 60 * 60);

            return (
              <div 
                key={session.id}
                className="neo-box bg-white p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                {/* Left details */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider bg-[#D2E823] border border-[#09090B] px-2.5 py-0.5">
                      {session.category}
                    </span>
                    <span className={`text-xs font-bold px-2.5 py-0.5 border border-[#09090B] ${
                      session.status === 'Booked' 
                        ? 'bg-blue-100 text-blue-900' 
                        : session.status === 'Completed'
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-red-100 text-red-900'
                    }`}>
                      {session.status}
                    </span>
                    <span className="text-xs font-mono font-bold text-zinc-500">ID: {session.id}</span>
                  </div>

                  <h3 className="font-display text-lg text-[#09090B]">{session.title}</h3>

                  <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-zinc-700 pt-1">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-zinc-500" />
                      <span>{new Date(session.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })} ({session.durationMinutes}m)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Coins className="w-4 h-4 text-amber-600" />
                      <span>{session.creditCost} Credits</span>
                    </div>
                    <div>
                      <span className="text-zinc-500">{isLearner ? `Mentor: ${session.mentorName}` : `Learner Booking`}</span>
                    </div>
                  </div>

                  {feedbackMessage && feedbackMessage.id === session.id && (
                    <div className={`mt-3 p-3 border-2 border-[#09090B] text-xs font-bold flex items-center gap-2 shadow-[2px_2px_0_#09090B] ${
                      feedbackMessage.success ? 'bg-emerald-100 text-emerald-900' : 'bg-red-100 text-red-900'
                    }`}>
                      {feedbackMessage.success ? <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" /> : <AlertCircle className="w-4 h-4 shrink-0 text-red-700" />}
                      <span>{feedbackMessage.message}</span>
                    </div>
                  )}
                </div>

                {/* Right Actions / Status */}
                <div className="flex flex-col items-end gap-3 w-full md:w-auto shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-zinc-200">
                  
                  {/* Learner Cancellation */}
                  {isLearner && session.status === 'Booked' && (
                    <div className="space-y-2 text-right w-full md:w-auto">
                      <div className="text-[11px] font-bold text-zinc-500">
                        {diffHours >= 2 ? 'Full refund available' : '50% refund (rounded down) within 2h'}
                      </div>
                      <button
                        onClick={() => handleCancel(session.id)}
                        className="neo-button bg-white hover:bg-red-50 text-red-700 px-4 py-2 text-xs w-full md:w-auto"
                      >
                        Cancel Booking
                      </button>
                    </div>
                  )}

                  {/* Learner Rating on Completed session */}
                  {isLearner && session.status === 'Completed' && (
                    <div className="space-y-2 w-full md:w-auto bg-zinc-50 border-2 border-[#09090B] p-3 shadow-[2px_2px_0_#09090B]">
                      {session.rating !== undefined ? (
                        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Rated {session.rating}/5 Stars</span>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <span className="block text-xs font-bold text-zinc-700">Rate this session:</span>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map(star => (
                              <button
                                key={star}
                                onClick={() => handleRate(session.id, star)}
                                className="p-1 hover:scale-125 transition-transform"
                                title={`Rate ${star} stars`}
                              >
                                <Star className="w-5 h-5 text-[#09090B] hover:fill-[#D2E823]" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {isMentor && (
                    <span className="text-xs font-bold bg-[#D2E823] border border-[#09090B] px-3 py-1">
                      Your Teaching Session
                    </span>
                  )}

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
