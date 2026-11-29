import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Eye,
  HeartHandshake,
  LayoutGrid,
  PlusCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import Web2EmbedCard from '../components/common/web2-embed-card';
import { getVibeCards, reactToVibeCard } from '../services/dataAdapter';

const POSITIVE_REACTIONS = [
  { key: 'harika_kanit', label: 'Harika Kanıt', color: 'bg-blue-50 border-blue-200 text-shield-blue hover:bg-blue-100' },
  { key: 'cok_sasirticiydi', label: 'Çok Şaşırtıcıydı', color: 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100' },
  { key: 'dikkatimi_gelistirdi', label: 'Dikkatimi Geliştirdi', color: 'bg-teal-50 border-teal-200 text-teal-900 hover:bg-teal-100' },
];

export default function VitrinPage() {
  const [cards, setCards] = useState([]);
  const [filterType, setFilterType] = useState('Tümü');
  const [search, setSearch] = useState('');
  const [answers, setAnswers] = useState({});
  const [reactedMap, setReactedMap] = useState({});

  useEffect(() => {
    getVibeCards().then((all) => {
      setCards(all.filter((c) => c.status === 'approved' || c.approved_for_showcase));
    });
  }, []);

  const cardTypes = useMemo(() => {
    const types = Array.from(new Set(cards.map((c) => c.card_type).filter(Boolean)));
    return ['Tümü', ...types];
  }, [cards]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return cards.filter((c) => {
      const tMatch = filterType === 'Tümü' || c.card_type === filterType;
      const qMatch =
        !q ||
        c.title?.toLowerCase().includes(q) ||
        c.question?.toLowerCase().includes(q) ||
        c.detective_code?.toLowerCase().includes(q);
      return tMatch && qMatch;
    });
  }, [cards, filterType, search]);

  const handleReact = async (cardId, reactionKey) => {
    const key = `${cardId}_${reactionKey}`;
    if (reactedMap[key]) return;
    const updated = await reactToVibeCard(cardId, reactionKey);
    if (updated) {
      setCards((prev) => prev.map((c) => (c.id === cardId ? updated : c)));
      setReactedMap((prev) => ({ ...prev, [key]: true }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="rounded-3xl bg-lab-navy text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
            <LayoutGrid className="w-4 h-4" />
            Akran Öğrenme Vitrini • Güvenli Pozitif Etkileşim
          </span>
          <h1 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl">
            Bilişsel Kalkan Kartları Vitrini
          </h1>
          <p className="mt-2 text-sm text-slate-300 max-w-2xl">
            Arkadaşlarının Modül 5’te tasarlayıp danışman onayından geçen anonim doğrulama kartlarını çöz, kanıtları
            incele ve yalnızca pozitif rozet tepkileriyle destek ol.
          </p>
        </div>

        <Link
          to="/modul-5"
          className="inline-flex items-center gap-2 rounded-xl bg-immune-teal text-white px-5 py-3 text-sm font-bold hover:bg-teal-600 transition shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          Sen de Kart Tasarla
        </Link>
      </div>

      {/* Arama ve Filtre */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Kart başlığı, soru veya Dedektif Kodu ara..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-shield-blue"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {cardTypes.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                filterType === t ? 'bg-lab-navy text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Onaylı Kartlar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map((card) => {
          const picked = answers[card.id];
          const isSolved = picked !== undefined;
          const reactions = card.reactions || { harika_kanit: 0, cok_sasirticiydi: 0, dikkatimi_gelistirdi: 0 };

          return (
            <article key={card.id} className="rounded-3xl bg-white border border-slate-200 p-6 lab-card-shadow space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold rounded-lg bg-slate-100 text-slate-800 px-2.5 py-1">
                      {card.detective_code}
                    </span>
                    <span className="rounded-full bg-blue-50 text-shield-blue px-2.5 py-0.5 text-[11px] font-bold">
                      {card.card_type || card.target_trap}
                    </span>
                    <span className="rounded-full bg-teal-50 text-immune-teal px-2.5 py-0.5 text-[11px] font-bold">
                      {card.values_tag}
                    </span>
                  </div>
                  {card.rubric?.total && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-glare-amber bg-amber-50 px-2 py-0.5 rounded-lg">
                      <Award className="w-3.5 h-3.5" />
                      Rubrik {card.rubric.total}/16
                    </span>
                  )}
                </div>

                <h2 className="font-display font-extrabold text-xl text-slate-900">{card.title}</h2>

                {card.mode === 'web2_embed' ? (
                  <Web2EmbedCard
                    title={card.title}
                    description={card.evidence_note}
                    toolLabel="Akran Web 2.0 Kartı"
                    embedUrl={card.web2_url || ''}
                    fallbackSlides={[
                      { heading: card.title, body: card.question, tip: card.values_tag },
                      { heading: 'Kanıt', body: card.evidence_note, tip: card.card_type },
                    ]}
                    timeoutMs={6000}
                  />
                ) : (
                  card.image_a_url && (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                        <img src={card.image_a_url} alt={card.image_a_label || 'Görsel A'} className="w-full h-36 object-cover" />
                        <span className="block px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">
                          {card.image_a_label || 'Şüpheli Sahne'}
                        </span>
                      </div>
                      {card.image_b_url && (
                        <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                          <img src={card.image_b_url} alt={card.image_b_label || 'Görsel B'} className="w-full h-36 object-cover" />
                          <span className="block px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">
                            {card.image_b_label || 'Kanıt Karşılaştırması'}
                          </span>
                        </div>
                      )}
                    </div>
                  )
                )}

                {card.question && Array.isArray(card.options) && (
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-shield-blue shrink-0" />
                      {card.question}
                    </p>
                    <div className="space-y-1.5">
                      {card.options.map((opt, idx) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [card.id]: idx }))}
                          className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm transition ${
                            picked === idx
                              ? idx === card.correct_index
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                                : 'border-rose-400 bg-rose-50 text-rose-900'
                              : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}) {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {isSolved && (
                  <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4 text-xs sm:text-sm text-teal-950 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-immune-teal shrink-0 mt-0.5" />
                    <div>
                      <strong>Kanıt Açıklaması:</strong> {card.evidence_note}
                    </div>
                  </div>
                )}
              </div>

              {/* Sadece Kapalı Pozitif Rozet Tepkileri (Serbest metin yorum YOK) */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500">
                  <HeartHandshake className="w-3.5 h-3.5 text-immune-teal" />
                  Pozitif Rozet Tepkisi Bırak:
                </span>
                <div className="flex flex-wrap gap-2">
                  {POSITIVE_REACTIONS.map((rx) => {
                    const already = Boolean(reactedMap[`${card.id}_${rx.key}`]);
                    return (
                      <button
                        key={rx.key}
                        type="button"
                        onClick={() => handleReact(card.id, rx.key)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                          already ? 'ring-2 ring-shield-blue ' : ''
                        }${rx.color}`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{rx.label}</span>
                        <span className="font-mono bg-white/80 px-1.5 py-0.5 rounded text-[11px]">
                          {reactions[rx.key] || 0}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
