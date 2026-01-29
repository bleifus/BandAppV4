
import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownLeft, Wallet, PieChart } from 'lucide-react';
import { BandEvent } from '../types';

interface FinanceViewProps {
  events: BandEvent[];
}

const FinanceView: React.FC<FinanceViewProps> = ({ events }) => {
  const totalIncome = events.reduce((acc, curr) => acc + (curr.fee || 0), 0);
  const totalCosts = events.reduce((acc, curr) => acc + (curr.costs || 0), 0);
  const netProfit = totalIncome - totalCosts;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Finanzen & Gigs</h2>
        <button className="px-4 py-2 bg-[#ff6b35] text-white rounded-xl font-bold shadow-lg shadow-[#ff6b35]/20">Eintrag hinzufügen</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#222] p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-700"><DollarSign size={120} /></div>
          <div className="flex items-center gap-3 text-green-500 mb-2">
            <ArrowUpRight size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">Einnahmen</span>
          </div>
          <h3 className="text-4xl font-black text-white">€{totalIncome}</h3>
          <p className="text-xs text-[#a0a0a0] mt-4 font-medium">Gesamtübersicht</p>
        </div>
        <div className="bg-[#1a1a1a] p-8 rounded-3xl border border-white/5 relative group">
          <div className="flex items-center gap-3 text-red-500 mb-2">
            <ArrowDownLeft size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">Ausgaben</span>
          </div>
          <h3 className="text-4xl font-black text-white">€{totalCosts}</h3>
          <p className="text-xs text-[#a0a0a0] mt-4 font-medium">Fixkosten & Equipment</p>
        </div>
        <div className="bg-[#ff6b35] p-8 rounded-3xl border border-white/5 text-white shadow-2xl shadow-[#ff6b35]/20 group">
          <div className="flex items-center gap-3 mb-2">
            <Wallet size={20} />
            <span className="text-xs font-bold uppercase tracking-widest">Netto Bandkasse</span>
          </div>
          <h3 className="text-4xl font-black">€{netProfit}</h3>
          <p className="text-xs text-white/80 mt-4 font-medium">Zum Auszahlen verfügbar</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#1a1a1a] rounded-3xl border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-bold flex items-center gap-2 text-white"><TrendingUp size={18} className="text-[#ff6b35]" /> Transaktionen</h3>
            <button className="text-xs text-[#ff6b35] font-bold hover:underline">Export CSV</button>
          </div>
          <div className="divide-y divide-white/5">
            {events.filter(e => e.fee || e.costs).length === 0 ? (
              <div className="p-12 text-center text-[#a0a0a0] italic text-sm">Keine Transaktionen erfasst</div>
            ) : (
              events.filter(e => e.fee || e.costs).map(event => (
                <div key={event.id} className="p-6 flex items-center justify-between hover:bg-white/2 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${event.fee ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                      {event.fee ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">{event.title}</h4>
                      <p className="text-xs text-[#a0a0a0]">{new Date(event.date).toLocaleDateString('de-DE')}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-sm ${event.fee ? 'text-green-500' : 'text-red-500'}`}>{event.fee ? `+€${event.fee}` : `-€${event.costs}`}</p>
                    <p className="text-[10px] text-[#a0a0a0] font-bold uppercase">{event.status}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-3xl border border-white/5">
          <h3 className="font-bold mb-6 flex items-center gap-2 text-white"><PieChart size={18} className="text-[#ff6b35]" /> Kostenaufteilung</h3>
          <div className="space-y-6">
            <div className="text-center py-8 text-[#a0a0a0] italic text-sm">Keine Mitglieder für Abrechnung verfügbar</div>
          </div>
          <button className="w-full mt-6 py-3 border border-[#ff6b35]/30 text-[#ff6b35] hover:bg-[#ff6b35] hover:text-white rounded-2xl font-bold transition-all text-sm">Kostenabrechnung starten</button>
        </div>
      </div>
    </div>
  );
};

export default FinanceView;
