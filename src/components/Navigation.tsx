import React from 'react';
import { Home, TrendingUp, Users, MessageSquare, Bell, User, LogOut, Search, PlusCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { logout, loginWithGoogle } from '../lib/firebase';

interface NavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Navigation: React.FC<NavProps> = ({ currentTab, setCurrentTab }) => {
  const { profile, user } = useAuth();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'leaderboard', label: 'Tipsters', icon: TrendingUp },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'notifications', label: 'Alerts', icon: Bell },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-border px-4 py-2 flex justify-around items-center md:relative md:flex-col md:h-screen md:w-64 md:border-r md:border-t-0 md:justify-start md:py-8 md:gap-4 z-50">
      <div className="hidden md:flex flex-col items-center mb-10 w-full px-6">
        <h1 className="text-xl font-extrabold tracking-tighter text-accent flex items-center gap-2">
          <span className="text-2xl">🧠</span> BETTING BRAIN
        </h1>
        <p className="text-[9px] text-text-dim font-bold tracking-[0.2em] mt-2 uppercase">Pro Tipster Hub</p>
      </div>

      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setCurrentTab(item.id)}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all w-full md:flex-row md:px-5 md:py-3.5 ${
            currentTab === item.id 
              ? 'text-accent bg-surface-light border border-border/50' 
              : 'text-text-dim hover:text-white hover:bg-surface-light/50'
          }`}
        >
          <item.icon size={18} strokeWidth={currentTab === item.id ? 2.5 : 2} />
          <span className="text-[10px] md:text-sm font-semibold ml-2">{item.label}</span>
        </button>
      ))}

      {profile?.role === 'tipster' && (
        <button
          onClick={() => setCurrentTab('add-tip')}
          className="flex flex-col items-center gap-1 p-2 text-bg bg-accent rounded-xl md:flex-row md:px-5 md:py-3.5 md:mt-4 hover:bg-accent-muted transition-all shadow-lg shadow-accent/10"
        >
          <PlusCircle size={18} strokeWidth={3} />
          <span className="text-[10px] md:text-sm font-black uppercase tracking-wider ml-1">Post Tip</span>
        </button>
      )}

      <div className="hidden md:flex flex-col mt-auto w-full gap-2 border-t border-border pt-6 px-4">
        {user ? (
          <>
             <button 
              onClick={() => setCurrentTab('profile')}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-light text-text-dim hover:text-white transition-all group"
            >
              <div className="w-10 h-10 rounded-full bg-surface-light overflow-hidden border border-accent/30 group-hover:border-accent">
                {profile?.photoURL ? <img src={profile.photoURL} alt="p" className="w-full h-full object-cover" /> : <User size={18} className="m-2.5 text-accent" />}
              </div>
              <div className="flex flex-col items-start overflow-hidden">
                <span className="text-sm font-bold truncate text-white uppercase tracking-tight">{profile?.displayName}</span>
                <span className="text-[10px] text-accent font-black uppercase tracking-tighter leading-none">{profile?.role}</span>
              </div>
            </button>
            <button 
              onClick={logout}
              className="flex items-center gap-3 p-3 text-danger hover:bg-danger/10 rounded-xl transition-all mt-2"
            >
              <LogOut size={18} />
              <span className="text-sm font-bold">Sign Out</span>
            </button>
          </>
        ) : (
          <button 
            onClick={loginWithGoogle}
            className="flex items-center justify-center gap-2 p-3 bg-accent text-bg rounded-xl font-black uppercase tracking-widest hover:bg-accent-muted transition-all shadow-xl shadow-accent/5"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};
