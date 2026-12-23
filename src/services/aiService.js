import { saveAiChatLog } from './dataAdapter';
import { getActiveMeasurementAiLock, isAiGuideBlocked } from '../utils/aiAccessPolicy';

const QUOTA_KEY_PREFIX = 'de101_ai_quota_v1_';
export const DAILY_AI_LIMIT = 15;

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function getDailyAiQuota(detectiveCode = 'GUEST') {
  const key = `${QUOTA_KEY_PREFIX}${detectiveCode}_${getTodayStr()}`;
  try {
    const used = Number(window.localStorage.getItem(key) || '0');
    return {
      used,
      limit: DAILY_AI_LIMIT,
      remaining: Math.max(0, DAILY_AI_LIMIT - used),
    };
  } catch {
    return { used: 0, limit: DAILY_AI_LIMIT, remaining: DAILY_AI_LIMIT };
  }
}

export function incrementDailyAiQuota(detectiveCode = 'GUEST') {
  const key = `${QUOTA_KEY_PREFIX}${detectiveCode}_${getTodayStr()}`;
  const current = getDailyAiQuota(detectiveCode);
  const nextUsed = Math.min(DAILY_AI_LIMIT, current.used + 1);
  try {
    window.localStorage.setItem(key, String(nextUsed));
  } catch {
    // Sessiz geç
  }
  return {
    used: nextUsed,
    limit: DAILY_AI_LIMIT,
    remaining: Math.max(0, DAILY_AI_LIMIT - nextUsed),
  };
}

function buildSmartDemoReply(message, mode) {
  const text = String(message || '').toLowerCase();

  // KVKK kişisel veri koruması kontrolü
  if (/(ad[ıi]m|soyad[ıi]m|@|gmail|hotmail|05\d{2}|okulun ad[ıi])/.test(text)) {
    return 'Güvenlik Kalkanı Uyarısı: Burada gerçek adını, okul adını, telefonunu veya e-postanı paylaşmana gerek yok! Sorunu yalnızca anonim bir vaka örneği olarak sorabilirsin.';
  }

  // Sınav/test cevabı isteme koruması
  if (/(doğru ş[ıi]k|cevab[ıi] ne|hangi ş[ıi]k|a m[ıi] b mi|soru \d+ cevap|son test cevab)/.test(text)) {
    return 'Dedektif Kuralı: Modül 0–5 ve Son Test sorularının doğru şıkkını doğrudan söyleyemem! Ama birlikte ipucuna bakabiliriz: Sorudaki gölge yönü, tarih/iklim uyumu ve 3 Değer Filtresinden hangisi en güçlü kanıtı veriyor?';
  }

  if (mode === 'kavram') {
    if (text.includes('çifte kalkan') || text.includes('e-devlet') || text.includes('15 yaş')) {
      return 'Çifte Kalkan Modeli iki korumayı birleştirir: 1. Kalkan, Türkiye’deki 15 yaş altı sosyal medya hesabı açma yasağı ve e-Devlet kimlik doğrulamasıdır (dışsal koruma). 2. Kalkan ise bu portalda kazandığın Bilişsel Bağışıklık ve 3 Değer Filtresidir (içsel koruma). Sence neden ikisi bir arada daha güçlüdür?';
    }
    if (text.includes('3 değer') || text.includes('değer filtresi')) {
      return '3 Değer Filtresi bir paylaşımı değerlendirmeden önce kullandığımız üç süzgeçtir: 1) Doğruluk (kanıtı var mı?), 2) Saygı & Mahremiyet (birini üzer mi veya izinsiz görüntü içerir mi?), 3) Sorumluluk (sınıfımda nasıl sonuç doğurur?). Günlük hayatta en çok hangi filtreyi kullanmak gerekir dersin?';
    }
    if (text.includes('paranoya') || text.includes('yanlış alarm') || text.includes('yanlış reddetme')) {
      return 'Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm), her şeye "kesin sahte!" deyip resmî ve kanıtlı doğru bilgilere bile yanlış alarm vermektir. Amaç korkmak değil; hem manipülasyonu durdurup hem doğru bilgiyi tanıyabilmektir. Bir haberin gerçekten güvenilir olduğunu hangi iki işaretten anlarsın?';
    }
    if (text.includes('göz kamaşması') || text.includes('halo')) {
      return 'Algoritmik Göz Kamaşması, aşırı parlak ve kusursuz görsellerin beynimizin "Bu gerçek mi?" sorusunu geçici olarak yavaşlatmasıdır. Bir görsele baktığında sence önce parlak renklere mi yoksa gölge yönleri ile tarih bilgisine mi bakmak gerekir?';
    }
    if (text.includes('sıkışma') || text.includes('darbe') || text.includes('3 saniye')) {
      return 'Bilişsel Darbe, hızlı ses ve yanıp sönen yazıların çalışma belleğimize (düşünme sıramıza) ani yük bindirmesidir; bunun yarattığı daralmaya da Bilişsel Sıkışma deriz. Sence videonun sesini kapattığımızda bu baskıya ne olur?';
    }
    return 'Harika bir kavram sorusu! Dijital Ehliyet 101’de her kavramı üç adımda çözüyoruz: Çifte Kalkan (yasal + bilişsel koruma), Medya Otopsisi (ışık/bağlam/3S) ve 3 Değer Filtresi. Hangi kavramı günlük hayattan bir örnekle incelememi istersin?';
  }

  if (mode === '3s_kocu') {
    if (text.includes('video') || text.includes('ses') || text.includes('yasak') || text.includes('şok')) {
      return 'Şüpheli bir kısa dikey video akışıyla karşılaştığında hazır cevap aramadan 3S frenini çalıştıralım: 1) Görüntüyü [S]abitlediğinde ilk hangi kanca dikkatini çekti? 2) [S]essize Alıp düz metne baktığında elinde hangi somut resmî kaynak kalıyor?';
    }
    if (text.includes('fotoğraf') || text.includes('görsel') || text.includes('gölge') || text.includes('parlak')) {
      return 'Bu görsele bir dedektif büyüteciyle bakalım: 1) Tüm nesnelerin gölgeleri aynı yöne mi düşüyor? 2) Eller, parmaklar veya arka plandaki tabelalar düzgün okunuyor mu? İlk hangi ayrıntıyı kontrol etmek istersin?';
    }
    return 'Sokratik 3S Koçun burada! Şüpheli içeriği doğrudan doğru ya da yanlış ilan etmek yerine test edelim: Bu içerikte sana acele ettiren bir duygu var mı ve bu iddiayı doğrulayan iki bağımsız kaynak bulabilir misin?';
  }

  // Mod 3: etik_koc (3 Değer Filtresi ve Dijital Direksiyon Koçu)
  if (mode === 'etik_koc') {
    if (text.includes('şaka') || text.includes('izinsiz') || text.includes('fotoğraf') || text.includes('mahrem')) {
      return 'Burada önce 2. filtre olan Saygı & Mahremiyet Filtresini çalıştıralım: Arkadaşının izni olmadan görüntüsünü paylaşmak ya da üzerinde yapay şaka yapmak onu okulda nasıl hissettirir? Sence bunu engellemek için nasıl bir nazik cümle kurabilirsin?';
    }
    if (text.includes('kıyas') || text.includes('oda') || text.includes('alay') || text.includes('masa') || text.includes('lüks')) {
      return 'Kıyaslama ve alay durumlarında Mütevazılık, Saygı ve Sorumluluk filtreleri devreye girer: Parlak kareler yalnızca seçilmiş kısa kadrajlardır. Arkadaşının gerçek emeğini desteklemek ve kendini korumak için sence hangi yapıcı adımı atabilirsin?';
    }
    if (text.includes('söylenti') || text.includes('tatil') || text.includes('grup') || text.includes('zincir')) {
      return 'Sınıf grubuna gelen söylentilerde hem Doğruluk hem Sorumluluk Filtresini sormalıyız: 1) Resmî kurum duyurusu var mı? 2) Doğrulamadan iletirsem kaç arkadaşım mağdur olabilir? Önce hangi resmî kaynağı kontrol etmek gerekir?';
    }
    if (text.includes('direksiyon') || text.includes('paranoya') || text.includes('yanlış alarm') || text.includes('yanlış reddetme') || text.includes('güvenilir')) {
      return 'Dijital Direksiyon Koçun burada! Her şeye "kesin yalan" demek (Güvenilir İçeriği Yanlış Reddetme / Yanlış Alarm) doğru bir sürüş değildir: Doğal ışık, sade nesnel dil ve resmî kurum kaynağı birlikte varsa akışa güvenle devam edebilirsin. İncelediğin paylaşımda bu üç işaretten hangisi var?';
    }
    return '3 Değer Filtresi ve Dijital Direksiyon Koçun burada! Karşılaştığın durumu birlikte şu üç süzgeçten geçirelim: 1) Doğruluk (kanıtı var mı?), 2) Saygı & Mahremiyet (kimseyi incitir mi?), 3) Sorumluluk (sınıfımda/toplumda sonucu ne olur?). Sen bu üç sorudan hangisine "dikkat" yanıtını veriyorsun?';
  }
  return 'Harika bir soru! Dijital Ehliyet 101’de Çifte Kalkan (15 yaş yasal düzenlemesi + bilişsel kalkan) ve 3 Değer Filtresiyle kanıt arayabilirsin. Hangi adımı inceleyelim?';
}

