import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { UserProfile } from '../types';
import { Loader2, TrendingUp, Trophy, Award, Star } from 'lucide-react';
import { motion } from 'motion/react';

export const Leaderboard: React.FC = () => {
  const [tipsters, setTipsters] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usersRef = collection(db, 'users');
    const q = query(
      usersRef, 
      where('role', '==', 'tipster'),
      orderBy('winRatio', 'desc'), 
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => doc.data() as UserProfile);
      setTipsters(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-1">Weekly Standings</h2>
        <p className="text-accent text-[11px] font-black uppercase tracking-[0.2em]">Ranked by Verified Performance</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-accent" size={32} />
        </div>
      ) : (
        <div className="grid gap-3">
          {tipsters.map((tipster, index) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              key={tipster.uid}
              className="bg-surface border border-border rounded-xl p-4 flex items-center gap-5 hover:border-accent/30 transition-all group"
            >
              <div className="w-8 flex flex-col items-center justify-center font-black text-text-dim text-lg group-hover:text-accent transition-colors">
                {index + 1}
              </div>

              <div className="w-12 h-12 rounded-full bg-surface-light overflow-hidden border border-border ring-2 ring-bg group-hover:ring-accent/20 transition-all">
                {tipster.photoURL ? (
                  <img src={tipster.photoURL} alt={tipster.displayName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-accent font-black uppercase text-sm">
                    {tipster.displayName.charAt(0)}
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-white text-base">
                  {tipster.displayName}
                  {tipster.winRatio > 80 && <span className="ml-2 text-[9px] bg-accent text-bg px-1 rounded-sm font-black whitespace-nowrap">PRO</span>}
                </h3>
                <div className="flex gap-4 mt-1">
                  <span className="text-[10px] text-text-dim font-bold uppercase tracking-widest leading-none">
                    Win Rate <span className="text-accent font-black ml-1 font-mono">{(tipster.winRatio || 0).toFixed(1)}%</span>
                  </span>
                  <span className="text-[10px] text-text-dim font-bold uppercase tracking-widest leading-none border-l border-border pl-4">
                    Profit <span className="text-white font-black ml-1 font-mono">+{tipster.profitability || 0}U</span>
                  </span>
                </div>
              </div>

              <button className="px-5 py-2 bg-accent text-bg rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-accent-muted transition-all">
                FOLLOW
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
