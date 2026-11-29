import React from 'react';
import { CheckCircle2, Eraser, Layers, Lock, SearchCheck, ShieldAlert, Sparkles } from 'lucide-react';

const ICON_MAP = {
  SearchCheck,
  Layers,
  ShieldAlert,
  Eraser,
  Sparkles,
};

const COLOR_MAP = {
  blue: 'bg-blue-50 border-blue-200 text-blue-700',
  teal: 'bg-teal-50 border-teal-200 text-teal-700',
  amber: 'bg-amber-50 border-amber-200 text-amber-700',
  rose: 'bg-rose-50 border-rose-200 text-rose-700',
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
};

export default function BadgeCard({ badge, earned = false }) {
  const Icon = ICON_MAP[badge.icon] || Sparkles;
  const colorStyle = COLOR_MAP[badge.color] || COLOR_MAP.blue;

  return (
    <div
      className={`rounded-2xl border p-4 transition ${
        earned
          ? 'bg-white border-teal-300 shadow-sm'
          : 'bg-slate-50 border-slate-200 opacity-80'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className={`w-11 h-11 rounded-xl border flex items-center justify-center ${
            earned ? colorStyle : 'bg-slate-200/70 border-slate-300 text-slate-500'
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        {earned ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[11px] font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Kazanıldı
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 text-slate-600 px-2.5 py-0.5 text-[11px] font-semibold">
            <Lock className="w-3 h-3" />
            Kilitli
          </span>
        )}
      </div>

      <h4 className="mt-3 font-display font-bold text-sm text-slate-900">{badge.title}</h4>
      <p className="mt-1 text-xs text-slate-600 leading-relaxed">
        {earned ? badge.description : badge.howToEarn}
      </p>
    </div>
  );
}
