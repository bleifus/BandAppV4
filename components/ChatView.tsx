
import React, { useState, useRef, useEffect } from 'react';
// Added MessageSquare to the lucide-react imports
import { Send, Image, Mic, Paperclip, Search, MoreVertical, Smile, MessageSquare } from 'lucide-react';
import { Member } from '../types';

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

interface ChatViewProps {
  members: Member[];
  currentUser: Member;
}

const ChatView: React.FC<ChatViewProps> = ({ members, currentUser }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      text: inputValue,
      timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([...messages, newMessage]);
    setInputValue('');
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col bg-[#1a1a1a] rounded-3xl border border-white/5 overflow-hidden animate-in fade-in duration-500">
      <div className="px-6 py-4 border-b border-white/5 bg-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {members.slice(0, 3).map(m => (
              <img key={m.id} src={m.avatar} className="w-8 h-8 rounded-full border-2 border-[#1a1a1a]" alt={m.name} />
            ))}
            {members.length > 3 && (
              <div className="w-8 h-8 rounded-full bg-[#333] border-2 border-[#1a1a1a] flex items-center justify-center text-[10px] font-bold">+{members.length - 3}</div>
            )}
          </div>
          <div>
            <h3 className="font-bold">Band-Zentrale</h3>
            <p className="text-xs text-[#a0a0a0] font-medium">{members.length} Mitglieder</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-white/10 rounded-full text-[#a0a0a0]"><Search size={20} /></button>
          <button className="p-2 hover:bg-white/10 rounded-full text-[#a0a0a0]"><MoreVertical size={20} /></button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-[#a0a0a0] space-y-2 opacity-50">
            <MessageSquare size={48} />
            <p className="italic">Noch keine Nachrichten. Schreib etwas!</p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const sender = members.find(m => m.id === msg.senderId) || currentUser;
            const isMe = msg.senderId === currentUser.id;
            const prevMsgSameSender = index > 0 && messages[index - 1].senderId === msg.senderId;

            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group animate-in slide-in-from-bottom-2 duration-300`}>
                <div className={`flex gap-3 max-w-[80%] ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
                  {!isMe && !prevMsgSameSender && <img src={sender.avatar} className="w-8 h-8 rounded-full shrink-0 self-end" alt="avatar" />}
                  <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    {!isMe && !prevMsgSameSender && <span className="text-xs font-bold text-[#ff6b35] mb-1 px-2">{sender.name}</span>}
                    <div className={`px-4 py-3 rounded-2xl text-sm shadow-sm relative ${isMe ? 'bg-[#ff6b35] text-white rounded-tr-none' : 'bg-white/10 text-[#e0e0e0] rounded-tl-none'}`}>
                      {msg.text}
                      <span className={`text-[9px] mt-1 block opacity-60 font-medium ${isMe ? 'text-right' : 'text-left'}`}>{msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="p-4 border-t border-white/5 bg-white/5">
        <div className="flex items-end gap-2 bg-[#2a2a2a] p-2 rounded-2xl border border-white/5">
          <div className="flex items-center mb-1">
            <button className="p-2 hover:text-[#ff6b35] transition-colors"><Paperclip size={20} /></button>
            <button className="p-2 hover:text-[#ff6b35] transition-colors"><Image size={20} /></button>
          </div>
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }}
            placeholder="Nachricht schreiben..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2 px-1 max-h-32 resize-none outline-none text-white"
            rows={1}
          />
          <div className="flex items-center mb-1">
            <button className="p-2 hover:text-[#ff6b35] transition-colors"><Smile size={20} /></button>
            <button onClick={handleSendMessage} className={`p-2 rounded-xl transition-all ${inputValue.trim() ? 'bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/20' : 'text-[#a0a0a0]'}`}>
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
