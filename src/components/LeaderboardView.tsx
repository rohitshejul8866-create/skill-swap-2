/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useStore } from '../store';
import { Trophy, Star, Coins } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const { members, offers, bookings, ledgers } = useStore();

  const board = members
    .map((m) => {
      const myOffers = offers.filter((o) => o.mentorId === m.id);
      const myOfferIds = new Set(myOffers.map((o) => o.id));
      const completedSessions = bookings.filter((b) => myOfferIds.has(b.offerId) && b.status === 'Completed').length;
      
      const ratings = myOffers.map(o => o.rating * o.ratingCount);
      const totalRatingCount = myOffers.reduce((sum, o) => sum + o.ratingCount, 0);
      const avgRating = totalRatingCount > 0 ? (ratings.reduce((a, b) => a + b, 0) / totalRatingCount).toFixed(1) : '—';
      
      const earned = ledgers
        .filter((l) => l.memberId === m.id && l.type === 'mentor_earning')
        .reduce((acc, l) => acc + l.amount, 0);

      return {
        id: m.id,
        name: m.name,
        role: m.role,
        avatar: m.avatar,
        completedSessions,
        avgRating,
        offerCount: myOffers.length,
        earned,
      };
    })
    .sort((a, b) => b.completedSessions - a.completedSessions || b.earned - a.earned);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8 animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-white border-2 border-[#09090B] p-6 md:p-8 shadow-[4px_4px_0_#09090B] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#D2E823] border-2 border-[#09090B] px-3 py-1 text-xs font-bold shadow-[2px_2px_0_#09090B]">
            <Trophy className="w-4 h-4 text-[#09090B]" />
            <span>COMMUNITY RANKINGS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-display tracking-tight text-[#09090B]">
            Mentor Leaderboard
          </h1>
          <p className="text-sm text-zinc-600 max-w-xl">
            Ranked by completed teaching sessions, time-credits earned, and student review ratings across the SkillSwap peer network.
          </p>
        </div>
      </div>

      {/* Leaderboard Table / Cards */}
      <div className="bg-white border-2 border-[#09090B] shadow-[6px_6px_0_#09090B] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#09090B] text-[#F8F4E8] text-xs font-bold uppercase tracking-wider">
                <th className="py-4 px-6">Rank</th>
                <th className="py-4 px-6">Mentor</th>
                <th className="py-4 px-6 text-center">Completed Sessions</th>
                <th className="py-4 px-6 text-center">Credits Earned</th>
                <th className="py-4 px-6 text-center">Avg Rating</th>
                <th className="py-4 px-6 text-center">Active Offers</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#09090B] text-sm">
              {board.map((x, index) => (
                <tr key={x.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="py-4 px-6 font-display text-lg">
                    {index === 0 ? '🥇 #1' : index === 1 ? '🥈 #2' : index === 2 ? '🥉 #3' : `#${index + 1}`}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={x.avatar} alt={x.name} className="w-10 h-10 rounded-full border-2 border-[#09090B] object-cover" />
                      <div>
                        <div className="font-bold text-[#09090B]">{x.name}</div>
                        <div className="text-xs text-zinc-500">{x.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-center font-mono font-bold">
                    {x.completedSessions}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span className="inline-flex items-center gap-1 bg-[#D2E823] border border-[#09090B] px-2.5 py-1 text-xs font-bold font-mono">
                      <Coins className="w-3.5 h-3.5" />
                      +{x.earned} cr
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center font-mono">
                    <span className="inline-flex items-center gap-1 text-amber-600 font-bold">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                      {x.avgRating}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center font-mono">
                    {x.offerCount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
