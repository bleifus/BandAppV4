
import React, { useState } from 'react';
import { Music, Search, Filter, PlayCircle, MoreHorizontal, Plus, Clock, Disc, Activity } from 'lucide-react';
import { Song } from '../types';

const RepertoireView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'setlists'>('all');
  const [songs, setSongs] = useState<Song[]>([]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Repertoire & Songs</h2>
        <div className="flex bg-white/5 p-1 rounded-xl">
          <button onClick={() => setActiveTab('all')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'all' ? 'bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/20' : 'text-[#a0a0a0] hover:text-white'}`}>Alle Songs</button>
          <button onClick={() => setActiveTab('setlists')} className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'setlists' ? 'bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/20' : 'text-[#a0a0a0] hover:text-white'}`}>Setlisten</button>
        </div>
      </div>

      {activeTab === 'all' ? (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0]" size={18} />
              <input type="text" placeholder="Song suchen..." className="w-full pl-12 pr-4 py-3 bg-[#1a1a1a] rounded-2xl border border-white/5 focus:border-[#ff6b35]/50 outline-none text-sm transition-all text-white" />
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-3 bg-[#1a1a1a] rounded-2xl border border-white/5 text-[#a0a0a0] hover:text-white flex items-center gap-2 transition-all"><Filter size={18} /> Filter</button>
              <button className="px-6 py-3 bg-[#ff6b35] text-white rounded-2xl flex items-center gap-2 font-bold shadow-lg shadow-[#ff6b35]/20 hover:bg-[#ff8c42] transition-all"><Plus size={18} /> Neuer Song</button>
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded-3xl border border-white/5 overflow-hidden">
            <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 border-b border-white/5 text-[10px] font-bold text-[#a0a0a0] uppercase tracking-widest">
              <div className="col-span-5">Titel & Artist</div>
              <div className="col-span-2">Tonart / Dauer</div>
              <div className="col-span-3">Status</div>
              <div className="col-span-2 text-right">Aktionen</div>
            </div>
            <div className="divide-y divide-white/5">
              {songs.length === 0 ? (
                <div className="p-12 text-center text-[#a0a0a0] italic text-sm">Noch keine Songs hinzugefügt. Klicke auf "Neuer Song", um zu starten.</div>
              ) : (
                songs.map(song => (
                  <div key={song.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 hover:bg-white/2 transition-colors group cursor-pointer">
                    <div className="col-span-1 md:col-span-5 flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-[#ff6b35] group-hover:bg-[#ff6b35]/20 transition-all"><Music size={20} /></div>
                      <div>
                        <h4 className="font-bold">{song.title}</h4>
                        <p className="text-xs text-[#a0a0a0]">{song.artist}</p>
                      </div>
                    </div>
                    <div className="col-span-1 md:col-span-2 flex items-center gap-4 text-sm font-medium">
                      <span className="md:hidden text-[#a0a0a0]">Info:</span>
                      <span className="text-[#ff6b35]">{song.key}</span>
                      <span className="text-[#a0a0a0]">• {song.duration}</span>
                    </div>
                    <div className="col-span-1 md:col-span-3 flex items-center">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${song.status === 'Live-Ready' ? 'bg-green-500/10 text-green-500' : song.status === 'InWork' ? 'bg-blue-500/10 text-blue-500' : 'bg-yellow-500/10 text-yellow-500'}`}>{song.status}</span>
                    </div>
                    <div className="col-span-1 md:col-span-2 flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-white/5 rounded-lg text-[#a0a0a0] hover:text-white transition-all"><PlayCircle size={20} /></button>
                      <button className="p-2 hover:bg-white/5 rounded-lg text-[#a0a0a0] hover:text-white transition-all"><MoreHorizontal size={20} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#1a1a1a] p-6 rounded-3xl border border-white/5 border-dashed flex flex-col items-center justify-center text-center space-y-4 hover:border-[#ff6b35]/50 transition-all cursor-pointer group py-12">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-[#ff6b35] group-hover:scale-110 transition-transform"><Plus size={32} /></div>
            <div>
              <h4 className="font-bold text-white">Neue Setliste</h4>
              <p className="text-sm text-[#a0a0a0]">Drag & Drop Editor starten</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RepertoireView;
