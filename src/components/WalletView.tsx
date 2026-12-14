import React from 'react';
import { useStore } from '../store';
import { Coins, Download, ArrowUpRight, ArrowDownLeft, RefreshCw, ShieldCheck, FileText } from 'lucide-react';

export const WalletView: React.FC = () => {
  const { currentMember, getMemberBalance, getMemberLedger } = useStore();
  const balance = getMemberBalance(currentMember.id);
  const ledger = getMemberLedger(currentMember.id);

  const exportCSV = () => {
    const headers = ['Transaction ID', 'Member ID', 'Type', 'Amount (Credits)', 'Session ID', 'Description', 'Date'];
    const rows = ledger.map(l => [
      l.id,
      l.memberId,
      l.type,
      l.amount,
      l.sessionId,
      `"${l.description.replace(/"/g, '""')}"`,
      new Date(l.date).toISOString()
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `skillswap_ledger_${currentMember.name.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
      
      {/* Header & Balance Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[#09090B]">Time Credit Wallet</h1>
          <p className="text-sm font-medium text-zinc-600">Every time credit earned or spent is permanently tracked with full ledger integrity.</p>
        </div>

        <button
          onClick={exportCSV}
          className="neo-button bg-white px-4 py-2.5 text-xs flex items-center gap-2 hover:bg-zinc-50"
        >
          <Download className="w-4 h-4" /> Export Ledger CSV
        </button>
      </div>

      {/* Balance Summary Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="neo-box-accent p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">Current Balance</span>
            <Coins className="w-6 h-6 text-[#09090B]" />
          </div>
          <div className="my-4">
            <span className="font-display text-5xl text-[#09090B]">{balance}</span>
            <span className="ml-2 font-bold text-sm text-zinc-800">Credits</span>
          </div>
          <div className="text-xs font-bold text-zinc-800 border-t border-[#09090B]/20 pt-3 flex items-center justify-between">
            <span>Starting Base: 10 Credits</span>
            <ShieldCheck className="w-4 h-4 text-[#09090B]" />
          </div>
        </div>

        <div className="neo-box bg-white p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Total Earned</span>
            <ArrowUpRight className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="my-4">
            <span className="font-display text-4xl text-emerald-700">
              +{ledger.filter(l => l.amount > 0).reduce((sum, l) => sum + l.amount, 0)}
            </span>
            <span className="ml-2 font-bold text-sm text-zinc-600">Credits</span>
          </div>
          <div className="text-xs font-bold text-zinc-500 border-t border-zinc-200 pt-3">
            From mentoring sessions & refunds
          </div>
        </div>

        <div className="neo-box bg-white p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Total Spent</span>
            <ArrowDownLeft className="w-6 h-6 text-amber-600" />
          </div>
          <div className="my-4">
            <span className="font-display text-4xl text-amber-700">
              {ledger.filter(l => l.amount < 0).reduce((sum, l) => sum + l.amount, 0)}
            </span>
            <span className="ml-2 font-bold text-sm text-zinc-600">Credits</span>
          </div>
          <div className="text-xs font-bold text-zinc-500 border-t border-zinc-200 pt-3">
            From session bookings
          </div>
        </div>

      </div>

      {/* Ledger Table */}
      <div className="neo-box bg-white overflow-hidden">
        <div className="p-6 border-b-2 border-[#09090B] flex items-center justify-between bg-zinc-50">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#09090B]" />
            <h2 className="font-display text-lg text-[#09090B]">Transaction Ledger</h2>
          </div>
          <span className="text-xs font-bold bg-[#D2E823] border border-[#09090B] px-2.5 py-1">
            {ledger.length} Recorded Transactions
          </span>
        </div>

        {ledger.length === 0 ? (
          <div className="p-12 text-center text-zinc-500 text-sm font-medium">
            No transactions in your ledger yet. Book a session or teach a student to earn credits!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#09090B] bg-zinc-100 text-xs font-bold uppercase tracking-wider text-zinc-700">
                  <th className="p-4">Type</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Session ID</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-zinc-200 text-sm">
                {ledger.map((entry) => {
                  const isPositive = entry.amount > 0;
                  return (
                    <tr key={entry.id} className="hover:bg-zinc-50/80">
                      <td className="p-4 font-bold">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 border text-xs ${
                          entry.type === 'mentor_earning' 
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300' 
                            : entry.type === 'refund'
                            ? 'bg-blue-100 text-blue-900 border-blue-300'
                            : 'bg-amber-100 text-amber-900 border-amber-300'
                        }`}>
                          {entry.type === 'mentor_earning' && 'Earning'}
                          {entry.type === 'refund' && 'Refund'}
                          {entry.type === 'booking_debit' && 'Booking'}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-zinc-900">{entry.description}</td>
                      <td className="p-4 font-mono text-xs text-zinc-600">{entry.sessionId}</td>
                      <td className="p-4 text-xs text-zinc-600">{new Date(entry.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td>
                      <td className={`p-4 text-right font-display text-base ${isPositive ? 'text-emerald-700' : 'text-amber-700'}`}>
                        {isPositive ? `+${entry.amount}` : entry.amount} Cr
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
