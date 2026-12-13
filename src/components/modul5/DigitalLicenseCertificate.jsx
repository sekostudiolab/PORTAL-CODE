import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Download, Printer, ShieldCheck } from 'lucide-react';
import SmartModuleImage from '../common/smart-module-image';
import { MODUL5_CERTIFICATE_ASSETS } from '../../data/modul5Data';

function loadCanvasImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function DigitalLicenseCertificate({
  studentCode = 'DK-DEMO',
  groupName = 'deney',
  grade = 7,
  finalScore = 100,
  earnedXp = 1000,
  issuedDate = null,
}) {
  const [downloading, setDownloading] = useState(false);

  const formattedDate =
    issuedDate ||
    new Date().toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

  const groupLabel =
    groupName === 'kontrol'
      ? 'Kontrol Grubu'
      : groupName === 'admin'
        ? 'Yönetici'
        : groupName === 'demo'
          ? 'TÜBİTAK Jüri Demo'
          : 'Deney Grubu';

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      const W = 1920;
      const H = 1080;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      const [bgImg, sealImg] = await Promise.all([
        loadCanvasImage(MODUL5_CERTIFICATE_ASSETS.backgroundImage),
        loadCanvasImage(MODUL5_CERTIFICATE_ASSETS.sealImage),
      ]);

      // 1. Arka plan (.jpg veya koyu lacivert-petrol-altın yedek)
      if (bgImg) {
        const scale = Math.max(W / bgImg.width, H / bgImg.height);
        const dw = bgImg.width * scale;
        const dh = bgImg.height * scale;
        ctx.drawImage(bgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
        ctx.fillStyle = 'rgba(11, 18, 32, 0.72)';
        ctx.fillRect(0, 0, W, H);
      } else {
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, '#0b1220');
        grad.addColorStop(0.55, '#0f2942');
        grad.addColorStop(1, '#064e3b');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }

      // 2. Çerçeve (Arka plan görselinin kendi altın çerçevesi varsa çift çerçeve çakışmasın)
      if (!bgImg) {
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 8;
        drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 36);
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(45, 212, 191, 0.48)';
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, 72, 72, W - 144, H - 144, 24);
      ctx.stroke();

      // 3. Üst Başlıklar
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('TÜBİTAK 2204-B • %100 ANONİM BİLİŞSEL BAĞIŞIKLIK BELGESİ', 120, 155);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 54px sans-serif';
      ctx.fillText('DİJİTAL EHLİYET 101', 120, 232);

      ctx.fillStyle = '#5eead4';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText('YETKİN DİJİTAL SÜRÜCÜ BELGESİ', 120, 290);

      // 4. Anonim Dedektif Kodu ve Sınıf/Grup Kutusu
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      drawRoundedRect(ctx, 120, 345, 1180, 225, 24);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('ANONİM KATILIMCI KİMLİĞİ (KVKK UYUMLU)', 160, 398);

      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 56px monospace';
      ctx.fillText(`Dedektif Kodu: ${studentCode}`, 160, 470);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText(`Grup: ${groupLabel}   •   ${grade}. Sınıf   •   Belge Tarihi: ${formattedDate}`, 160, 526);

      // 5. Başarı Özeti Kutuları
      const stats = [
        { label: 'DİREKSİYON SINAV PUANI', val: `${finalScore} / 100`, color: '#34d399' },
        { label: 'TAMAMLANAN EĞİTİM', val: `${earnedXp} / 1250 XP`, color: '#fde047' },
        { label: 'BELGE DURUMU', val: 'YETKİN SÜRÜCÜ', color: '#38bdf8' },
      ];
      stats.forEach((st, idx) => {
        const bx = 120 + idx * 400;
        const by = 605;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        drawRoundedRect(ctx, bx, by, 375, 130, 20);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#cbd5e1';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(st.label, bx + 24, by + 44);

        ctx.fillStyle = st.color;
        ctx.font = 'bold 34px monospace';
        ctx.fillText(st.val, bx + 24, by + 98);
      });

      // 6. Alt Not ve 4+1 Rozet Şeridi
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '21px sans-serif';
      ctx.fillText(
        'Bu belge, Algoritmik Göz Kamaşmasına karşı eleştirel medya okuryazarlığı, 3S Protokolü ve öz değer',
        120,
        795
      );
      ctx.fillText('kalkanı eğitimlerini başarıyla tamamlayan anonim katılımcıya verilmiştir.', 120, 828);

      MODUL5_CERTIFICATE_ASSETS.earnedBadges.forEach((badgeTitle, idx) => {
        const rx = 120 + idx * 255;
        const ry = 875;
        ctx.fillStyle = 'rgba(13, 148, 136, 0.35)';
        drawRoundedRect(ctx, rx, ry, 238, 56, 14);
        ctx.fill();
        ctx.strokeStyle = '#2dd4bf';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#f0fdfa';
        ctx.font = 'bold 17px sans-serif';
        ctx.fillText(`★ ${badgeTitle}`, rx + 14, ry + 34, 210);
      });

      // 7. Sağ Alt Köşe 3D Altın Mühür (Dairesel Maske)
      const cx = 1660;
      const cy = 770;
      const radius = 165;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      if (sealImg) {
        const sScale = 1.18;
        const sSize = radius * 2 * sScale;
        ctx.drawImage(sealImg, cx - sSize / 2, cy - sSize / 2, sSize, sSize);
      } else {
        const sGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, radius);
        sGrad.addColorStop(0, '#fef08a');
        sGrad.addColorStop(1, '#ca8a04');
        ctx.fillStyle = sGrad;
        ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('DİJİTAL EHLİYET', cx, cy - 8);
        ctx.fillText('RESMÎ MÜHÜR', cx, cy + 28);
        ctx.textAlign = 'start';
      }
      ctx.restore();

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `dijital-ehliyet-${studentCode}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* YAZDIRILABİLİR ANONİM DİJİTAL EHLİYET BELGESİ */}
      <div className="print-area relative rounded-3xl overflow-hidden border-4 border-amber-400 shadow-2xl bg-lab-navy text-white print:bg-white print:text-slate-900 print:border-slate-800 print:shadow-none">
        {/* Arka Plan Katmanı (.jpg + yerel fallback; baskıda koyu perde gizlenir) */}
        <div className="absolute inset-0 print:hidden">
          <SmartModuleImage
            src={MODUL5_CERTIFICATE_ASSETS.backgroundImage}
            alt="Dijital Ehliyet 101 Belge Fonu"
            title="DİJİTAL EHLİYET 101"
            variant="celebration"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-lab-navy/85 to-teal-950/90" />
        </div>

        {/* İç Altın Çerçeve */}
        <div className="relative z-10 m-3 sm:m-5 rounded-2xl border-2 border-teal-400/55 print:border-teal-800 p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-300 print:text-amber-800">
                <ShieldCheck className="w-4 h-4" />
                %100 Anonim KVKK Uyumlu Resmî Katılımcı Belgesi
              </span>
              <h2 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-white print:text-slate-950">
                DİJİTAL EHLİYET 101 — YETKİN DİJİTAL SÜRÜCÜ BELGESİ
              </h2>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/20 print:bg-slate-100 print:border-slate-300 px-4 py-2 text-right font-mono text-xs">
              <span className="text-slate-300 print:text-slate-600 block">Belge Tarihi</span>
              <strong className="text-amber-300 print:text-slate-900 text-sm">{formattedDate}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-9 space-y-5">
              <div className="rounded-2xl bg-white/10 border border-white/20 print:bg-slate-50 print:border-slate-300 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-teal-300 print:text-teal-800 block">
                    Anonim Dedektif Kodu
                  </span>
                  <span className="font-mono text-2xl sm:text-3xl font-extrabold text-amber-300 print:text-slate-950">
                    Dedektif Kodu: {studentCode}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-bold">
                  <span className="rounded-full bg-blue-500/25 border border-blue-300/40 print:bg-blue-50 print:border-blue-300 print:text-blue-900 px-3 py-1">
                    {groupLabel}
                  </span>
                  <span className="rounded-full bg-teal-500/25 border border-teal-300/40 print:bg-teal-50 print:border-teal-300 print:text-teal-900 px-3 py-1">
                    {grade}. Sınıf
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-slate-950/65 border border-emerald-400/40 print:bg-emerald-50 print:border-emerald-300 p-4">
                  <span className="text-xs font-bold text-slate-300 print:text-slate-700 block">Direksiyon Sınav Puanı</span>
                  <span className="mt-1 font-mono text-2xl font-extrabold text-emerald-300 print:text-emerald-900 block">
                    {finalScore} / 100
                  </span>
                </div>
                <div className="rounded-2xl bg-slate-950/65 border border-amber-400/40 print:bg-amber-50 print:border-amber-300 p-4">
                  <span className="text-xs font-bold text-slate-300 print:text-slate-700 block">Tamamlanan Eğitim</span>
                  <span className="mt-1 font-mono text-2xl font-extrabold text-amber-300 print:text-amber-900 block">
                    {earnedXp} / 1250 XP
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 print:text-slate-800 leading-relaxed italic">
                “Bu belge, Algoritmik Göz Kamaşmasına karşı eleştirel medya okuryazarlığı, 3S Protokolü ve öz değer
                kalkanı eğitimlerini başarıyla tamamlayan anonim katılımcıya verilmiştir.”
              </p>
            </div>

            {/* Sağ Alt Köşe 3D Altın Mühür */}
            <div className="lg:col-span-3 flex flex-col items-center justify-center">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-amber-400 print:border-amber-700 shadow-2xl ring-4 ring-amber-300/30 bg-slate-900">
                <SmartModuleImage
                  src={MODUL5_CERTIFICATE_ASSETS.sealImage}
                  alt="Dijital Ehliyet Altın Mühür"
                  title="Yetkin Dijital Sürücü Mührü"
                  badge="ONAYLI MÜHÜR"
                  variant="badge"
                  aspect="1/1"
                  className="w-full h-full object-cover scale-110"
                />
              </div>
              <span className="mt-2 font-mono text-[11px] font-bold tracking-wider text-amber-300 print:text-amber-900 uppercase">
                Yetkin Sürücü Mührü
              </span>
            </div>
          </div>

          {/* Kazanılan 4+1 Rozet Şeridi */}
          <div className="pt-4 border-t border-white/15 print:border-slate-300 flex flex-wrap gap-2">
            {MODUL5_CERTIFICATE_ASSETS.earnedBadges.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500/20 border border-teal-300/45 print:bg-teal-50 print:border-teal-300 px-3.5 py-1.5 text-xs font-bold text-teal-100 print:text-teal-950"
              >
                <Award className="w-3.5 h-3.5 text-amber-300 print:text-amber-700" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* AKSİYON BUTONLARI + SON TEST GEÇİŞİ */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={downloading}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-2 rounded-xl bg-shield-blue text-white px-5 py-3 text-sm font-bold hover:bg-blue-800 transition disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {downloading ? 'PNG Oluşturuluyor...' : 'Belgeyi PNG Olarak İndir'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 px-5 py-3 text-sm font-bold hover:bg-slate-100 transition"
          >
            <Printer className="w-4 h-4" />
            Belgeyi Yazdır / PDF Kaydet
          </button>
        </div>

        <Link
          to="/son-test"
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 text-white px-6 py-3 text-sm font-extrabold hover:bg-emerald-800 transition shadow-md"
        >
          Son Adım: Son Test & Gelişim Karnesine Geç
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
