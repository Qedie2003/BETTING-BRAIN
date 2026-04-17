import React, { useState } from 'react';
import { MessageSquare, Share2, TrendingUp, CheckCircle, XCircle, Clock, Copy, MoreHorizontal } from 'lucide-react';
import { Tip } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface TipCardProps {
  tip: Tip;
  onCommentClick?: (tipId: string) => void;
  onStatusUpdate?: (status: 'won' | 'lost') => void;
  isOwner?: boolean;
}

export const TipCard: React.FC<TipCardProps> = ({ tip, onCommentClick, onStatusUpdate, isOwner }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(tip.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusColors = {
    pending: 'text-text-dim',
    won: 'text-accent',
    lost: 'text-danger',
  };

  const statusIcons = {
    pending: <Clock size={12} />,
    won: <CheckCircle size={12} />,
    lost: <XCircle size={12} />,
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface border border-border rounded-xl p-5 hover:border-accent/20 transition-all group shadow-2xl"
    >
      <div className="flex justify-between items-start mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-light overflow-hidden border border-accent/20">
            {tip.tipsterPhotoURL ? (
              <img src={tip.tipsterPhotoURL} alt={tip.tipsterName} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-accent font-black uppercase text-xs">
                {tip.tipsterName.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1">
              {tip.tipsterName}
              <span className="text-[9px] bg-accent text-bg px-1 rounded-sm font-black ml-1">PRO</span>
            </h3>
            <span className="text-[10px] text-accent font-bold uppercase tracking-tight">
              {tip.winRatio || '84.2'}% Win Ratio • {tip.totalTips || '1.2k'} Tips
            </span>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-[10px] text-text-dim font-medium uppercase mb-1">
            {new Date(tip.createdAt).toLocaleDateString()}
          </div>
          <div className={`flex items-center justify-end gap-1.5 text-[10px] font-black uppercase tracking-widest ${statusColors[tip.status]}`}>
            {statusIcons[tip.status]}
            {tip.status}
          </div>
        </div>
      </div>

      <div className="bg-bg border border-border border-dashed rounded-lg p-3.5 mb-5 flex justify-between items-center group/card relative overflow-hidden">
        <div className="relative z-10">
          <span className="block text-[10px] text-text-dim font-bold uppercase mb-1 tracking-widest leading-none">{tip.company}</span>
          <span className="text-xl font-black text-accent font-mono tracking-widest">{tip.code}</span>
        </div>
        <button 
          onClick={copyCode}
          className={`relative z-10 px-4 py-2 rounded-md font-bold text-[11px] uppercase tracking-wider transition-all ${
            copied ? 'bg-accent/20 text-accent' : 'bg-accent text-bg hover:bg-accent-muted'
          }`}
        >
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>

      <p className="text-[13px] text-text-dim leading-relaxed mb-5">
        {tip.description}
      </p>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
        <div className="flex flex-col">
          <span className="text-[10px] text-text-dim font-bold uppercase tracking-widest mb-1">Odds</span>
          <b className="text-white text-base font-black font-mono leading-none">{tip.odds.toFixed(2)}</b>
        </div>
        <div className="flex flex-col border-l border-border pl-4">
          <span className="text-[10px] text-text-dim font-bold uppercase tracking-widest mb-1">Status</span>
          <b className={`text-sm font-black uppercase leading-none ${statusColors[tip.status]}`}>{tip.status}</b>
        </div>
        <div className="flex flex-col border-l border-border pl-4">
          <span className="text-[10px] text-text-dim font-bold uppercase tracking-widest mb-1">Platform</span>
          <b className="text-white text-sm font-black uppercase leading-none truncate">{tip.company}</b>
        </div>
      </div>

      {isOwner && tip.status === 'pending' && (
        <div className="flex gap-2 mt-5">
          <button 
            onClick={() => onStatusUpdate?.('won')}
            className="flex-1 py-2.5 bg-accent/10 border border-accent/20 text-accent text-[11px] font-black rounded-lg hover:bg-accent hover:text-bg transition-all uppercase tracking-widest"
          >
            Mark as Won
          </button>
          <button 
            onClick={() => onStatusUpdate?.('lost')}
            className="flex-1 py-2.5 bg-danger/10 border border-danger/20 text-danger text-[11px] font-black rounded-lg hover:bg-danger hover:text-white transition-all uppercase tracking-widest"
          >
            Mark as Lost
          </button>
        </div>
      )}
    </motion.div>
  );
};
