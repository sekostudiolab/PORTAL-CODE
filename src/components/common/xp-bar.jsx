import React from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { calculateRank } from '../../context/AuthContext';

export default function XpBar({ xp = 0 }) {
  const { currentRank, nextRank, progressPercent, xpToNext } = calculateRank(xp);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-shield-blue to-immune-teal text-white flex items-center justify-center shadow-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
              Mevcut Dedektif Rütben
            </span>
            <h3 className="font-display font-bold text-lg text-slate-900">{currentRank.title}</h3>
          </div>
        </div>
        <div className="text-right">
          <span className="font-mono text-2xl font-bold text-shield-blue">{xp} XP</span>
          <span className="block text-xs text-slate-500">
            {nextRank ? `${nextRank.title} için ${xpToNext} XP kaldı` : 'En yüksek rütbeye ulaştın!'}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-shield-blue via-teal-500 to-emerald-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-immune-teal" />
            {currentRank.description}
          </span>
          <span className="font-mono font-semibold text-slate-700">%{progressPercent}</span>
        </div>
      </div>
    </div>
  );
}
