import React from 'react';
import { useStore } from '../store';
import { Coins, Users, RefreshCw, BookOpen, Wallet, Calendar, UserCheck, LayoutGrid, Trophy } from 'lucide-react';

interface NavbarProps {
  activeTab: 'marketplace' | 'wallet' | 'sessions' | 'mentor' | 'leaderboard';
  setActiveTab: (tab: 'marketplace' | 'wallet' | 'sessions' | 'mentor' | 'leaderboard') => void;
  onBrowseClick: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onBrowseClick, onLogout }) => {
  const { currentMember, members, setCurrentMemberId, getMemberBalance, resetDemoData } = useStore();
  const balance = getMemberBalance(currentMember.id);

  return (
    <header className="sticky top-0 z-50 bg-[#F8F4E8] border-b-2 border-[#09090B] px-4 md:px-8 py-3.5 shadow-[0_4px_0_#09090B]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <button 
            onClick={() => { setActiveTab('marketplace'); onBrowseClick(); }}
            className="flex items-center gap-2 text-left group"
          >
            <div className="w-10 h-10 bg-[#D2E823] border-2 border-[#09090B] shadow-[2px_2px_0_#09090B] flex items-center justify-center font-display text-xl group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
              SS
            </div>
            <div>
              <span className="font-display text-xl tracking-tight text-[#09090B]">SkillSwap</span>
              <span className="block text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Roll No. 2601040016</span>
            </div>
          </button>

          {/* Mobile menu indicator or switcher */}
          <div className="flex md:hidden items-center gap-2">
            <div className="bg-[#D2E823] border-2 border-[#09090B] px-2.5 py-1 text-xs font-bold flex items-center gap-1 shadow-[2px_2px_0_#09090B]">
              <Coins className="w-3.5 h-3.5" />
              <span>{balance} Cr</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 md:gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <button
            onClick={() => { setActiveTab('marketplace'); onBrowseClick(); }}
            className={`px-3.5 py-2 text-sm font-bold border-2 border-[#09090B] flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'marketplace' 
                ? 'bg-[#D2E823] shadow-[2px_2px_0_#09090B] translate-x-[-1px] translate-y-[-1px]' 
                : 'bg-white hover:bg-zinc-100 shadow-[3px_3px_0_#09090B]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
            Marketplace
          </button>

          <button
            onClick={() => setActiveTab('wallet')}
            className={`px-3.5 py-2 text-sm font-bold border-2 border-[#09090B] flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'wallet' 
                ? 'bg-[#D2E823] shadow-[2px_2px_0_#09090B] translate-x-[-1px] translate-y-[-1px]' 
                : 'bg-white hover:bg-zinc-100 shadow-[3px_3px_0_#09090B]'
            }`}
          >
            <Wallet className="w-4 h-4" />
            Wallet
          </button>

          <button
            onClick={() => setActiveTab('sessions')}
            className={`px-3.5 py-2 text-sm font-bold border-2 border-[#09090B] flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'sessions' 
                ? 'bg-[#D2E823] shadow-[2px_2px_0_#09090B] translate-x-[-1px] translate-y-[-1px]' 
                : 'bg-white hover:bg-zinc-100 shadow-[3px_3px_0_#09090B]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            My Sessions
          </button>

          <button
            onClick={() => setActiveTab('mentor')}
            className={`px-3.5 py-2 text-sm font-bold border-2 border-[#09090B] flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'mentor' 
                ? 'bg-[#D2E823] shadow-[2px_2px_0_#09090B] translate-x-[-1px] translate-y-[-1px]' 
                : 'bg-white hover:bg-zinc-100 shadow-[3px_3px_0_#09090B]'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Mentor Desk
          </button>

          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`px-3.5 py-2 text-sm font-bold border-2 border-[#09090B] flex items-center gap-1.5 transition-all whitespace-nowrap ${
              activeTab === 'leaderboard' 
                ? 'bg-[#D2E823] shadow-[2px_2px_0_#09090B] translate-x-[-1px] translate-y-[-1px]' 
                : 'bg-white hover:bg-zinc-100 shadow-[3px_3px_0_#09090B]'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Leaderboard
          </button>
        </nav>

        {/* Right Actions: Member Switcher & Balance */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          
          {/* Balance Badge (Desktop) */}
          <div className="hidden md:flex items-center gap-2 bg-[#D2E823] border-2 border-[#09090B] px-3 py-1.5 shadow-[3px_3px_0_#09090B]">
            <Coins className="w-4 h-4 text-[#09090B]" />
            <div className="text-xs">
              <span className="font-bold">{balance} Credits</span>
            </div>
          </div>

          {/* Demo Member Switcher */}
          <div className="relative flex items-center gap-2 bg-white border-2 border-[#09090B] px-2.5 py-1 shadow-[3px_3px_0_#09090B]">
            <img 
              src={currentMember.avatar} 
              alt={currentMember.name} 
              className="w-6 h-6 rounded-full border border-[#09090B] object-cover"
            />
            <select
              value={currentMember.id}
              onChange={(e) => setCurrentMemberId(e.target.value)}
              aria-label="Switch active demo member"
              className="bg-transparent text-xs font-bold outline-none cursor-pointer pr-1"
            >
              {members.map(m => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.role.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>

          {/* Reset Demo Button */}
          <button
            onClick={() => {
              if (window.confirm('Reset all demo data to initial state?')) {
                resetDemoData();
              }
            }}
            title="Reset Demo Data"
            className="p-2 bg-white border-2 border-[#09090B] shadow-[3px_3px_0_#09090B] hover:bg-red-50 hover:translate-x-0.5 hover:translate-y-0.5 transition-all text-[#09090B]"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {/* Logout Button */}
          {onLogout && (
            <button
              onClick={onLogout}
              title="Sign Out"
              className="px-3 py-2 bg-zinc-900 text-white text-xs font-bold border-2 border-[#09090B] shadow-[3px_3px_0_#09090B] hover:bg-zinc-800 hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              Sign Out
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
