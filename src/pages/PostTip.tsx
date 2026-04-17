import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp, updateDoc, doc, increment } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Loader2, PlusCircle, AlertCircle } from 'lucide-react';

export const PostTip: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const { profile, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    code: '',
    company: 'betPawa',
    odds: '',
    description: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || profile.role !== 'tipster') return;
    
    setLoading(true);
    setError('');

    try {
      const tipData = {
        tipsterId: user!.uid,
        tipsterName: profile.displayName,
        tipsterPhotoURL: profile.photoURL,
        code: formData.code,
        company: formData.company,
        odds: parseFloat(formData.odds),
        description: formData.description,
        status: 'pending',
        createdAt: serverTimestamp(),
        commentsCount: 0,
      };

      await addDoc(collection(db, 'tips'), tipData);
      
      // Notify (optional aggregation in real app)
      await updateDoc(doc(db, 'users', user!.uid), {
        totalTips: increment(1)
      });

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4">
      <div className="bg-surface border border-border rounded-2xl p-8 shadow-2xl">
        <div className="flex items-center gap-4 mb-10">
          <div className="p-3 bg-accent/10 border border-accent/20 rounded-xl text-accent">
            <PlusCircle size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">Create Strategy</h2>
            <p className="text-text-dim text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Share your market insight</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 bg-danger/10 border border-danger/20 rounded-lg p-4 flex items-center gap-3 text-danger text-xs font-bold uppercase tracking-wider">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] text-text-dim font-black uppercase tracking-widest ml-1">Company</label>
              <select 
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
                className="w-full bg-bg border border-border rounded-lg py-3 px-4 text-xs font-bold text-white focus:outline-hidden focus:border-accent transition-all appearance-none uppercase tracking-widest"
              >
                <option value="betPawa">betPawa</option>
                <option value="SportyBet">SportyBet</option>
                <option value="1xBet">1xBet</option>
                <option value="Betway">Betway</option>
                <option value="Odibets">Odibets</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-text-dim font-black uppercase tracking-widest ml-1">Booking Code</label>
              <input 
                type="text" 
                required
                placeholder="E.G. 82F9"
                value={formData.code}
                onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                className="w-full bg-bg border border-border rounded-lg py-3 px-4 text-xs font-black text-accent focus:outline-hidden focus:border-accent transition-all placeholder:text-border font-mono tracking-widest"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-text-dim font-black uppercase tracking-widest ml-1">Estimated Odds</label>
            <input 
              type="number" 
              step="0.01"
              required
              placeholder="e.g. 3.45"
              value={formData.odds}
              onChange={(e) => setFormData({...formData, odds: e.target.value})}
              className="w-full bg-bg border border-border rounded-lg py-3 px-4 text-xs font-black text-white focus:outline-hidden focus:border-accent transition-all placeholder:text-border font-mono uppercase tracking-widest"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] text-text-dim font-black uppercase tracking-widest ml-1">Strategy Analysis</label>
            <textarea 
              rows={4}
              required
              placeholder="Provide your reasoning for this pick..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full bg-bg border border-border rounded-lg py-3 px-4 text-xs font-medium text-text-dim focus:outline-hidden focus:border-accent transition-all placeholder:text-border resize-none leading-relaxed"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-accent text-bg py-4 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-accent-muted transition-all shadow-xl shadow-accent/10 disabled:opacity-50 flex justify-center items-center"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : 'Publish Strategy'}
          </button>
        </form>
      </div>
    </div>
  );
};
