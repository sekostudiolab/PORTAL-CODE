import React from 'react';
import { ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { calculateRank, useAuth } from '../../context/AuthContext';
import { RANKS } from '../../data/contentConfig';
import { getCharacterDefenseLevel } from '../../data/character-gear-data';

export default function XpBar({ xp = 0, completedModules }) {
  const { user } = useAuth();
  const effectiveCompleted = completedModules ?? user?.completed_modules ?? [];
  const defenseLevel = getCharacterDefenseLevel(effectiveCompleted);
  const { currentRank, nextRank, xpToNext } = calculateRank(xp);
  const maxRankXp = RANKS[RANKS.length - 1]?.minXp || 1250;
  const overallPercent = Math.min(100, Math.max(0, Math.round((xp / maxRankXp) * 100)));

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 lab-card-shadow showcase-card-hover">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-shield-blue via-teal-600 to-immune-teal text-white flex items-center justify-center shadow-sm shrink-0 animate-shield-shimmer motion-reduce:animate-none">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Mevcut Dedektif Rütben
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 font-mono text-[11px] font-bold text-immune-teal"
                title="Karakter Savunma Ekipmanı Seviyesi"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Savunma {defenseLevel}/5
              </span>
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 truncate">{currentRank.title}</h3>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="font-mono text-2xl font-bold text-shield-blue">{xp} XP</span>
          <span className="block text-xs text-slate-500">
            {nextRank ? `${nextRank.title} için ${xpToNext} XP kaldı` : 'En yüksek rütbeye ulaştın!'}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden border border-slate-200/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-shield-blue via-teal-500 to-emerald-500 animate-shield-shimmer motion-reduce:animate-none transition-all duration-500"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-immune-teal shrink-0" />
            {currentRank.description}
          </span>
          <span className="font-mono font-semibold text-slate-700 whitespace-nowrap">
            {xp} / {maxRankXp} XP • %{overallPercent}
          </span>
        </div>
      </div>
    </div>
  );
}
