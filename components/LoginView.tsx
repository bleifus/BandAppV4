
import React, { useState } from 'react';
import { Mail, Lock, LogIn, Chrome as Google, Apple, ShieldCheck, UserPlus, ArrowRight } from 'lucide-react';

interface LoginViewProps {
  onLogin: (user: { name: string; email: string }) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      if (email && password) {
        onLogin({ name: email.split('@')[0], email });
      }
    } else {
      if (email && password && name) {
        onLogin({ name, email });
      }
    }
  };

  const handleSocialAction = (provider: string) => {
    // Simulate social auth
    onLogin({ name: `User via ${provider}`, email: `${provider.toLowerCase()}@example.com` });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0a0a0a]">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ff6b35] rounded-2xl shadow-lg shadow-[#ff6b35]/20 mb-4 transition-transform hover:scale-110 duration-300">
            <span className="text-3xl font-black text-white">B</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight text-white">BandSync Pro</h1>
          <p className="text-[#a0a0a0] font-medium">Management & Scheduling für Profis</p>
        </div>

        <div className="bg-[#1a1a1a] p-8 rounded-3xl border border-white/5 shadow-2xl space-y-6 relative overflow-hidden">
          {/* Subtle glow effect */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#ff6b35]/5 blur-[60px] rounded-full"></div>
          
          <div className="flex bg-white/5 p-1 rounded-xl mb-2">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${isLogin ? 'bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/20' : 'text-[#a0a0a0] hover:text-white'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${!isLogin ? 'bg-[#ff6b35] text-white shadow-lg shadow-[#ff6b35]/20' : 'text-[#a0a0a0] hover:text-white'}`}
            >
              Registrieren
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
            {!isLogin && (
              <div className="space-y-1 animate-in slide-in-from-left-4 duration-300">
                <label className="text-[10px] font-bold uppercase text-[#a0a0a0] ml-1">Vollständiger Name</label>
                <div className="relative">
                  <UserPlus className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0]" size={18} />
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Max Mustermann"
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-[#ff6b35] transition-all placeholder:text-[#444]"
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-[#a0a0a0] ml-1">E-Mail Adresse</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0]" size={18} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@band.de"
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-[#ff6b35] transition-all placeholder:text-[#444]"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase text-[#a0a0a0] ml-1">Passwort</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0]" size={18} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-[#ff6b35] transition-all placeholder:text-[#444]"
                />
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-[#ff6b35] hover:bg-[#ff8c42] text-white rounded-xl font-bold shadow-lg shadow-[#ff6b35]/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2">
              {isLogin ? <LogIn size={20} /> : <ArrowRight size={20} />}
              {isLogin ? 'Anmelden' : 'Konto erstellen'}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest"><span className="bg-[#1a1a1a] px-4 text-[#444]">Social Login</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => handleSocialAction('Google')}
              className="flex items-center justify-center gap-2 py-3 bg-white/2 hover:bg-white/5 border border-white/5 rounded-xl font-bold transition-all text-xs"
            >
              <Google size={16} /> Google
            </button>
            <button 
              onClick={() => handleSocialAction('Apple')}
              className="flex items-center justify-center gap-2 py-3 bg-white/2 hover:bg-white/5 border border-white/5 rounded-xl font-bold transition-all text-xs"
            >
              <Apple size={16} /> Apple
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-2 text-[10px] text-[#a0a0a0] font-bold uppercase tracking-widest bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <ShieldCheck size={14} className="text-green-500" /> DSGVO-Konform • Hosting in DE
          </div>
          <p className="text-[10px] text-[#555] max-w-xs leading-relaxed">
            Mit der Registrierung bestätigst du unsere <a href="#" className="underline hover:text-[#ff6b35]">AGB</a> und die <a href="#" className="underline hover:text-[#ff6b35]">Datenschutzerklärung</a>. Deine Daten werden verschlüsselt in Frankfurt am Main gespeichert.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;
