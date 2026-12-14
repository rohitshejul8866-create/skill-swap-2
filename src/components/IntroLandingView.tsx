/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Star, ShieldCheck, Sparkles, CheckCircle2, BookOpen, Clock, Coins, Trophy } from 'lucide-react';

interface IntroLandingViewProps {
  onProceedToLogin: () => void;
}

export const IntroLandingView: React.FC<IntroLandingViewProps> = ({ onProceedToLogin }) => {
  return (
    <div className="min-h-screen bg-[#F8F4E8] text-[#09090B] flex flex-col font-sans selection:bg-[#D2E823] selection:text-[#09090B]">
      
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-[#F8F4E8] border-b-2 border-[#09090B] px-6 md:px-12 py-4 flex items-center justify-between shadow-[0_4px_0_#09090B]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D2E823] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] flex items-center justify-center font-display text-xl">
            SS
          </div>
          <div>
            <span className="font-display text-xl tracking-tight text-[#09090B]">SkillSwap</span>
            <span className="block text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Roll No. 2601040016</span>
          </div>
        </div>

        <button
          onClick={onProceedToLogin}
          className="px-5 py-2.5 bg-[#D2E823] text-[#09090B] text-sm font-bold border-2 border-[#09090B] shadow-[3px_3px_0_#09090B] flex items-center gap-2 hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
        >
          <span>Sign In / Register</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#D2E823] border-2 border-[#09090B] px-3.5 py-1 text-xs font-bold shadow-[2px_2px_0_#09090B]">
              <Sparkles className="w-4 h-4 text-[#09090B]" />
              <span>PEER TIME-CREDIT ACADEMIC NETWORK</span>
            </div>

            <h1 className="font-display text-4xl md:text-6xl tracking-tight text-[#09090B] leading-tight">
              Teach what you know.<br />
              Learn what you need.<br />
              <span className="underline decoration-[#09090B] decoration-4">Paid in time credits, not money.</span>
            </h1>

            <p className="text-base text-zinc-700 max-w-xl leading-relaxed">
              SkillSwap is a trust-based student peer community. Spend 1 hour teaching programming, design, or languages to earn 1 credit, then spend your time-credits learning any subject from expert peers on campus.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onProceedToLogin}
                className="px-8 py-4 bg-[#D2E823] text-[#09090B] text-sm font-bold border-2 border-[#09090B] shadow-[4px_4px_0_#09090B] flex items-center justify-center gap-2 hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
              >
                <span>Get Started with 10 Free Credits</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="neo-box bg-white p-8 border-2 border-[#09090B] shadow-[8px_8px_0_#09090B] space-y-6">
              <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-4">
                <span className="font-display text-lg text-[#09090B]">Time-Credit Economy</span>
                <Coins className="w-6 h-6 text-amber-600" />
              </div>

              <div className="space-y-4 text-xs">
                <div className="bg-[#F8F4E8] border-2 border-[#09090B] p-4 space-y-2">
                  <div className="flex justify-between font-bold">
                    <span>Starting Balance</span>
                    <span className="font-mono">10 Credits</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Python Masterclass Session</span>
                    <span className="font-mono text-red-600">-3 Credits</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Teaching Mentorship Earnings</span>
                    <span className="font-mono text-emerald-600">+4 Credits</span>
                  </div>
                  <div className="border-t-2 border-[#09090B]/20 pt-2 flex justify-between font-bold text-[#09090B]">
                    <span>Available Balance</span>
                    <span className="font-mono text-sm bg-[#D2E823] px-2 py-0.5 border border-[#09090B]">11 Credits</span>
                  </div>
                </div>

                <div className="space-y-2 text-zinc-700">
                  <p className="font-bold text-[#09090B]">Platform Rules & Highlights:</p>
                  <ul className="space-y-1.5 pl-1">
                    <li>• <strong>2-Hour Cancellation:</strong> Full refund if cancelled 2+ hours ahead.</li>
                    <li>• <strong>Strict Booking Checks:</strong> No self-booking, no overlapping slots.</li>
                    <li>• <strong>Mentor Leaderboard:</strong> Track completed sessions & ratings.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* How SkillSwap Works */}
        <div className="space-y-10 pt-12 border-t-2 border-[#09090B]">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="font-display text-3xl tracking-tight text-[#09090B]">How SkillSwap Works</h2>
            <p className="text-sm text-zinc-600">A simple three-step exchange loop built on peer trust.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="neo-box bg-white p-8 border-2 border-[#09090B] shadow-[4px_4px_0_#09090B] space-y-4">
              <div className="w-10 h-10 bg-[#D2E823] border-2 border-[#09090B] flex items-center justify-center font-display font-bold">01</div>
              <h3 className="font-display text-xl text-[#09090B]">List Your Skill</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">Publish mentoring offers with title, category, level, duration, and future time slots.</p>
            </div>

            <div className="neo-box bg-white p-8 border-2 border-[#09090B] shadow-[4px_4px_0_#09090B] space-y-4">
              <div className="w-10 h-10 bg-[#D2E823] border-2 border-[#09090B] flex items-center justify-center font-display font-bold">02</div>
              <h3 className="font-display text-xl text-[#09090B]">Book & Exchange</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">Pick time slots and book sessions with credits escrowed securely with instant validation checks.</p>
            </div>

            <div className="neo-box bg-white p-8 border-2 border-[#09090B] shadow-[4px_4px_0_#09090B] space-y-4">
              <div className="w-10 h-10 bg-[#D2E823] border-2 border-[#09090B] flex items-center justify-center font-display font-bold">03</div>
              <h3 className="font-display text-xl text-[#09090B]">Complete & Rate</h3>
              <p className="text-xs text-zinc-600 leading-relaxed">Mentors mark sessions completed after start time, and learners submit 1-5 star ratings.</p>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-[#09090B] text-[#F8F4E8] py-8 px-6 border-t-4 border-[#09090B]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-bold">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#D2E823] text-[#09090B] border border-white flex items-center justify-center font-display text-xs">
              SS
            </div>
            <span>SkillSwap Peer Time-Credit Platform</span>
          </div>
          <div className="bg-[#D2E823] text-[#09090B] px-3 py-1 border border-white">
            Roll No. 2601040016
          </div>
        </div>
      </footer>

    </div>
  );
};
