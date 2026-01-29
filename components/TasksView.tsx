
import React from 'react';
import { CheckCircle2, Circle, Clock, Plus, Filter, Trash2 } from 'lucide-react';
import { Task, Member } from '../types';

interface TasksViewProps {
  tasks: Task[];
  members: Member[];
  onToggleTask: (id: string) => void;
}

const TasksView: React.FC<TasksViewProps> = ({ tasks, members, onToggleTask }) => {
  const completedCount = tasks.filter(t => t.completed).length;
  const progress = (completedCount / tasks.length) * 100;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Aufgaben & Projektmanagement</h2>
        <div className="flex gap-2">
          <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-[#a0a0a0]"><Filter size={20} /></button>
          <button className="px-4 py-2 bg-[#ff6b35] hover:bg-[#ff8c42] text-white rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-[#ff6b35]/20">
            <Plus size={20} />
            <span className="hidden sm:inline">Neue Aufgabe</span>
          </button>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#a0a0a0] uppercase tracking-wider text-xs">Gesamtfortschritt</h3>
          <span className="text-[#ff6b35] font-bold">{completedCount}/{tasks.length} Erledigt</span>
        </div>
        <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Task List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.map(task => {
          const assignee = members.find(m => m.id === task.assignedTo);
          return (
            <div 
              key={task.id} 
              onClick={() => onToggleTask(task.id)}
              className={`
                p-5 rounded-2xl border transition-all cursor-pointer group
                ${task.completed 
                  ? 'bg-white/2 border-transparent opacity-60' 
                  : 'bg-[#1a1a1a] border-white/5 hover:border-[#ff6b35]/40 hover:scale-[1.02] shadow-xl shadow-black/20'}
              `}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className={`mt-1 transition-colors ${task.completed ? 'text-green-500' : 'text-[#a0a0a0] group-hover:text-[#ff6b35]'}`}>
                    {task.completed ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </div>
                  <div>
                    <h4 className={`font-bold transition-all ${task.completed ? 'line-through text-[#a0a0a0]' : ''}`}>
                      {task.title}
                    </h4>
                    {task.deadline && (
                      <div className="flex items-center gap-1.5 mt-2 text-xs text-[#a0a0a0] font-medium">
                        <Clock size={12} /> Bis {task.deadline}
                      </div>
                    )}
                  </div>
                </div>
                <div className="shrink-0">
                  <img 
                    src={assignee?.avatar} 
                    className="w-8 h-8 rounded-full border-2 border-[#1a1a1a] shadow-sm" 
                    alt={assignee?.name} 
                    title={`Zugewiesen an: ${assignee?.name}`}
                  />
                </div>
              </div>
              
              {!task.completed && (
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-[#a0a0a0]">High Priority</span>
                  </div>
                  <button className="p-1.5 hover:text-red-500 text-[#a0a0a0] transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TasksView;
