// Harici ağa bağımlı olmadan sıfır internetle çalışan yerel SVG ve HTML5 Canvas sahne üreticisi.
// Tüm sahneler src/data/contentConfig.js içindeki koordinatlarla birebir hizalıdır (800x500 görünüm alanı).

function svgToDataUrl(svgString) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString.trim())}`;
}

export function getModule1SceneDataUrl(caseId) {
  const scenes = {
    'm1-tarih-1': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="skyT1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f6e7cb"/>
            <stop offset="100%" stop-color="#d8b989"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#skyT1)"/>
        <rect y="330" width="800" height="170" fill="#b99c72"/>
        <!-- Taş Kemer (Sol-üst x=26%, y=28% -> 208, 140) -->
        <path d="M80 340 V110 H330 V340 H265 V215 Q205 170 145 215 V340 Z" fill="#8b6f4e" stroke="#5d462e" stroke-width="3"/>
        <!-- HATA 1: Dijital LED Saat (208, 140) -->
        <rect x="172" y="122" width="72" height="32" rx="5" fill="#111827" stroke="#374151" stroke-width="2"/>
        <text x="208" y="144" font-family="monospace" font-size="16" font-weight="bold" fill="#ef4444" text-anchor="middle">14:53</text>

        <!-- Tarihi Dükkân ve Bozuk Tabela (x=80%, y=37% -> 640, 185) -->
        <rect x="520" y="140" width="230" height="200" fill="#9a7b56" stroke="#5c462b" stroke-width="3"/>
        <rect x="560" y="220" width="140" height="120" fill="#4b3822"/>
        <!-- HATA 2: Bozuk Sentetik Tabela (640, 185) -->
        <rect x="548" y="160" width="184" height="46" rx="4" fill="#fef3c7" stroke="#78350f" stroke-width="2"/>
        <text x="640" y="189" font-family="sans-serif" font-size="17" font-weight="bold" fill="#78350f" text-anchor="middle">ÇAR#1 §A#@Hİ</text>

        <!-- Figür ve Spor Ayakkabı (x=56%, y=77% -> 448, 385) -->
        <circle cx="448" cy="245" r="22" fill="#d4a373"/>
        <rect x="424" y="268" width="48" height="75" rx="8" fill="#5c4033"/>
        <rect x="428" y="343" width="16" height="36" fill="#3f2e21"/>
        <rect x="452" y="343" width="16" height="36" fill="#3f2e21"/>
        <!-- HATA 3: Fosforlu Modern Spor Ayakkabı (448, 385) -->
        <path d="M416 385 Q435 370 468 380 L476 393 H414 Z" fill="#10b981" stroke="#ecfeff" stroke-width="2.5"/>
        <rect x="415" y="390" width="60" height="6" rx="2" fill="#facc15"/>
        <text x="20" y="482" font-family="sans-serif" font-size="13" fill="#451a03" opacity="0.7">Arşiv Sahneleri • Sentetik Bellek İncelemesi</text>
      </svg>
    `,
    'm1-tarih-2': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="skyT2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fde68a"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#skyT2)"/>
        <path d="M0 300 Q220 220 460 285 T800 265 V500 H0 Z" fill="#d97706"/>
        <path d="M0 345 Q280 315 560 355 T800 335 V500 H0 Z" fill="#b45309"/>
        <circle cx="150" cy="120" r="46" fill="#fef9c3" opacity="0.85"/>

        <!-- HATA 3: Ufukta Yüksek Gerilim Direği (x=84%, y=23% -> 672, 115) -->
        <g stroke="#1e293b" stroke-width="3" fill="none">
          <path d="M672 260 L660 80 L684 80 Z"/>
          <line x1="646" y1="104" x2="698" y2="104"/>
          <line x1="650" y1="130" x2="694" y2="130"/>
          <path d="M646 104 Q730 120 800 108" stroke-width="1.5"/>
        </g>

        <!-- Deve ve HATA 1: 5 Bacaklı Deve (x=34%, y=66% -> 272, 330) -->
        <ellipse cx="272" cy="285" rx="68" ry="34" fill="#92400e"/>
        <circle cx="260" cy="252" r="24" fill="#92400e"/>
        <path d="M210 278 Q185 250 194 218 L215 215 Q212 246 226 266 Z" fill="#92400e"/>
        <!-- 5 Bacak -->
        <rect x="220" y="305" width="11" height="65" rx="4" fill="#78350f"/>
        <rect x="242" y="308" width="11" height="62" rx="4" fill="#78350f"/>
        <rect x="266" y="308" width="11" height="62" rx="4" fill="#dc2626"/>
        <rect x="292" y="308" width="11" height="62" rx="4" fill="#78350f"/>
        <rect x="314" y="305" width="11" height="65" rx="4" fill="#78350f"/>

        <!-- Kervancı ve HATA 2: Akıllı Saat (x=68%, y=52% -> 544, 260) -->
        <circle cx="515" cy="215" r="20" fill="#fde68a"/>
        <rect x="492" y="236" width="46" height="82" rx="10" fill="#1e3a8a"/>
        <rect x="526" y="250" width="32" height="14" rx="5" fill="#d97706"/>
        <rect x="537" y="248" width="14" height="18" rx="3" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <rect x="540" y="252" width="8" height="10" fill="#38bdf8"/>
      </svg>
    `,
    'm1-tarih-3': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#e7d3b0"/>
        <rect y="330" width="800" height="170" fill="#c2a375"/>
        <circle cx="690" cy="80" r="40" fill="#fde047"/>

        <!-- Antik Taş Tablet (x=52%, y=36% -> 416, 180) -->
        <rect x="330" y="100" width="175" height="230" rx="14" fill="#9ca3af" stroke="#4b5563" stroke-width="4"/>
        <line x1="355" y1="130" x2="480" y2="130" stroke="#4b5563" stroke-width="3"/>
        <line x1="355" y1="265" x2="480" y2="265" stroke="#4b5563" stroke-width="3"/>
        <!-- HATA 2: Karekod Deseni (416, 180) -->
        <g transform="translate(388,152)">
          <rect width="56" height="56" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
          <rect x="6" y="6" width="14" height="14" fill="#0f172a"/>
          <rect x="36" y="6" width="14" height="14" fill="#0f172a"/>
          <rect x="6" y="36" width="14" height="14" fill="#0f172a"/>
          <rect x="26" y="26" width="10" height="10" fill="#0f172a"/>
          <rect x="40" y="38" width="10" height="10" fill="#0f172a"/>
        </g>

        <!-- HATA 1: Altı Parmaklı El (x=29%, y=59% -> 232, 295) -->
        <g transform="translate(185,260)">
          <rect x="18" y="32" width="60" height="44" rx="16" fill="#e0ac69" stroke="#8d5524" stroke-width="2"/>
          <rect x="8" y="12" width="10" height="30" rx="5" fill="#e0ac69" stroke="#8d5524" stroke-width="1.5"/>
          <rect x="21" y="4" width="9" height="34" rx="4" fill="#e0ac69" stroke="#8d5524" stroke-width="1.5"/>
          <rect x="33" y="2" width="9" height="36" rx="4" fill="#e0ac69" stroke="#8d5524" stroke-width="1.5"/>
          <rect x="45" y="4" width="9" height="34" rx="4" fill="#e0ac69" stroke="#8d5524" stroke-width="1.5"/>
          <rect x="57" y="9" width="9" height="31" rx="4" fill="#e0ac69" stroke="#8d5524" stroke-width="1.5"/>
          <rect x="69" y="16" width="9" height="26" rx="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/>
        </g>

        <!-- HATA 3: Zıt Yönlü Çift Gölge (x=74%, y=74% -> 592, 370) -->
        <ellipse cx="445" cy="368" rx="95" ry="18" fill="#1e293b" opacity="0.35"/>
        <rect x="572" y="320" width="22" height="58" rx="4" fill="#78350f"/>
        <ellipse cx="640" cy="374" rx="58" ry="13" fill="#0f172a" opacity="0.45"/>
      </svg>
    `,
    'm1-cog-1': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="skyC1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
        </defs>
        <rect width="800" height="270" fill="url(#skyC1)"/>
        <circle cx="150" cy="70" r="34" fill="#fde047"/>

        <!-- HATA 3: Öğle Güneşinde Kutup Işıkları (x=76%, y=20% -> 608, 100) -->
        <path d="M470 55 Q560 115 650 65 T770 95" fill="none" stroke="#10b981" stroke-width="20" opacity="0.7" stroke-linecap="round"/>
        <path d="M500 85 Q590 140 700 85" fill="none" stroke="#34d399" stroke-width="12" opacity="0.65" stroke-linecap="round"/>

        <!-- Karlı Tuz Düzlüğü ve Göl -->
        <rect y="270" width="800" height="55" fill="#f8fafc"/>
        <rect y="325" width="800" height="175" fill="#7dd3fc"/>

        <!-- HATA 1: Karda Tropik Palmiye (x=24%, y=44% -> 192, 220) -->
        <path d="M192 310 Q186 245 198 198" stroke="#78350f" stroke-width="12" fill="none"/>
        <path d="M198 198 Q150 185 135 215" stroke="#15803d" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M198 198 Q245 182 260 212" stroke="#15803d" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M198 198 Q195 155 168 158" stroke="#16a34a" stroke-width="8" fill="none" stroke-linecap="round"/>
        <path d="M198 198 Q228 160 245 174" stroke="#16a34a" stroke-width="8" fill="none" stroke-linecap="round"/>

        <!-- HATA 2: Göl Yüzeyinde Olmayan Dağ Yansıması (x=56%, y=73% -> 448, 365) -->
        <polygon points="365,330 448,435 535,330" fill="#0f172a" opacity="0.35"/>
        <polygon points="415,392 448,435 480,392" fill="#ffffff" opacity="0.7"/>
      </svg>
    `,
    'm1-cog-2': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#1e293b"/>
        <!-- HATA 2: İki Dolunay (x=21%, y=20% -> 168, 100) -->
        <circle cx="135" cy="96" r="32" fill="#f8fafc"/>
        <circle cx="205" cy="105" r="24" fill="#fef08a"/>

        <!-- Kayalıklar -->
        <polygon points="0,500 0,180 280,190 310,500" fill="#475569"/>
        <polygon points="480,500 500,170 800,160 800,500" fill="#334155"/>

        <!-- HATA 1: Yukarı Kıvrılan Şelale (x=49%, y=42% -> 392, 210) -->
        <path d="M365 390 C350 280, 445 250, 388 145" fill="none" stroke="#38bdf8" stroke-width="26" stroke-linecap="round"/>
        <path d="M365 390 C350 280, 445 250, 388 145" fill="none" stroke="#e0f2fe" stroke-width="10" stroke-dasharray="12 10"/>
        <polygon points="388,125 372,155 404,155" fill="#bae6fd"/>

        <!-- HATA 3: Havada Asılı Kaya (x=78%, y=55% -> 624, 275) -->
        <polygon points="585,275 628,235 675,270 652,312 595,305" fill="#64748b" stroke="#94a3b8" stroke-width="2"/>
      </svg>
    `,
    'm1-cog-3': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
        <rect width="800" height="500" fill="#0f172a"/>
        <polygon points="0,320 260,110 520,320" fill="#334155"/>
        <!-- Kızgın Lav Nehri -->
        <path d="M250 130 Q360 250 470 280 T650 440 L310 470 Q240 310 250 130 Z" fill="#ea580c"/>

        <!-- HATA 3: Havada Kesilen Köprü (x=80%, y=26% -> 640, 130) -->
        <path d="M565 155 H710 V120 H565 Z" fill="#78716c"/>
        <rect x="600" y="155" width="18" height="45" fill="#57534e"/>

        <!-- HATA 2: Lav Üstünde Erimeyen Kar (x=63%, y=46% -> 504, 230) -->
        <ellipse cx="504" cy="230" rx="52" ry="22" fill="#f8fafc" stroke="#bae6fd" stroke-width="3"/>

        <!-- HATA 1: Sıcak Kıyıda Penguen (x=28%, y=74% -> 224, 370) -->
        <g transform="translate(205,330)">
          <ellipse cx="20" cy="42" rx="18" ry="28" fill="#020617"/>
          <ellipse cx="20" cy="45" rx="11" ry="20" fill="#ffffff"/>
          <circle cx="20" cy="14" r="12" fill="#020617"/>
          <polygon points="28,14 40,18 28,22" fill="#f59e0b"/>
        </g>
      </svg>
    `,
  };

  return svgToDataUrl(scenes[caseId] || scenes['m1-tarih-1']);
}

export function getModule2SceneDataUrl(caseId, tone = 'neutral') {
  const palette = {
    cold: {
      skyTop: '#0f172a',
      skyBottom: '#1e1b4b',
      ground: '#1e293b',
      accent: '#38bdf8',
      glow: '#6366f1',
      label: 'Soğuk / Tekinsiz Çerçeve',
      filterOpacity: '0.45',
    },
    neutral: {
      skyTop: '#bae6fd',
      skyBottom: '#e0f2fe',
      ground: '#cbd5e1',
      accent: '#0284c7',
      glow: '#94a3b8',
      label: 'Nötr Gün Işığı Çerçevesi',
      filterOpacity: '0.1',
    },
    warm: {
      skyTop: '#fde68a',
      skyBottom: '#fb923c',
      ground: '#d97706',
      accent: '#fef08a',
      glow: '#f59e0b',
      label: 'Sıcak / Halo Işık Çerçevesi',
      filterOpacity: '0.45',
    },
  }[tone] || {
    skyTop: '#bae6fd',
    skyBottom: '#e0f2fe',
    ground: '#cbd5e1',
    accent: '#0284c7',
    glow: '#94a3b8',
    label: 'Nötr',
    filterOpacity: '0.1',
  };

  const sceneBody = {
    'm2-vaka-1': `
      <!-- Park Ağaçları ve Bank -->
      <rect x="140" y="210" width="24" height="120" fill="#451a03"/>
      <circle cx="152" cy="185" r="55" fill="#166534"/>
      <rect x="610" y="200" width="24" height="130" fill="#451a03"/>
      <circle cx="622" cy="175" r="60" fill="#15803d"/>
      <rect x="290" y="285" width="220" height="18" rx="4" fill="#78350f"/>
      <line x1="400" y1="120" x2="400" y2="330" stroke="#334155" stroke-width="8"/>
      <circle cx="400" cy="115" r="24" fill="${palette.accent}"/>
      <circle cx="400" cy="115" r="62" fill="${palette.glow}" opacity="${palette.filterOpacity}"/>
      <!-- Siluetler -->
      <circle cx="330" cy="245" r="14" fill="#0f172a"/>
      <rect x="318" y="260" width="24" height="50" rx="6" fill="#0f172a"/>
      <circle cx="470" cy="245" r="14" fill="#0f172a"/>
      <rect x="458" y="260" width="24" height="50" rx="6" fill="#0f172a"/>
    `,
    'm2-vaka-2': `
      <!-- Deniz ve Araştırma Teknesi -->
      <rect y="275" width="800" height="225" fill="${tone === 'cold' ? '#0c4a6e' : tone === 'warm' ? '#0284c7' : '#0ea5e9'}"/>
      <path d="M230 275 H570 L530 330 H270 Z" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
      <rect x="340" y="215" width="120" height="60" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
      <circle cx="650" cy="105" r="42" fill="${palette.accent}"/>
      <circle cx="650" cy="105" r="85" fill="${palette.glow}" opacity="${palette.filterOpacity}"/>
    `,
    'm2-vaka-3': `
      <!-- Atölye Masası ve Karton Güneş Arabası -->
      <rect x="110" y="295" width="580" height="32" rx="6" fill="#78350f"/>
      <rect x="280" y="235" width="240" height="52" rx="10" fill="#d97706" stroke="#451a03" stroke-width="3"/>
      <rect x="330" y="205" width="140" height="26" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>
      <circle cx="325" cy="290" r="24" fill="#0f172a"/>
      <circle cx="475" cy="290" r="24" fill="#0f172a"/>
      <circle cx="400" cy="100" r="45" fill="${palette.accent}" opacity="0.85"/>
    `,
    'm2-vaka-4': `
      <!-- Kütüphane Rafları ve Okuma Masası -->
      <rect x="90" y="90" width="150" height="240" fill="#78350f"/>
      <rect x="560" y="90" width="150" height="240" fill="#78350f"/>
      <rect x="280" y="275" width="240" height="24" fill="#92400e"/>
      <rect x="355" y="250" width="90" height="24" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
      <circle cx="400" cy="125" r="36" fill="${palette.accent}"/>
      <circle cx="400" cy="125" r="85" fill="${palette.glow}" opacity="${palette.filterOpacity}"/>
    `,
  }[caseId] || '';

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="bgM2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${palette.skyTop}"/>
          <stop offset="100%" stop-color="${palette.skyBottom}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#bgM2)"/>
      <rect y="330" width="800" height="120" fill="${palette.ground}"/>
      ${sceneBody}
      <rect x="18" y="16" width="230" height="32" rx="8" fill="#0f172a" opacity="0.78"/>
      <text x="133" y="37" font-family="sans-serif" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">${palette.label}</text>
    </svg>
  `);
}

