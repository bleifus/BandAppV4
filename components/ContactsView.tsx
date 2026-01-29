
import React, { useState } from 'react';
import { Users, Plus, UserPlus, Shield, User, Trash2, Mail, Send, Clock, AlertCircle } from 'lucide-react';
import { Member, Invitation } from '../types';

interface ContactsViewProps {
  members: Member[];
  invitations: Invitation[];
  onInviteMember: (email: string, role: 'Admin' | 'Member') => void;
  onRemoveInvitation: (id: string) => void;
}

const ContactsView: React.FC<ContactsViewProps> = ({ members, invitations, onInviteMember, onRemoveInvitation }) => {
  const [showForm, setShowForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Admin' | 'Member'>('Member');

  const totalOccupied = members.length + invitations.length;

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;
    onInviteMember(inviteEmail, inviteRole);
    setInviteEmail('');
    setShowForm(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold">Mitglieder & Einladungen</h2>
          <div className="flex items-center gap-3 mt-2">
            <div className="w-32 h-2 bg-white/5 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${totalOccupied >= 10 ? 'bg-red-500' : 'bg-[#ff6b35]'}`}
                style={{ width: `${(totalOccupied / 10) * 100}%` }}
              ></div>
            </div>
            <p className="text-xs text-[#a0a0a0] font-bold uppercase tracking-tight">
              {totalOccupied} / 10 Plätze belegt
            </p>
          </div>
        </div>
        {totalOccupied < 10 && (
          <button 
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-[#ff6b35] text-white rounded-xl font-bold shadow-lg shadow-[#ff6b35]/20 flex items-center gap-2 hover:scale-105 transition-all"
          >
            <UserPlus size={18} /> Per E-Mail einladen
          </button>
        )}
      </div>

      {showForm && (
        <form onSubmit={handleInvite} className="bg-[#1a1a1a] p-8 rounded-3xl border border-[#ff6b35]/30 animate-in slide-in-from-top-4 duration-300 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#ff6b35]/10 rounded-xl flex items-center justify-center text-[#ff6b35]"><Mail size={20} /></div>
            <div>
              <h3 className="font-bold">Mitglied einladen</h3>
              <p className="text-xs text-[#a0a0a0]">Die Person erhält einen Link zur Band-Zentrale.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-[#a0a0a0] ml-1">E-Mail Adresse</label>
              <input 
                autoFocus
                type="email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#ff6b35] outline-none"
                value={inviteEmail}
                onChange={e => setInviteEmail(e.target.value)}
                placeholder="musiker@beispiel.de"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-[#a0a0a0] ml-1">Rolle im Team</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[#ff6b35] outline-none appearance-none"
                value={inviteRole}
                onChange={e => setInviteRole(e.target.value as 'Admin' | 'Member')}
              >
                <option value="Member">Mitglied (Lesen/Schreiben)</option>
                <option value="Admin">Admin (Volle Kontrolle)</option>
              </select>
            </div>
          </div>
          <div className="mt-8 flex gap-3">
            <button type="submit" className="flex-1 py-3 bg-[#ff6b35] text-white rounded-xl font-bold shadow-lg shadow-[#ff6b35]/20 flex items-center justify-center gap-2">
              <Send size={18} /> Einladung senden
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 bg-white/5 text-[#a0a0a0] rounded-xl font-bold">Abbrechen</button>
          </div>
        </form>
      )}

      {/* Pending Invitations Section */}
      {invitations.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase text-[#a0a0a0] tracking-widest flex items-center gap-2">
            <Clock size={14} /> Ausstehende Einladungen
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {invitations.map(invite => (
              <div key={invite.id} className="bg-white/2 p-5 rounded-2xl border border-white/5 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-[#a0a0a0]"><Mail size={18} /></div>
                  <div>
                    <p className="text-sm font-bold text-white truncate max-w-[140px]">{invite.email}</p>
                    <p className="text-[10px] text-[#ff6b35] font-bold uppercase">{invite.role}</p>
                  </div>
                </div>
                <button 
                  onClick={() => onRemoveInvitation(invite.id)}
                  className="p-2 text-[#a0a0a0] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Members Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase text-[#a0a0a0] tracking-widest flex items-center gap-2">
          <Users size={14} /> Aktive Mitglieder
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map(member => (
            <div key={member.id} className="bg-[#1a1a1a] p-6 rounded-3xl border border-white/5 flex flex-col items-center text-center space-y-4 group transition-all hover:border-white/10 shadow-xl">
              <div className="relative">
                <img src={member.avatar} className="w-20 h-20 rounded-full border-2 border-white/5 shadow-xl" alt={member.name} />
                {member.role === 'Admin' && (
                  <div className="absolute -top-1 -right-1 bg-[#ff6b35] p-1.5 rounded-full border-2 border-[#1a1a1a]" title="Admin">
                    <Shield size={12} className="text-white" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{member.name}</h3>
                <p className="text-sm text-[#ff6b35] font-medium">{member.instrument || 'Kein Instrument'}</p>
                <p className="text-[10px] text-[#555] mt-1">{member.email}</p>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${member.role === 'Admin' ? 'bg-[#ff6b35]/20 text-[#ff6b35]' : 'bg-white/5 text-[#a0a0a0]'}`}>
                  {member.role}
                </span>
              </div>
            </div>
          ))}

          {members.length === 0 && (
            <div className="col-span-full py-20 bg-[#1a1a1a] rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center text-[#a0a0a0] space-y-4">
              <User size={48} className="opacity-20" />
              <p className="italic">Keine Mitglieder in dieser Band.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactsView;
