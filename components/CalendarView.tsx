
import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  MapPin, 
  Clock, 
  Tag, 
  Info,
  Car,
  Utensils,
  Home,
  Navigation,
  Trash2,
  Edit2,
  Save,
  X,
  ChevronDown
} from 'lucide-react';
import { BandEvent, EventType, EventStatus, Member } from '../types';
import { EVENT_STATUS_LABELS, EVENT_TYPE_ICONS } from '../constants';

interface CalendarViewProps {
  events: BandEvent[];
  members: Member[];
  currentUser: Member;
  onAddEvent: (event: BandEvent) => void;
  onUpdateEvent: (event: BandEvent) => void;
  onUpdateEventStatus: (eventId: string, status: EventStatus) => void;
  onDeleteEvent: (eventId: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ 
  events, 
  members, 
  currentUser,
  onAddEvent, 
  onUpdateEvent, 
  onUpdateEventStatus,
  onDeleteEvent 
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<BandEvent | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  
  // Form State
  const [formState, setFormState] = useState<Partial<BandEvent>>({});

  const openAddModal = () => {
    const newEvent: Partial<BandEvent> = {
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      date: new Date().toISOString().split('T')[0],
      time: '19:00',
      duration: '3h',
      type: 'Rehearsal',
      status: 'Requested',
      location: '',
      attendance: members.reduce((acc, m) => ({ ...acc, [m.id]: 'Pending' }), {}),
    };
    setFormState(newEvent);
    setIsEditMode(true);
    setSelectedEvent(null);
    setShowModal(true);
  };

  const openEditModal = (event: BandEvent) => {
    setSelectedEvent(event);
    setFormState(event);
    setIsEditMode(false);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formState.title || !formState.date) {
      alert('Bitte Titel und Datum angeben.');
      return;
    }
    
    if (selectedEvent) {
      onUpdateEvent(formState as BandEvent);
    } else {
      onAddEvent(formState as BandEvent);
    }
    setShowModal(false);
    setIsEditMode(false);
  };

  const handleDelete = (id: string) => {
    onDeleteEvent(id);
    setShowModal(false);
  };