export function drawModule4GlareOnCanvas(ctx, width, height, caseId) {
  const configs = {
    'm4-vaka-1': { bg1: '#fef3c7', bg2: '#f59e0b', badge: '52.4K BEĞENİ', title: 'KUSURSUZ SABAH MASASI ✨' },
    'm4-vaka-2': { bg1: '#a5f3fc', bg2: '#0284c7', badge: '98.1K BEĞENİ', title: 'ISSIZ TROPİK CENNET 🌴' },
    'm4-vaka-3': { bg1: '#fbcfe8', bg2: '#db2777', badge: '74.8K BEĞENİ', title: 'SINIRSIZ YENİ DOLAP 🛍️' },
    'm4-vaka-4': { bg1: '#fed7aa', bg2: '#ea580c', badge: '63.0K BEĞENİ', title: '12 ÇEŞİT KUSURSUZ SOFRA ✨' },
  };
  const cfg = configs[caseId] || configs['m4-vaka-1'];

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, cfg.bg1);
  grad.addColorStop(1, cfg.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Stüdyo parıltı halkaları (Halo Efekti)
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.arc(width * 0.22, height * 0.25, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width * 0.78, height * 0.72, 90, 0, Math.PI * 2);
  ctx.fill();

  // Üst filtre rozeti
  ctx.fillStyle = 'rgba(15, 23, 42, 0.8)';
  ctx.fillRect(20, 20, 150, 32);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(cfg.badge, 32, 41);

  // Merkez vitrin yazısı
  ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
  ctx.fillRect(width * 0.1, height * 0.38, width * 0.8, 76);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.title, width / 2, height * 0.38 + 34);
  ctx.font = '13px sans-serif';
  ctx.fillStyle = '#fef08a';
  ctx.fillText('Parmağınla veya fareyle burayı kazıyarak filtreyi kaldır!', width / 2, height * 0.38 + 58);
  ctx.textAlign = 'left';
}

