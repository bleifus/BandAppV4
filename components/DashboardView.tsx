
import React from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ChevronRight,
  TrendingUp,
  MessageSquare,
  Trash2,
  ChevronDown,
  Layers
} from 'lucide-react';
import { BandEvent, Member, Task, AttendanceStatus, EventStatus } from '../types';
import { EVENT_STATUS_LABELS } from '../constants';

interface DashboardViewProps {
  events: BandEvent[];
  members: Member[];
  tasks: Task[];
  currentUser: Member;
  activeBandName: string;
  setActiveTab: (tab: string) => void;
  onUpdateAttendance: (eventId: string, memberId: string, status: AttendanceStatus) => void;
  onUpdateEventStatus: (eventId: string, status: EventStatus) => void;
  onDeleteEvent: (eventId: string) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ 
  events, 
  members, 
  tasks, 
  currentUser,
  activeBandName,
  setActiveTab, 
  onUpdateAttendance,
  onUpdateEventStatus,
  onDeleteEvent 
}) => {
  const upcomingEvents = [...events]
    .filter(e => new Date(e.date) >= new Date(new Date().setHours(0,0,0,0)))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const pendingTasks = tasks.filter(t => !t.completed).slice(0, 5);
  const totalIncome = events.reduce((acc, curr) => acc + (curr.fee || 0), 0);
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col space-y-1">
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <Layers size={32} className="text-[#ff6b35]" />
          {activeBandName}
        </h1>
        <p className="text-[#a0a0a0] font-medium ml-11">Willkommen zurück im Dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[#a0a0a0] text-sm font-medium">Band-Einnahmen</p>
            <h3 className="text-2xl font-bold mt-1">€{totalIncome}</h3>
          </div>
          <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center">
            <TrendingUp size={24} />
          </div>
        </div>
        <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[#a0a0a0] text-sm font-medium">Offene Aufgaben</p>
            <h3 className="text-2xl font-bold mt-1">{tasks.filter(t => !t.completed).length}</h3>
          </div>
          <div className="w-12 h-12 bg-[#ff6b35]/10 text-[#ff6b35] rounded-xl flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
        </div>
        <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[#a0a0a0] text-sm font-medium">Mitglieder</p>
            <h3 className="text-2xl font-bold mt-1">{members.length}/10</h3>
          </div>
          <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
            <Calendar size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-xl font-bold">Nächste Termine</h2>
            <button onClick={() => setActiveTab('calendar')} className="text-sm text-[#ff6b35] hover:underline flex items-center gap-1">
              Alle sehen <ChevronRight size={14} />
            </button>
          </div>
          
          <div className="space-y-4">
            {upcomingEvents.map(event => (
              <div key={event.id} className="bg-[#1a1a1a] p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-all group relative">
                <button onClick={() => onDeleteEvent(event.id)} className="absolute top-4 right-4 p-2 text-[#a0a0a0] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 size={16} />
                </button>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 bg-[#ff6b35]/10 text-[#ff6b35] rounded-xl flex flex-col items-center justify-center shrink-0">
                      <span className="text-xs font-bold uppercase">{new Date(event.date).toLocaleDateString('de-DE', { month: 'short' })}</span>
                      <span className="text-xl font-bold leading-none">{new Date(event.date).getDate()}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-[#a0a0a0]">{event.type}</span>
                        {currentUser.role === 'Admin' ? (
                          <div className="relative inline-block">
                            <select
                              value={event.status}
                              onChange={(e) => onUpdateEventStatus(event.id, e.target.value as EventStatus)}
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded appearance-none outline-none cursor-pointer pr-5 ${event.status === 'Confirmed' ? 'bg-green-500/20 text-green-500' : event.status === 'CancelledByBand' || event.status === 'CancelledByUser' ? 'bg-red-500/20 text-red-500' : 'bg-[#ff6b35]/20 text-[#ff6b35]'}`}
                            >
                              {Object.entries(EVENT_STATUS_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                            </select>
                            <ChevronDown size={10} className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
                          </div>
                        ) : (
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${event.status === 'Confirmed' ? 'bg-green-500/20 text-green-500' : 'bg-[#ff6b35]/20 text-[#ff6b35]'}`}>{EVENT_STATUS_LABELS[event.status]}</span>
                        )}
                      </div>
                      <h4 className="text-lg font-bold mt-1 group-hover:text-[#ff6b35] transition-colors">{event.title}</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-[#a0a0a0]">
                        <span className="flex items-center gap-1"><Clock size={14} /> {event.time}</span>
                        <span className="flex items-center gap-1 group-hover:text-white transition-colors"><MapPin size={14} /> {event.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex -space-x-2">
                    {members.length > 0 ? members.map(member => (
                      <div key={member.id} className={`w-8 h-8 rounded-full border-2 border-[#1a1a1a] relative overflow-hidden bg-[#2a2a2a] ${event.attendance[member.id] === 'Confirmed' ? 'border-green-500' : event.attendance[member.id] === 'Declined' ? 'border-red-500' : 'border-white/20'}`} title={`${member.name}: ${event.attendance[member.id] || 'Pending'}`}>
                        <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                      </div>
                    )) : <span className="text-[10px] text-[#a0a0a0] italic">Keine Mitglieder</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => onUpdateAttendance(event.id, currentUser.id, 'Confirmed')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${event.attendance[currentUser.id] === 'Confirmed' ? 'bg-green-500 text-white shadow-lg shadow-green-500/20' : 'bg-white/5 text-[#a0a0a0] hover:bg-white/10'}`}>Zusagen</button>
                    <button onClick={() => onUpdateAttendance(event.id, currentUser.id, 'Declined')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${event.attendance[currentUser.id] === 'Declined' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 'bg-white/5 text-[#a0a0a0] hover:bg-white/10'}`}>Absagen</button>
                  </div>
                </div>
              </div>
            ))}
            {upcomingEvents.length === 0 && (
              <div className="text-center py-12 bg-[#1a1a1a] rounded-2xl border border-white/5 text-[#a0a0a0] italic">
                Keine anstehenden Termine für {activeBandName}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Aufgaben</h2>
              <button onClick={() => setActiveTab('tasks')} className="text-sm text-[#ff6b35] hover:underline">Verwalten</button>
            </div>
            <div className="space-y-4">
              {pendingTasks.map(task => (
                <div key={task.id} className="flex items-center gap-4 group cursor-pointer">
                  <div className={`w-5 h-5 rounded border-2 transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-white/20 group-hover:border-[#ff6b35]'}`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{task.title}</p>
                    <p className="text-[10px] text-[#a0a0a0] uppercase font-bold tracking-tight">Fällig: {task.deadline || 'Kein Datum'}</p>
                  </div>
                  <img src={members.find(m => m.id === task.assignedTo)?.avatar || 'https://ui-avatars.com/api/?name=?'} className="w-6 h-6 rounded-full opacity-60" alt="assignee" />
                </div>
              ))}
              {pendingTasks.length === 0 && (
                <div className="text-center py-4 text-[#a0a0a0] italic">Alles erledigt! 🤘</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
