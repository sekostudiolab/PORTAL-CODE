import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Eye,
  Globe,
  ImagePlus,
  Send,
  Sparkles,
  Upload,
} from 'lucide-react';
import Web2EmbedCard from '../common/web2-embed-card';
import { getModule1SceneDataUrl, getModule2SceneDataUrl, getModule4RealityDataUrl } from '../../utils/scene-art';
import { saveModuleInteraction, saveVibeCard } from '../../services/dataAdapter';

const CARD_TYPES = [
  'Algoritmik Göz Kamaşması',
  'Üçlü Bağlam / Piksel',
  '3 Saniye Kancası',
  'Kusursuzluk İllüzyonu',
];

const VALUE_TAGS = ['Dürüstlük', 'Öz-Denetim', 'Sorumluluk', 'Tasarruf', 'Mütevazılık'];

const GALLERY_PRESETS = [
  { id: 'preset-t1', label: '1920 Çarşı (Zaman Hatası)', url: getModule1SceneDataUrl('m1-tarih-1') },
  { id: 'preset-c1', label: 'Tuz Gölü (Eko-Serap)', url: getModule1SceneDataUrl('m1-cog-1') },
  { id: 'preset-cold', label: 'Park: Soğuk Işık', url: getModule2SceneDataUrl('m2-vaka-1', 'cold') },
  { id: 'preset-warm', label: 'Park: Sıcak/Halo Işık', url: getModule2SceneDataUrl('m2-vaka-1', 'warm') },
  { id: 'preset-real1', label: 'Masa Gerçeği (Kadraj Dışı)', url: getModule4RealityDataUrl('m4-vaka-1') },
  { id: 'preset-real2', label: 'Plaj Gerçeği (Geniş Açı)', url: getModule4RealityDataUrl('m4-vaka-2') },
];

const PROMPT_TEMPLATES = [
  {
    label: 'Göz Kamaşması Şablonu',
    prompt:
      '11 yaş düzeyindeki arkadaşım için aşırı parlak doğa görselindeki ışık/gölge hatasını gösteren 3 şıklı bir doğrulama kartı üret.',
    title: 'Parlak Gölge Tuzağını Yakala',
    question: 'Bu fotoğraftaki ışık çelişkisini yakalamak için ilk nereye bakmalısın?',
  },
  {
    label: '3S Kanca Freni Şablonu',
    prompt:
      'Kısa dikey videodaki panik yazısını sessize alıp düz metinde kanıt aramayı öğreten 3 şıklı Bilişsel Kalkan kartı oluştur.',
    title: 'Siren Sesinde 3 Saniye Duraksama',
    question: 'Aciliyet içeren bir videoda doğru karar vermek için ilk ne yapmalısın?',
  },
];

