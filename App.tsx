
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  MessageSquare, 
  CheckSquare, 
  Music, 
  Euro, 
  Users, 
  Package, 
  Menu, 
  X, 
  Bell, 
  Settings, 
  Plus,
  ChevronDown,
  Layers,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import DashboardView from './components/DashboardView';
import CalendarView from './components/CalendarView';
import ChatView from './components/ChatView';
import TasksView from './components/TasksView';
import RepertoireView from './components/RepertoireView';
import FinanceView from './components/FinanceView';
import ContactsView from './components/ContactsView';
import LoginView from './components/LoginView';
import { Member, BandEvent, Task, Song, Band, AttendanceStatus, EventStatus, Invitation } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showBandSwitcher, setShowBandSwitcher] = useState(false);
  
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<Member | null>(null);

  // App data state
  const [bands, setBands] = useState<Band[]>([]);
  const [activeBandId, setActiveBandId] = useState<string | null>(null);
  const [events, setEvents] = useState<BandEvent[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);

  // Active band context
  const activeBand = bands.find(b => b.id === activeBandId) || null;
  const activeBandEvents = events.filter(e => e.bandId === activeBandId);
  const activeBandTasks = tasks.filter(t => t.bandId === activeBandId);
  const activeBandSongs = songs.filter(s => s.bandId === activeBandId);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', label: 'Kalender', icon: Calendar },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'tasks', label: 'Aufgaben', icon: CheckSquare },
    { id: 'repertoire', label: 'Repertoire', icon: Music },
    { id: 'finances', label: 'Finanzen', icon: Euro },
    { id: 'equipment', label: 'Equipment', icon: Package },
    { id: 'contacts', label: 'Mitglieder', icon: Users },
  ];

  const handleLogin = (loginData: { name: string; email: string }) => {
    const newUser: Member = {
      id: 'user-' + Date.now(),
      name: loginData.name,
      email: loginData.email,
      role: 'Admin',
      instrument: 'Management',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(loginData.name)}&background=ff6b35&color=fff`
    };
    setUser(newUser);
    setIsLoggedIn(true);
  };

  const handleCreateBand = () => {
    const name = prompt('Name der neuen Band:');
    if (!name || !user) return;
    const newBand: Band = {
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      members: [user],
      invitations: []
    };
    setBands([...bands, newBand]);
    setActiveBandId(newBand.id);
    setShowBandSwitcher(false);
  };

  const handleInviteMember = (email: string, role: 'Admin' | 'Member') => {
    if (!activeBand) return;
    if (activeBand.members.length + activeBand.invitations.length >= 10) {
      alert('Maximal 10 Mitglieder (inkl. Einladungen) pro Band erlaubt!');
      return;
    }
    const newInvite: Invitation = {
      id: 'inv-' + Date.now(),
      email,
      role,
      sentAt: new Date().toISOString()
    };
    setBands(bands.map(b => b.id === activeBandId ? { ...b, invitations: [...b.invitations, newInvite] } : b));
  };

  const handleRemoveInvitation = (id: string) => {
    setBands(bands.map(b => b.id === activeBandId ? { ...b, invitations: b.invitations.filter(i => i.id !== id) } : b));
  };

  if (!isLoggedIn) {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (!activeBandId) {
      return (
        <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-6">
          <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-[#ff6b35]">
            <Layers size={40} />
          </div>
          <h2 className="text-2xl font-bold">Deine Bands</h2>
          <p className="text-[#a0a0a0] max-w-sm">Du bist aktuell in keiner Band aktiv. Erstelle eine neue Band oder warte auf eine Einladung.</p>
          <button onClick={handleCreateBand} className="bg-[#ff6b35] text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-[#ff6b35]/20 hover:scale-105 transition-all">
            Band gründen
          </button>
        </div>
      );
    }

    const currentUser = user!;

    switch (activeTab) {
      case 'dashboard': 
        return <DashboardView 
          events={activeBandEvents} 
          members={activeBand?.members || []} 
          tasks={activeBandTasks} 
          currentUser={currentUser}
          activeBandName={activeBand?.name || ''}
          setActiveTab={setActiveTab} 
          onUpdateAttendance={(eId, mId, stat) => setEvents(prev => prev.map(ev => ev.id === eId ? { ...ev, attendance: { ...ev.attendance, [mId]: stat } } : ev))}
          onUpdateEventStatus={(eId, stat) => setEvents(prev => prev.map(ev => ev.id === eId ? { ...ev, status: stat } : ev))}
          onDeleteEvent={(eId) => setEvents(prev => prev.filter(ev => ev.id !== eId))}
        />;
      case 'calendar': 
        return <CalendarView 
          events={activeBandEvents} 
          members={activeBand?.members || []}
          currentUser={currentUser}
          onAddEvent={(newEvent) => setEvents(prev => [...prev, { ...newEvent, bandId: activeBandId! }])} 
          onUpdateEvent={(upEv) => setEvents(prev => prev.map(ev => ev.id === upEv.id ? upEv : ev))}
          onUpdateEventStatus={(eId, stat) => setEvents(prev => prev.map(ev => ev.id === eId ? { ...ev, status: stat } : ev))}
          onDeleteEvent={(eId) => setEvents(prev => prev.filter(ev => ev.id !== eId))}
        />;
      case 'chat': return <ChatView members={activeBand?.members || []} currentUser={currentUser} />;
      case 'tasks': return <TasksView tasks={activeBandTasks} members={activeBand?.members || []} onToggleTask={(id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))} />;
      case 'repertoire': return <RepertoireView songs={activeBandSongs} onAddSong={(s) => setSongs([...songs, { ...s, bandId: activeBandId! }])} />;
      case 'finances': return <FinanceView events={activeBandEvents} />;
      case 'contacts': return <ContactsView members={activeBand?.members || []} invitations={activeBand?.invitations || []} onInviteMember={handleInviteMember} onRemoveInvitation={handleRemoveInvitation} />;
      default: return <DashboardView events={activeBandEvents} members={activeBand?.members || []} tasks={activeBandTasks} currentUser={currentUser} activeBandName={activeBand?.name || ''} setActiveTab={setActiveTab} onUpdateAttendance={() => {}} onUpdateEventStatus={() => {}} onDeleteEvent={() => {}} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-[#e0e0e0] overflow-hidden">
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-[#1a1a1a] border-r border-white/5 transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-6 border-b border-white/5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#ff6b35] rounded-lg flex items-center justify-center font-bold text-white">B</div>
              <h1 className="text-xl font-bold tracking-tight">BandSync <span className="text-[#ff6b35]">Pro</span></h1>
            </div>
            <button className="md:hidden text-[#a0a0a0]" onClick={() => setIsSidebarOpen(false)}><X size={20} /></button>
          </div>

          <div className="relative">
            <button 
              onClick={() => setShowBandSwitcher(!showBandSwitcher)}
              className="w-full flex items-center justify-between px-3 py-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5"
            >
              <div className="flex items-center gap-2 overflow-hidden">
                <div className="w-6 h-6 bg-[#ff6b35]/20 rounded-md flex items-center justify-center text-[#ff6b35] shrink-0">
                  <Layers size={14} />
                </div>
                <span className="text-xs font-bold truncate">{activeBand?.name || 'Band wählen'}</span>
              </div>
              <ChevronDown size={14} className={`text-[#a0a0a0] transition-transform ${showBandSwitcher ? 'rotate-180' : ''}`} />
            </button>

            {showBandSwitcher && (
              <div className="absolute top-full left-0 w-full mt-2 bg-[#222] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
                <div className="p-2 space-y-1 max-h-48 overflow-y-auto">
                  {bands.map(b => (
                    <button 
                      key={b.id} 
                      onClick={() => { setActiveBandId(b.id); setShowBandSwitcher(false); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${activeBandId === b.id ? 'bg-[#ff6b35] text-white' : 'hover:bg-white/5 text-[#a0a0a0]'}`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
                <button onClick={handleCreateBand} className="w-full p-3 border-t border-white/5 flex items-center gap-2 text-xs font-bold text-[#ff6b35] hover:bg-white/5 transition-colors">
                  <Plus size={14} /> Neue Band
                </button>
              </div>
            )}
          </div>
        </div>

        <nav className="mt-4 px-4 space-y-1 overflow-y-auto max-h-[calc(100vh-250px)]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/20' : 'text-[#a0a0a0] hover:text-white hover:bg-white/5'}`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-white/5 bg-[#1a1a1a]">
          <div className="flex items-center gap-3 p-2">
            <img src={user?.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-white/10" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user?.name}</p>
              <button onClick={() => setIsLoggedIn(false)} className="text-[10px] text-[#ff6b35] font-bold uppercase hover:underline flex items-center gap-1"><LogOut size={10} /> Abmelden</button>
            </div>
            <Settings size={18} className="text-[#a0a0a0] hover:text-white cursor-pointer" />
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-30">
          <button className="md:hidden p-2 -ml-2 text-[#a0a0a0]" onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold capitalize">{activeTab}</h2>
            {activeBand && <span className="hidden sm:inline text-xs bg-white/5 px-2 py-1 rounded text-[#a0a0a0]">Projekt: {activeBand.name}</span>}
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[#a0a0a0] hover:text-white transition-colors">
              <Bell size={20} />
            </button>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto pb-20">
            {renderContent()}
          </div>
        </section>

        {/* GDPR Footer */}
        <footer className="h-10 border-t border-white/5 bg-[#0a0a0a] flex items-center justify-between px-6 text-[10px] text-[#555] font-bold uppercase tracking-widest shrink-0">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-green-900" /> DSGVO Konform</span>
            <span>Serverstandort: Deutschland (Frankfurt)</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
            <a href="#" className="hover:text-white transition-colors">Impressum</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
