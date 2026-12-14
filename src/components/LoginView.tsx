/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../store';
import { Coins, Sparkles, ArrowRight, ShieldCheck, UserCheck, Lock, Mail } from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const { members, currentMember, setCurrentMemberId } = useStore();
  const [email, setEmail] = useState('maya@skillswap.test');
  const [password, setPassword] = useState('password123');
  const [selectedMemberId, setSelectedMemberId] = useState(currentMember.id);
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentMemberId(selectedMemberId);
    onLoginSuccess();
  };

  const handleDemoSelect = (id: string) => {
    setSelectedMemberId(id);
    setCurrentMemberId(id);
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-[#F8F4E8] text-[#09090B] flex flex-col justify-center items-center p-4 md:p-8 font-sans selection:bg-[#D2E823] selection:text-[#09090B]">
      
      <div className="max-w-md w-full space-y-8 animate-fadeIn">
        
        {/* Brand Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D2E823] border-4 border-[#09090B] shadow-[4px_4px_0_#09090B] font-display text-2xl mb-2">
            SS
          </div>
          <h1 className="text-4xl font-display tracking-tight text-[#09090B]">SkillSwap</h1>
          <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest">
            Roll No. 2601040016 · Peer Skill Exchange & Time-Credit Platform
          </p>
        </div>

        {/* Login Box */}
        <div className="neo-box bg-white p-6 md:p-8 space-y-6 shadow-[8px_8px_0_#09090B]">
          
          <div className="flex items-center justify-between border-b-2 border-[#09090B] pb-4">
            <h2 className="font-display text-xl text-[#09090B]">
              {isRegistering ? 'Create Student Account' : 'Sign in to SkillSwap'}
            </h2>
            <span className="text-xs bg-[#D2E823] border border-[#09090B] px-2 py-0.5 font-bold">
              +10 Welcome Cr
            </span>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            
            {!isRegistering ? (
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">
                  Select Demo Student Profile
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {members.map(m => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMemberId(m.id)}
                      className={`p-3 text-left border-2 border-[#09090B] flex items-center justify-between transition-all ${
                        selectedMemberId === m.id
                          ? 'bg-[#D2E823] shadow-[3px_3px_0_#09090B]'
                          : 'bg-white hover:bg-zinc-50 shadow-[2px_2px_0_#09090B]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full border border-[#09090B] object-cover" />
                        <div>
                          <div className="font-bold text-xs">{m.name}</div>
                          <div className="text-[10px] text-zinc-500">{m.role}</div>
                        </div>
                      </div>
                      {selectedMemberId === m.id && (
                        <span className="text-xs font-bold bg-white border border-[#09090B] px-2 py-0.5">Active</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Turner"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="neo-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">Student Email</label>
                  <input
                    type="email"
                    required
                    placeholder="student@university.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="neo-input w-full text-sm"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="neo-input w-full pl-10 text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full neo-button bg-[#D2E823] py-3 text-sm font-bold flex items-center justify-center gap-2 shadow-[4px_4px_0_#09090B] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              <span>{isRegistering ? 'Register & Claim 10 Credits' : 'Enter Marketplace'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </form>

          <div className="text-center pt-2 border-t border-zinc-200">
            <button
              type="button"
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-xs font-bold text-zinc-600 hover:text-black underline"
            >
              {isRegistering ? 'Already have an account? Sign In' : "New student? Register for free credits"}
            </button>
          </div>

        </div>

        {/* Footer info */}
        <div className="text-center text-xs text-zinc-500 space-y-1">
          <p>Secure peer-to-peer time-credit economy with escrow & verified reviews.</p>
          <p>© 2026 SkillSwap Platform</p>
        </div>

      </div>

    </div>
  );
};
