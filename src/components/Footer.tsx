import React from 'react';
import { Coins, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#09090B] text-[#F8F4E8] border-t-4 border-[#09090B] mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="w-8 h-8 bg-[#D2E823] text-[#09090B] border-2 border-[#F8F4E8] flex items-center justify-center font-display text-sm">
              SS
            </div>
            <span className="font-display text-xl tracking-tight text-white">SkillSwap</span>
          </div>
          <p className="text-xs text-zinc-400 max-w-sm">
            Peer Skill Exchange & Time-Credit Platform for students. Teach one hour, learn one hour. Keep every credit honest.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-bold text-zinc-300">
          <span className="bg-[#D2E823] text-[#09090B] px-3 py-1 border border-[#F8F4E8]">Roll No. 2601040016</span>
          <span>© 2026 SkillSwap</span>
        </div>

      </div>
    </footer>
  );
};
