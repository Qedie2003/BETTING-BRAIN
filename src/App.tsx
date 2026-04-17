import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navigation } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { Leaderboard } from './pages/Leaderboard';
import { PostTip } from './pages/PostTip';
import { User, LogIn, Loader2 } from 'lucide-react';
import { loginWithGoogle } from './lib/firebase';

function AppContent() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const { user, profile, loading } = useAuth();

  const renderTab = () => {
    switch (currentTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'add-tip':
        return <PostTip onSuccess={() => setCurrentTab('dashboard')} />;
      case 'profile':
        return (
          <div className="max-w-2xl mx-auto py-20 px-4 text-center">
            <div className="w-24 h-24 rounded-full bg-surface-light border border-accent/20 mx-auto mb-6 flex items-center justify-center overflow-hidden">
               {profile?.photoURL ? <img src={profile.photoURL} alt="p" className="w-full h-full object-cover" /> : <User size={40} className="text-accent" />}
            </div>
            <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">{profile?.displayName}</h2>
            <p className="text-accent mb-10 uppercase tracking-[0.3em] text-[10px] font-black">{profile?.role}</p>
            
            <div className="grid grid-cols-3 gap-4 mb-10">
              <div className="bg-surface p-6 rounded-xl border border-border">
                <span className="block text-[10px] text-text-dim uppercase font-black tracking-widest mb-2">Win Rate</span>
                <span className="text-2xl font-mono font-black text-accent">{(profile?.winRatio || 0).toFixed(1)}%</span>
              </div>
              <div className="bg-surface p-6 rounded-xl border border-border">
                <span className="block text-[10px] text-text-dim uppercase font-black tracking-widest mb-2">Network</span>
                <span className="text-2xl font-mono font-black text-white">{profile?.followersCount || 0}</span>
              </div>
              <div className="bg-surface p-6 rounded-xl border border-border">
                <span className="block text-[10px] text-text-dim uppercase font-black tracking-widest mb-2">Analytics</span>
                <span className="text-2xl font-mono font-black text-white">{profile?.totalTips || 0}</span>
              </div>
            </div>

            {profile?.role === 'user' && (
              <button 
                onClick={async () => {
                   const { db } = await import('./lib/firebase');
                   const { doc, updateDoc } = await import('firebase/firestore');
                   await updateDoc(doc(db, 'users', user!.uid), { role: 'tipster' });
                }}
                className="w-full py-5 bg-accent text-bg rounded-xl font-black uppercase tracking-[0.2em] hover:bg-accent-muted transition-all shadow-xl shadow-accent/10"
              >
                Apply for Tipster Status
              </button>
            )}
          </div>
        );
      case 'community':
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-center px-4">
             <h2 className="text-5xl font-black text-surface-light mb-2 uppercase tracking-tighter italic">Coming Soon</h2>
             <p className="text-text-dim max-w-sm font-medium">The community hub is under maintenance. Get ready to discuss strategies soon!</p>
          </div>
        );
      case 'messages':
        return (
           <div className="flex flex-col items-center justify-center h-[70vh] text-center px-4">
             <h2 className="text-5xl font-black text-surface-light mb-2 uppercase tracking-tighter italic">Direct Access</h2>
             <p className="text-text-dim max-w-sm font-medium">Messaging system will be live soon for direct tipster communication.</p>
          </div>
        );
      case 'notifications':
        return (
           <div className="max-w-xl mx-auto py-12 px-4">
             <h2 className="text-2xl font-black text-white mb-10 uppercase tracking-tighter">ALERTS</h2>
             <div className="bg-surface border border-border rounded-2xl p-16 text-center shadow-2xl">
                <p className="text-text-dim italic font-medium">No new notifications</p>
             </div>
           </div>
        );
      default:
        return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <Loader2 className="animate-spin text-accent" size={48} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6 text-center">
        <div className="mb-12">
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2 uppercase">BETTING <span className="text-accent italic">BRAIN</span></h1>
          <p className="text-text-dim font-bold uppercase tracking-widest text-[10px] max-w-xs mx-auto">Access verified tips, track performance, and join the elite tipster community.</p>
        </div>
        <button 
          onClick={loginWithGoogle}
          className="flex items-center gap-3 bg-accent text-bg px-12 py-5 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-accent-muted transition-all shadow-2xl shadow-accent/10"
        >
          <LogIn size={20} strokeWidth={3} />
          Sign In
        </button>
        <p className="mt-12 text-surface-light text-[10px] uppercase font-black tracking-[0.3em]">Institutional Grade Intelligence</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg text-neutral-200 md:flex">
      <Navigation currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <main className="flex-1 pb-24 md:pb-0 md:h-screen md:overflow-y-auto scrollbar-hide border-l border-border md:m-0">
        {renderTab()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
