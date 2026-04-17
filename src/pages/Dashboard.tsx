import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Tip } from '../types';
import { TipCard } from '../components/TipCard';
import { useAuth } from '../contexts/AuthContext';
import { Loader2, Search, Filter } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [tips, setTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const { profile } = useAuth();
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const tipsRef = collection(db, 'tips');
    let q = query(tipsRef, orderBy('createdAt', 'desc'), limit(50));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tipsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Tip));
      setTips(tipsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleStatusUpdate = async (tipId: string, status: 'won' | 'lost', tipsterId: string) => {
    try {
      // Update Tip Status
      await updateDoc(doc(db, 'tips', tipId), { status });
      
      // Update Tipster Stats
      const userRef = doc(db, 'users', tipsterId);
      if (status === 'won') {
        // Logic to update win ratio would be more complex in real app (cloud function)
        // For demo:
        await updateDoc(userRef, {
          totalTips: increment(1),
          // winRatio update logic...
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTips = tips.filter(tip => {
    if (filter === 'all') return true;
    return tip.status === filter;
  });

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <div className="flex flex-col gap-8 mb-10">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tighter mb-1 uppercase">Recommended Matches</h2>
            <p className="text-accent text-[11px] font-black uppercase tracking-[0.2em]">Live Expert Strategy Feed</p>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search codes..." 
                className="bg-surface border border-border rounded-lg py-2.5 pl-10 pr-4 text-[11px] text-white focus:outline-hidden focus:border-accent transition-all w-48 placeholder:text-text-dim"
              />
              <Search className="absolute left-3.5 top-3 text-text-dim" size={14} />
            </div>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['all', 'pending', 'won', 'lost'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                filter === f ? 'bg-accent text-bg border-accent shadow-lg shadow-accent/20' : 'bg-surface text-text-dim border-border hover:border-accent/40 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="animate-spin text-orange-500" size={32} />
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredTips.length === 0 ? (
            <div className="text-center py-20 bg-neutral-900/50 border border-dashed border-neutral-800 rounded-3xl">
              <p className="text-neutral-600 font-medium">No tips found in this category</p>
            </div>
          ) : (
            filteredTips.map((tip) => (
              <TipCard 
                key={tip.id} 
                tip={tip} 
                isOwner={profile?.uid === tip.tipsterId}
                onStatusUpdate={(status) => handleStatusUpdate(tip.id, status, tip.tipsterId)}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
};