export default function VibeCardBuilder({ detectiveCode, onSubmitted }) {
  const [builderTab, setBuilderTab] = useState('vibe'); // vibe | web2
  const [codeFormat, setCodeFormat] = useState('json'); // json | html

  // Ortak alanlar
  const [cardType, setCardType] = useState(CARD_TYPES[0]);
  const [valuesTag, setValuesTag] = useState(VALUE_TAGS[0]);
  const [title, setTitle] = useState('Parlak Işık Halesinde Gölge Kontrolü');
  const [promptUsed, setPromptUsed] = useState(PROMPT_TEMPLATES[0].prompt);

  // 2 Görsel alanı (Sekme 1) veya Web 2.0 alanı (Sekme 2)
  const [imageAUrl, setImageAUrl] = useState(GALLERY_PRESETS[1].url);
  const [imageALabel, setImageALabel] = useState('Şüpheli Parlak Görsel');
  const [imageBUrl, setImageBUrl] = useState(GALLERY_PRESETS[4].url);
  const [imageBLabel, setImageBLabel] = useState('Perde Arkası Kanıtı');
  const [web2Url, setWeb2Url] = useState('');

  // 3 şıklı soru + kanıt açıklaması
  const [question, setQuestion] = useState('Bu sahnenin sentetik olduğunu gösteren en güçlü kanıt hangisidir?');
  const [options, setOptions] = useState([
    'Gölge yönleri ve iklim/mekân bilgisi doğa kurallarıyla çelişiyor.',
    'Görselin renkleri çok canlı ve parlak görünüyor.',
    'Paylaşımın altında çok fazla beğeni bulunuyor.',
  ]);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [evidenceNote, setEvidenceNote] = useState(
    'Işık halesi ve canlı renkler gözümüzü kamaştırabilir; kanıt için her zaman gölge yönünü ve mekân bilgisini kontrol ederiz.'
  );

  // Canlı kart test durumu
  const [previewSelected, setPreviewSelected] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedCard, setSubmittedCard] = useState(null);
  const [error, setError] = useState('');

  const handleFileUpload = (slot, file) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setError('Lütfen 2 MB altında bir görsel dosyası seç.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (slot === 'A') setImageAUrl(reader.result);
        else setImageBUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const applyTemplate = (tpl) => {
    setPromptUsed(tpl.prompt);
    setTitle(tpl.title);
    setQuestion(tpl.question);
  };

  const generatedJson = useMemo(() => {
    return JSON.stringify(
      {
        tur: cardType,
        deger: valuesTag,
        baslik: title,
        turkceIstem: promptUsed,
        mod: builderTab === 'vibe' ? 'vibe_coding' : 'web2_embed',
        gorselA: imageALabel,
        gorselB: builderTab === 'vibe' ? imageBLabel : web2Url || 'Yerel Etkileşimli Web 2.0 Yedeği',
        soru: question,
        secenekler: options,
        dogruSecenekIndeksi: correctIndex,
        kanitAciklamasi: evidenceNote,
        durum: 'pending',
      },
      null,
      2
    );
  }, [cardType, valuesTag, title, promptUsed, builderTab, imageALabel, imageBLabel, web2Url, question, options, correctIndex, evidenceNote]);

  const generatedHtml = useMemo(() => {
    return `<article class="bilissel-kalkan-karti" data-tur="${cardType}">
  <span class="deger-rozeti">${valuesTag}</span>
  <h3>${title}</h3>
  <p class="soru">${question}</p>
  <ol>
    ${options.map((opt, idx) => `<li data-dogru="${idx === correctIndex}">${opt}</li>`).join('\n    ')}
  </ol>
  <aside class="kanit">${evidenceNote}</aside>
</article>`;
  }, [cardType, valuesTag, title, question, options, correctIndex, evidenceNote]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim() || !question.trim() || options.some((o) => !o.trim()) || !evidenceNote.trim()) {
      setError('Lütfen başlık, soru, 3 seçenek ve kanıt açıklamasının tamamını doldur.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await saveVibeCard({
        detective_code: detectiveCode,
        mode: builderTab === 'vibe' ? 'vibe_coding' : 'web2_embed',
        card_type: cardType,
        title: title.trim(),
        target_trap: cardType,
        prompt_used: builderTab === 'vibe' ? promptUsed.trim() : `Web 2.0 Şablon Bağlantısı: ${web2Url || 'Yerel Şablon'}`,
        values_tag: valuesTag,
        image_a_url: imageAUrl,
        image_a_label: imageALabel,
        image_b_url: imageBUrl,
        image_b_label: imageBLabel,
        web2_url: builderTab === 'web2' ? web2Url.trim() : '',
        question: question.trim(),
        options: options.map((o) => o.trim()),
        correct_index: correctIndex,
        evidence_note: evidenceNote.trim(),
        verification_steps: [
          'Görsel veya bağlantıyı ilk duygusal etki olmadan incele',
          evidenceNote.trim(),
        ],
        status: 'pending',
        approved_for_showcase: false,
      });

      await saveModuleInteraction({
        detective_code: detectiveCode,
        module_id: 'modul-5',
        interaction_type: 'vibe_card_submitted',
        score: 100,
        payload: {
          cardId: saved.id,
          mode: saved.mode,
          card_type: saved.card_type,
          status: 'pending',
        },
      });

      setSubmittedCard(saved);
      if (onSubmitted) onSubmitted(saved);
    } catch (err) {
      setError(err.message || 'Kart kaydedilirken bir sorun oluştu.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sekme Seçici */}
      <div className="inline-flex rounded-2xl bg-white border border-slate-200 p-1.5 shadow-sm">
        <button
          type="button"
          onClick={() => setBuilderTab('vibe')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            builderTab === 'vibe' ? 'bg-lab-navy text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-4 h-4 text-teal-400" />
          Sekme 1: Vibe Coding Kodsuz İstem Şablonu
        </button>
        <button
          type="button"
          onClick={() => setBuilderTab('web2')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
            builderTab === 'web2' ? 'bg-lab-navy text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Globe className="w-4 h-4 text-sky-400" />
          Sekme 2: Web 2.0 Şablon Bağlantısı
        </button>
      </div>

      {submittedCard && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div className="text-sm text-emerald-950">
            <strong>Kartın Onay Kuyruğuna Gönderildi (Durum: Beklemede)!</strong> Danışman/öğretmen rubrik
            incelemesinden onaylandığında Akran Vitrini sayfasında yayımlanacaktır. Modül 5 ödülün eklendi!
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SOL PANEL: Form ve Üretim Alanı */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 lab-card-shadow space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kart Türü</label>
              <select
                value={cardType}
                onChange={(e) => setCardType(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
              >
                {CARD_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Değerler Eğitimi Etiketi</label>
              <select
                value={valuesTag}
                onChange={(e) => setValuesTag(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white"
              >
                {VALUE_TAGS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Kart Başlığı</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              required
            />
          </div>

          {builderTab === 'vibe' ? (
            <>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold text-slate-700">Türkçe İstem (Vibe Coding Prompt)</label>
                  <div className="flex gap-1.5">
                    {PROMPT_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.label}
                        type="button"
                        onClick={() => applyTemplate(tpl)}
                        className="rounded-lg bg-blue-50 text-shield-blue px-2 py-1 text-[11px] font-bold hover:bg-blue-100"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  rows={3}
                  value={promptUsed}
                  onChange={(e) => setPromptUsed(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs sm:text-sm"
                />
              </div>

              {/* 2 Görsel Seçimi / Yüklemesi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { slot: 'A', label: imageALabel, setLabel: setImageALabel, url: imageAUrl, setUrl: setImageAUrl },
                  { slot: 'B', label: imageBLabel, setLabel: setImageBLabel, url: imageBUrl, setUrl: setImageBUrl },
                ].map((item) => (
                  <div key={item.slot} className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-2">
                    <span className="text-xs font-bold text-slate-800 block">Görsel {item.slot}</span>
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) => item.setLabel(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
                      placeholder={`Görsel ${item.slot} etiketi`}
                    />
                    <select
                      value={GALLERY_PRESETS.some((p) => p.url === item.url) ? item.url : ''}
                      onChange={(e) => e.target.value && item.setUrl(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs bg-white"
                    >
                      <option value="">Laboratuvar Galerisinden Seç...</option>
                      {GALLERY_PRESETS.map((p) => (
                        <option key={p.id} value={p.url}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                    <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 cursor-pointer hover:bg-slate-100">
                      <Upload className="w-3.5 h-3.5" />
                      Cihazdan Görsel Yükle
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFileUpload(item.slot, e.target.files?.[0])}
                      />
                    </label>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3">
              <label className="block text-xs font-bold text-slate-700">
                Etkileşimli Web 2.0 Tasarım Aracı Linki (İsteğe bağlı — boşsa yerel kart kullanılır)
              </label>
              <input
                type="url"
                value={web2Url}
                onChange={(e) => setWeb2Url(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs sm:text-sm bg-white"
              />
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ImagePlus className="w-4 h-4 text-shield-blue shrink-0" />
                <span>Veya yerel galeri/cihaz görseli seç:</span>
                <label className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold cursor-pointer">
                  <Upload className="w-3 h-3" />
                  Görsel Yükle
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload('A', e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>
          )}

          {/* 3 Şıklı Doğrulama Sorusu */}
          <div className="space-y-3 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">3 Şıklı Doğrulama Sorusu</label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
                required
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Seçenekler (Doğru şıkkı işaretle)</span>
              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correct-opt"
                    checked={correctIndex === idx}
                    onChange={() => setCorrectIndex(idx)}
                    className="text-shield-blue"
                  />
                  <span className="font-mono text-xs font-bold text-slate-500 w-5">{String.fromCharCode(65 + idx)}</span>
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) =>
                      setOptions((prev) => prev.map((item, i) => (i === idx ? e.target.value : item)))
                    }
                    className="flex-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs sm:text-sm"
                    required
                  />
                </div>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Kanıt Açıklaması (Çözüm Sonrası Görünür)</label>
              <textarea
                rows={2}
                value={evidenceNote}
                onChange={(e) => setEvidenceNote(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs sm:text-sm"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-immune-teal text-white py-3 text-sm font-bold hover:bg-teal-700 transition disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Gönderiliyor...' : 'Kartı Onay Kuyruğuna Gönder (+250 XP)'}
          </button>
        </form>

        {/* SAĞ PANEL: Canlı JSON/HTML Önizlemesi + Çalışan Kart Önizlemesi */}
        <div className="lg:col-span-6 space-y-5">
          {builderTab === 'vibe' && (
            <div className="rounded-3xl bg-slate-900 text-slate-100 p-5 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300">
                  <Code2 className="w-4 h-4" />
                  Türkçe İstemden Canlı Üretilen Kod
                </span>
                <div className="inline-flex rounded-lg bg-slate-800 p-0.5 text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={() => setCodeFormat('json')}
                    className={`px-2.5 py-1 rounded-md ${codeFormat === 'json' ? 'bg-shield-blue text-white' : 'text-slate-300'}`}
                  >
                    JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeFormat('html')}
                    className={`px-2.5 py-1 rounded-md ${codeFormat === 'html' ? 'bg-shield-blue text-white' : 'text-slate-300'}`}
                  >
                    HTML
                  </button>
                </div>
              </div>
              <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto max-h-56 text-sky-100 bg-slate-950/80 rounded-xl p-3.5">
                {codeFormat === 'json' ? generatedJson : generatedHtml}
              </pre>
            </div>
          )}

          {/* Çalışan Canlı Kart Önizlemesi */}
          <div className="rounded-3xl bg-white border-2 border-blue-200 p-5 sm:p-6 lab-card-shadow space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-shield-blue uppercase">
                <Eye className="w-4 h-4" />
                Çalışan Canlı Kart Önizlemesi
              </span>
              <div className="flex gap-1.5">
                <span className="rounded-full bg-blue-50 text-shield-blue px-2.5 py-0.5 text-[11px] font-bold">
                  {cardType}
                </span>
                <span className="rounded-full bg-teal-50 text-immune-teal px-2.5 py-0.5 text-[11px] font-bold">
                  {valuesTag}
                </span>
              </div>
            </div>

            <h3 className="font-display font-bold text-lg text-slate-900">{title || 'Kart Başlığı'}</h3>

            {builderTab === 'vibe' ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                  <img src={imageAUrl} alt={imageALabel} className="w-full h-32 object-cover" />
                  <span className="block px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">{imageALabel}</span>
                </div>
                <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                  <img src={imageBUrl} alt={imageBLabel} className="w-full h-32 object-cover" />
                  <span className="block px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">{imageBLabel}</span>
                </div>
              </div>
            ) : (
              <Web2EmbedCard
                title={title || 'Web 2.0 Kart Önizleme'}
                description={evidenceNote}
                toolLabel="Web 2.0 Şablon Önizlemesi"
                embedUrl={web2Url}
                fallbackSlides={[
                  { heading: title, body: question, tip: `Değer: ${valuesTag}` },
                  { heading: 'Kanıt Özeti', body: evidenceNote, tip: cardType },
                ]}
                timeoutMs={6000}
              />
            )}

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold text-slate-900">{question}</p>
              {options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPreviewSelected(idx)}
                  className={`w-full text-left rounded-xl border px-3 py-2 text-xs transition ${
                    previewSelected === idx
                      ? idx === correctIndex
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-rose-400 bg-rose-50 text-rose-900'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}) {opt}
                </button>
              ))}
              {previewSelected !== null && (
                <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 text-xs text-teal-950">
                  <strong>Kanıt Açıklaması:</strong> {evidenceNote}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