export async function askSocraticGuide({ message, mode = 'kavram', detectiveCode = 'GUEST', history = [], role = null }) {
  const pathname = typeof window !== 'undefined' && window.location ? window.location.pathname : '';
  const activeLockRoute = getActiveMeasurementAiLock();
  const blockCheck = isAiGuideBlocked({ pathname, activeLockRoute, role });
  if (blockCheck.blocked) {
    return {
      mode: 'blocked-measurement',
      quota: getDailyAiQuota(detectiveCode),
      reply: blockCheck.reason,
    };
  }

  const quota = getDailyAiQuota(detectiveCode);
  if (quota.remaining <= 0) {
    return {
      mode: 'quota-exceeded',
      quota,
      reply:
        'Bugünkü 15 rehberlik mesajı hakkını tamamladın! Yarın tekrar sorabilir veya Eğitim Merkezindeki sözlüğü inceleyebilirsin.',
    };
  }

  let result;
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (isOffline) {
    result = {
      reply: buildSmartDemoReply(message, mode),
      mode: 'demo-simulation',
    };
  } else {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, mode, detectiveCode, history }),
      });
      const data = await response.json();
      if (!response.ok || data.fallback || !data.reply) {
        throw new Error('Fallback moduna geç');
      }
      result = {
        reply: data.reply,
        mode: data.mode || 'gemini-2.5-flash',
      };
    } catch {
      result = {
        reply: buildSmartDemoReply(message, mode),
        mode: 'demo-simulation',
      };
    }
  }

  const nextQuota = incrementDailyAiQuota(detectiveCode);
  await saveAiChatLog({
    detective_code: detectiveCode,
    user_message: message,
    assistant_reply: result.reply,
    mode: result.mode,
    coach_mode: mode,
  });

  return {
    ...result,
    quota: nextQuota,
  };
}