export function getModule4RealityDataUrl(caseId) {
  const realityScenes = {
    'm4-vaka-1': {
      title: 'GERÇEK: Kadraj Dışı Kablolar ve Gün Işığı',
      detail1: 'Ödünç Tablet',
      detail2: 'Yarım Ödev Defterleri',
      detail3: 'Doğal Oda Dağınıklığı',
      color: '#cbd5e1',
    },
    'm4-vaka-2': {
      title: 'GERÇEK: 2 Metre Ötede Kalabalık Halk Plajı',
      detail1: 'Yüzlerce Kişi Kadraj Dışında',
      detail2: 'Filtresiz Soluk Deniz Rengi',
      detail3: 'Sıradan Kıyı Günü',
      color: '#bae6fd',
    },
    'm4-vaka-3': {
      title: 'GERÇEK: İade Edilecek Kutular ve İsraf Baskısı',
      detail1: 'Boş Dekor Kutuları',
      detail2: 'Etiketli İade Ürünleri',
      detail3: 'Reklam Vitrin Kurgusu',
      color: '#e2e8f0',
    },
    'm4-vaka-4': {
      title: 'GERÇEK: Paylaşılan Sıcak ve Doğal Ev Hâli',
      detail1: 'Tezgahta Bekleyen Bulaşık',
      detail2: 'Çekim İçin Dizilmiş Tabaklar',
      detail3: 'Doğal Aile Sohbeti',
      color: '#fed7aa',
    },
  };
  const r = realityScenes[caseId] || realityScenes['m4-vaka-1'];

  return svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
      <rect width="800" height="420" fill="#f8fafc"/>
      <rect x="24" y="24" width="752" height="372" rx="18" fill="${r.color}" opacity="0.35" stroke="#94a3b8" stroke-dasharray="8 6" stroke-width="2"/>
      <rect x="44" y="46" width="220" height="30" rx="8" fill="#0d9488"/>
      <text x="154" y="66" font-family="sans-serif" font-size="13" font-weight="bold" fill="#ffffff" text-anchor="middle">PERDE ARKASI GERÇEKLİK</text>
      <text x="400" y="135" font-family="sans-serif" font-size="24" font-weight="bold" fill="#0f172a" text-anchor="middle">${r.title}</text>
      <rect x="75" y="185" width="195" height="125" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="172" y="252" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">${r.detail1}</text>
      <rect x="302" y="185" width="195" height="125" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="400" y="252" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">${r.detail2}</text>
      <rect x="530" y="185" width="195" height="125" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="627" y="252" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">${r.detail3}</text>
    </svg>
  `);
}

export function getModule5FeedSceneDataUrl(cardId) {
  const scenes = {
    'm5-feed-1': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
        <defs>
          <linearGradient id="m5bg1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#e0f2fe"/>
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#m5bg1)"/>
        <!-- Karadeniz Yaylası Yeşil Tepeler -->
        <path d="M0 245 Q210 155 430 235 T800 215 V420 H0 Z" fill="#15803d"/>
        <path d="M0 295 Q280 250 560 305 T800 280 V420 H0 Z" fill="#166534"/>
        <!-- Yağmur Bulutları -->
        <g fill="#ffffff" opacity="0.9">
          <circle cx="170" cy="85" r="32"/><circle cx="205" cy="78" r="38"/><circle cx="242" cy="88" r="28"/>
        </g>
        <!-- Ahşap Yayla Evi -->
        <rect x="130" y="210" width="130" height="82" fill="#78350f"/>
        <polygon points="118,210 195,155 272,210" fill="#451a03"/>
        <rect x="178" y="242" width="32" height="50" fill="#fde68a"/>
        <!-- ANAKRONİZM / COĞRAFYA HATASI: Yağmurlu Karadeniz yaylasında dev çöl kaktüsü -->
        <g transform="translate(520,175)">
          <rect x="30" y="20" width="28" height="150" rx="14" fill="#65a30d" stroke="#365314" stroke-width="3"/>
          <path d="M30 85 H8 Q-4 85 -4 72 V45" fill="none" stroke="#65a30d" stroke-width="18" stroke-linecap="round"/>
          <path d="M58 68 H82 Q94 68 94 54 V30" fill="none" stroke="#65a30d" stroke-width="18" stroke-linecap="round"/>
        </g>
        <rect x="24" y="20" width="290" height="30" rx="8" fill="#0f172a" opacity="0.78"/>
        <text x="169" y="40" font-family="sans-serif" font-size="12" font-weight="bold" fill="#fde047" text-anchor="middle">Sözde "Karadeniz Yayla Arşiv Karesi"</text>
      </svg>
    `,
    'm5-feed-2': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
        <rect width="800" height="420" fill="#f8fafc"/>
        <rect x="28" y="28" width="744" height="364" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="52" y="50" width="235" height="28" rx="8" fill="#0d9488"/>
        <text x="169" y="69" font-family="sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">DOĞA GÖZLEM BÜLTENİ • RESMÎ</text>
        <!-- Sade ve doğal kuş göç rotası grafiği -->
        <line x1="80" y1="310" x2="720" y2="310" stroke="#94a3b8" stroke-width="2"/>
        <line x1="80" y1="120" x2="80" y2="310" stroke="#94a3b8" stroke-width="2"/>
        <path d="M110 275 L250 225 L390 190 L530 165 L680 140" fill="none" stroke="#1d4ed8" stroke-width="4"/>
        <circle cx="110" cy="275" r="7" fill="#0d9488"/><circle cx="250" cy="225" r="7" fill="#0d9488"/>
        <circle cx="390" cy="190" r="7" fill="#0d9488"/><circle cx="530" cy="165" r="7" fill="#0d9488"/>
        <circle cx="680" cy="140" r="7" fill="#0d9488"/>
        <text x="400" y="112" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0f172a" text-anchor="middle">Sonbahar Leylek Göçü Sayım Grafiği (2022–2026)</text>
        <text x="400" y="352" font-family="sans-serif" font-size="13" fill="#475569" text-anchor="middle">Kaynak: Doğa Koruma ve Milli Parklar Genel Müdürlüğü Yıllık Gözlem Raporu</text>
      </svg>
    `,
    'm5-feed-3': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
        <defs>
          <linearGradient id="m5cold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#090d16"/>
            <stop offset="100%" stop-color="#1e1b4b"/>
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#m5cold)"/>
        <rect y="300" width="800" height="120" fill="#0f172a"/>
        <!-- Karanlık tekinsiz ışıkla çerçevelenmiş sıradan okul bahçesi -->
        <rect x="210" y="135" width="380" height="165" fill="#1e293b" stroke="#334155" stroke-width="3"/>
        <rect x="360" y="210" width="80" height="90" fill="#090d16"/>
        <circle cx="140" cy="105" r="24" fill="#6366f1"/>
        <circle cx="140" cy="105" r="85" fill="#4f46e5" opacity="0.3"/>
        <rect x="24" y="20" width="280" height="30" rx="8" fill="#4338ca"/>
        <text x="164" y="40" font-family="sans-serif" font-size="12" font-weight="bold" fill="#e0e7ff" text-anchor="middle">AĞIR SOĞUK / TEKİNSİZ IŞIK FİLTRESİ</text>
      </svg>
    `,
    'm5-feed-4': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
        <defs>
          <linearGradient id="m5hook" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#be123c"/>
            <stop offset="100%" stop-color="#7c2d12"/>
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#m5hook)"/>
        <rect x="65" y="46" width="670" height="328" rx="22" fill="#0f172a" opacity="0.72" stroke="#facc15" stroke-width="4"/>
        <rect x="275" y="75" width="250" height="34" rx="10" fill="#ef4444"/>
        <text x="400" y="97" font-family="sans-serif" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">ACİL UYARI • 00:02 SN</text>
        <text x="400" y="185" font-family="sans-serif" font-size="34" font-weight="bold" fill="#fde047" text-anchor="middle">ŞOK GERÇEK! GİZLİYORLAR!</text>
        <text x="400" y="242" font-family="sans-serif" font-size="20" font-weight="bold" fill="#ffffff" text-anchor="middle">HEMEN 5 ARKADAŞINA GÖNDER!</text>
        <text x="400" y="315" font-family="sans-serif" font-size="14" fill="#fca5a5" text-anchor="middle">Kaynak veya Resmî Duyuru Bağlantısı Yok</text>
      </svg>
    `,
    'm5-feed-5': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
        <rect width="800" height="420" fill="#f1f5f9"/>
        <!-- Doğal, sade, filtresiz öğrenci çalışma defteri ve kitap -->
        <rect x="90" y="65" width="620" height="290" rx="18" fill="#d6c2a5" stroke="#a88f6c" stroke-width="3"/>
        <rect x="145" y="105" width="235" height="210" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="170" y1="150" x2="350" y2="150" stroke="#94a3b8" stroke-width="3"/>
        <line x1="170" y1="185" x2="340" y2="185" stroke="#cbd5e1" stroke-width="3"/>
        <line x1="170" y1="220" x2="320" y2="220" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="420" y="120" width="220" height="175" rx="8" fill="#1e3a8a"/>
        <text x="530" y="200" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">Fen Bilimleri</text>
        <text x="530" y="228" font-family="sans-serif" font-size="14" fill="#bfdbfe" text-anchor="middle">Okuma Notları</text>
        <rect x="24" y="20" width="270" height="30" rx="8" fill="#0f766e"/>
        <text x="159" y="40" font-family="sans-serif" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle">DOĞAL GÜN IŞIĞI • FİLTRESİZ</text>
      </svg>
    `,
    'm5-feed-6': `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420">
        <defs>
          <linearGradient id="m5lux" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#m5lux)"/>
        <rect x="65" y="60" width="670" height="300" rx="20" fill="#ffffff" opacity="0.88"/>
        <!-- 5 Ekranlı Kusursuz Vitrin Odası -->
        <rect x="115" y="130" width="105" height="80" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="232" y="115" width="105" height="95" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="349" y="110" width="115" height="100" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="476" y="115" width="105" height="95" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="593" y="130" width="95" height="80" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <rect x="115" y="245" width="570" height="58" rx="10" fill="#b45309"/>
        <text x="400" y="280" font-family="sans-serif" font-size="17" font-weight="bold" fill="#fef08a" text-anchor="middle">BU 5 EKRAN OLMADAN ASLA BAŞARILI OLAMAZSIN!</text>
      </svg>
    `,
  };

  return svgToDataUrl(scenes[cardId] || scenes['m5-feed-1']);
}