  const EventModal = () => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 overflow-y-auto">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
      <div className="relative bg-[#1a1a1a] w-full max-w-2xl rounded-3xl border border-white/10 overflow-hidden animate-in zoom-in-95 duration-200 my-8">
        {/* Header Section */}
        <div className="h-24 bg-[#ff6b35] relative">
          <div className="absolute -bottom-6 left-6 w-16 h-16 bg-[#1a1a1a] rounded-2xl flex items-center justify-center text-3xl border border-white/10 shadow-xl">
            {isEditMode ? '✍️' : EVENT_TYPE_ICONS[selectedEvent?.type || 'Rehearsal']}
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            {!isEditMode && selectedEvent && currentUser.role === 'Admin' && (
              <button 
                onClick={() => setIsEditMode(true)}
                className="p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
                title="Bearbeiten"
              >
                <Edit2 size={18} />
              </button>
            )}
            {selectedEvent && currentUser.role === 'Admin' && (
              <button 
                onClick={() => handleDelete(selectedEvent.id)}
                className="p-2 bg-black/20 hover:bg-red-500 rounded-full text-white transition-colors"
                title="Löschen"
              >
                <Trash2 size={18} />
              </button>
            )}
            <button 
              onClick={() => setShowModal(false)}
              className="p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        
        <div className="p-6 pt-10 max-h-[70vh] overflow-y-auto">
          {isEditMode ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Titel</label>
                  <input 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                    value={formState.title}
                    onChange={e => setFormState({...formState, title: e.target.value})}
                    placeholder="z.B. Gig @ Molotow"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Datum</label>
                  <input 
                    type="date"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                    value={formState.date}
                    onChange={e => setFormState({...formState, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Zeit & Dauer</label>
                  <div className="flex gap-2">
                    <input 
                      type="time"
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                      value={formState.time}
                      onChange={e => setFormState({...formState, time: e.target.value})}
                    />
                    <input 
                      placeholder="3h"
                      className="w-20 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                      value={formState.duration}
                      onChange={e => setFormState({...formState, duration: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Typ</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none appearance-none"
                    value={formState.type}
                    onChange={e => setFormState({...formState, type: e.target.value as EventType})}
                  >
                    <option value="Rehearsal">Probe</option>
                    <option value="Gig">Auftritt</option>
                    <option value="Recording">Recording</option>
                    <option value="Meeting">Meeting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Status</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none appearance-none"
                    value={formState.status}
                    onChange={e => setFormState({...formState, status: e.target.value as EventStatus})}
                  >
                    {Object.entries(EVENT_STATUS_LABELS).map(([val, label]) => (
                      <option key={val} value={val}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/5">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Ort / Venue</label>
                  <input 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                    value={formState.location}
                    onChange={e => setFormState({...formState, location: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Parken</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                      value={formState.parking}
                      onChange={e => setFormState({...formState, parking: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Essen/Catering</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                      value={formState.catering}
                      onChange={e => setFormState({...formState, catering: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Anfahrt ab HH-Mitte</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                      value={formState.travelTimeFromHamburgCenter}
                      onChange={e => setFormState({...formState, travelTimeFromHamburgCenter: e.target.value})}
                    />
                  </div>
                  <div className="flex items-end h-full py-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={formState.accommodation}
                        onChange={e => setFormState({...formState, accommodation: e.target.checked})}
                        className="w-5 h-5 accent-[#ff6b35] bg-white/5 rounded"
                      />
                      <span className="text-sm">Übernachtung benötigt?</span>
                    </label>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Gage (€)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                      value={formState.fee || ''}
                      onChange={e => setFormState({...formState, fee: parseInt(e.target.value) || 0})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Kosten (€)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none"
                      value={formState.costs || ''}
                      onChange={e => setFormState({...formState, costs: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#a0a0a0] mb-1">Mitzubringendes Equipment / Vermerk</label>
                  <textarea 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white focus:border-[#ff6b35] outline-none min-h-[100px]"
                    value={formState.notes}
                    onChange={e => setFormState({...formState, notes: e.target.value})}
                    placeholder="Notizen oder spezielles Equipment..."
                  />
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <button 
                  onClick={handleSave}
                  className="flex-1 py-3 bg-[#ff6b35] hover:bg-[#ff8c42] text-white rounded-xl font-bold transition-all shadow-lg shadow-[#ff6b35]/20 flex items-center justify-center gap-2"
                >
                  <Save size={18} /> Speichern
                </button>
                <button 
                  onClick={() => setIsEditMode(false)}
                  className="px-6 py-3 bg-white/5 hover:bg-white/10 text-[#a0a0a0] rounded-xl font-bold transition-all"
                >
                  Abbrechen
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* View Mode */}
              <div className="flex items-center gap-2 mb-1">
                {currentUser.role === 'Admin' ? (
                  <div className="relative inline-block">
                    <select
                      value={selectedEvent?.status}
                      onChange={(e) => {
                        const newStatus = e.target.value as EventStatus;
                        onUpdateEventStatus(selectedEvent!.id, newStatus);
                        setSelectedEvent({...selectedEvent!, status: newStatus});
                      }}
                      className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded outline-none appearance-none cursor-pointer pr-5 ${
                        selectedEvent?.status === 'Confirmed' ? 'bg-green-500/20 text-green-500' : 
                        selectedEvent?.status === 'CancelledByBand' || selectedEvent?.status === 'CancelledByUser' ? 'bg-red-500/20 text-red-500' :
                        'bg-[#ff6b35]/20 text-[#ff6b35]'
                      }`}
                    >
                      {Object.entries(EVENT_STATUS_LABELS).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                    <ChevronDown size={10} className="absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none opacity-60" />
                  </div>
                ) : (
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                    selectedEvent?.status === 'Confirmed' ? 'bg-green-500/20 text-green-500' : 'bg-[#ff6b35]/20 text-[#ff6b35]'
                  }`}>
                    {EVENT_STATUS_LABELS[selectedEvent?.status || 'Requested']}
                  </span>
                )}
                <span className="text-xs text-[#a0a0a0] font-medium">• {selectedEvent?.type}</span>
              </div>
              <h2 className="text-2xl font-bold mb-4">{selectedEvent?.title}</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#ff6b35]"><CalendarIcon size={16} /></div>
                  <div>
                    <p className="text-[#a0a0a0] text-[10px] font-bold uppercase">Datum</p>
                    <p className="font-medium">{selectedEvent ? new Date(selectedEvent.date).toLocaleDateString('de-DE') : ''}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#ff6b35]"><Clock size={16} /></div>
                  <div>
                    <p className="text-[#a0a0a0] text-[10px] font-bold uppercase">Zeit</p>
                    <p className="font-medium">{selectedEvent?.time} ({selectedEvent?.duration})</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#ff6b35]"><MapPin size={16} /></div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-[#a0a0a0] text-[10px] font-bold uppercase">Ort</p>
                    <p className="font-medium truncate">{selectedEvent?.location || 'Keine Angabe'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#ff6b35]"><Tag size={16} /></div>
                  <div>
                    <p className="text-[#a0a0a0] text-[10px] font-bold uppercase">Finanzen</p>
                    <p className="font-medium">€{selectedEvent?.fee || 0} Gage / €{selectedEvent?.costs || 0} Kosten</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/5 text-sm">
                <p className="flex items-center gap-2"><Car size={16} className="text-[#ff6b35]" /> Parken: {selectedEvent?.parking || '-'}</p>
                <p className="flex items-center gap-2"><Utensils size={16} className="text-[#ff6b35]" /> Catering: {selectedEvent?.catering || '-'}</p>
                <p className="flex items-center gap-2"><Home size={16} className="text-[#ff6b35]" /> Übernachtung: {selectedEvent?.accommodation ? 'Ja' : 'Nein'}</p>
                <p className="flex items-center gap-2"><Navigation size={16} className="text-[#ff6b35]" /> Anfahrt (HH-Mitte): {selectedEvent?.travelTimeFromHamburgCenter || '-'}</p>
              </div>

              {selectedEvent?.notes && (
                <div className="mt-6 p-4 bg-white/2 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-bold uppercase text-[#a0a0a0] mb-2 flex items-center gap-1"><Info size={12} /> Besonderheiten</p>
                  <p className="text-sm whitespace-pre-wrap">{selectedEvent.notes}</p>
                </div>
              )}

              <div className="mt-8 flex gap-3">
                <button 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 bg-[#ff6b35] hover:bg-[#ff8c42] text-white rounded-xl font-bold transition-all shadow-lg shadow-[#ff6b35]/20"
                >
                  Schließen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold">Juni 2024</h2>
          <div className="flex gap-1">
            <button className="p-2 hover:bg-white/5 rounded-lg text-[#a0a0a0]"><ChevronLeft size={20} /></button>
            <button className="p-2 hover:bg-white/5 rounded-lg text-[#a0a0a0]"><ChevronRight size={20} /></button>
          </div>
        </div>
        {currentUser.role === 'Admin' && (
          <button 
            onClick={openAddModal}
            className="p-2 sm:px-4 bg-[#ff6b35] hover:bg-[#ff8c42] text-white rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-[#ff6b35]/20"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Neuer Termin</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-7 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map(day => (
          <div key={day} className="bg-[#1a1a1a] py-3 text-center text-xs font-bold text-[#a0a0a0] uppercase tracking-widest">{day}</div>
        ))}
        {Array.from({ length: 30 }).map((_, i) => {
          const day = i + 1;
          const dayStr = `2024-06-${day.toString().padStart(2, '0')}`;
          const dayEvents = events.filter(e => e.date === dayStr);
          
          return (
            <div key={i} className="bg-[#1a1a1a] min-h-[100px] p-2 hover:bg-[#202020] transition-colors relative group border-t border-l border-white/5 first:border-l-0">
              <span className="text-xs font-medium text-[#a0a0a0] group-hover:text-white transition-colors">{day}</span>
              <div className="mt-2 space-y-1">
                {dayEvents.map(event => (
                  <button 
                    key={event.id} 
                    onClick={() => openEditModal(event)}
                    className={`w-full text-left p-1.5 rounded-lg border transition-all overflow-hidden ${
                      event.status === 'Confirmed' ? 'bg-green-500/10 border-green-500/20 hover:bg-green-500/20' : 
                      event.status === 'CancelledByUser' || event.status === 'CancelledByBand' ? 'bg-red-500/10 border-red-500/20 opacity-50' :
                      'bg-[#ff6b35]/10 border-[#ff6b35]/20 hover:bg-[#ff6b35]/20'
                    }`}
                  >
                    <div className={`text-[10px] font-bold truncate ${
                      event.status === 'Confirmed' ? 'text-green-500' : 
                      event.status === 'CancelledByUser' || event.status === 'CancelledByBand' ? 'text-red-500' : 
                      'text-[#ff6b35]'
                    }`}>
                      {event.title}
                    </div>
                    <div className="text-[8px] text-[#a0a0a0] uppercase font-bold">{event.time}</div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Info size={18} className="text-[#ff6b35]" /> Listenansicht
        </h3>
        <div className="space-y-3">
          {events.length === 0 ? (
            <div className="text-center py-8 text-[#a0a0a0] italic">Keine Termine vorhanden</div>
          ) : (
            [...events].sort((a,b) => a.date.localeCompare(b.date)).map(event => (
              <div 
                key={event.id} 
                className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-xl group border border-transparent hover:border-white/10 transition-all cursor-pointer"
                onClick={() => openEditModal(event)}
              >
                <div className="w-12 h-12 bg-[#ff6b35]/10 text-[#ff6b35] rounded-xl flex items-center justify-center text-xl shrink-0">
                  {EVENT_TYPE_ICONS[event.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold truncate">{event.title}</h4>
                  <p className="text-xs text-[#a0a0a0]">{new Date(event.date).toLocaleDateString('de-DE')} um {event.time}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    event.status === 'Confirmed' ? 'bg-green-500/20 text-green-500' : 'bg-white/10 text-[#a0a0a0]'
                  }`}>
                    {EVENT_STATUS_LABELS[event.status]}
                  </span>
                  {currentUser.role === 'Admin' && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleDelete(event.id); }}
                      className="p-2 text-[#a0a0a0] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showModal && <EventModal />}
    </div>
  );
};

export default CalendarView;
