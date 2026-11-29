import { saveAiChatLog } from './dataAdapter';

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

  if (mode === 'kavram') {
    if (text.includes('göz kamaşması') || text.includes('halo')) {
      return 'Algoritmik Göz Kamaşması, aşırı parlak ve kusursuz görsellerin beynimizin "Bu gerçek mi?" sorusunu geçici olarak yavaşlatmasıdır. Bir görsele baktığında sence önce parlak renklere mi yoksa gölge yönleri ile tarih bilgisine mi bakmak gerekir?';
    }
    if (text.includes('sıkışma') || text.includes('darbe') || text.includes('3 saniye')) {
      return 'Bilişsel Darbe, hızlı ses ve yanıp sönen yazıların çalışma belleğimize (düşünme sıramıza) ani yük bindirmesidir; bunun yarattığı daralmaya da Bilişsel Sıkışma deriz. Sence videonun sesini kapattığımızda bu baskıya ne olur?';
    }
    if (text.includes('15 yaş') || text.includes('uçurum')) {
      return '15 Yaş Uçurumu, hiç yüzme pratiği yapmadan bir anda derin denize girmek gibidir: yasaklar pratik kazandırmaz ama Bilişsel Bağışıklık seni erkenden güçlendirir. Sence küçük sahte örnekleri incelemek günlük hayatta sana nasıl yardım eder?';
    }
    return 'Harika bir kavram sorusu! Her medya içeriğini üç parçaya ayırarak düşünebiliriz: Işık/gölge fiziği, bağlam (yer ve tarih) ve duygusal baskı. Sence şu an incelediğin konuda bu üç parçadan hangisi seni en çok düşündürüyor?';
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

  // istem_kocu
  if (text.includes('istem') || text.includes('kart') || text.includes('modül 5') || text.includes('soru')) {
    return 'Modül 5 İstem Koçu Önerisi: Güçlü bir Türkçe istemde şu 3 parçayı birleştir: 1) Hedef yaş (11 yaş düzeyi), 2) Yakalanacak tuzak (ör. zıt gölge veya 3 saniye kancası), 3) Öğrencinin çözeceği 3 şıklı soru ve kanıt notu. İstersen istem taslağını buraya yaz, birlikte güçlendirelim!';
  }
  return 'Harika! Bilişsel Kalkan Kartı için istemini yazarken kendi kendine şu soruyu sor: "Arkadaşım bu kartı 30 saniyede çözdüğünde hangi somut kanıt ipucunu öğrenecek?" Taslağını paylaşırsan birlikte düzenleyebiliriz.';
}

export async function askSocraticGuide({ message, mode = 'kavram', detectiveCode = 'GUEST', history = [] }) {
  const quota = getDailyAiQuota(detectiveCode);
  if (quota.remaining <= 0) {
    return {
      mode: 'quota-exceeded',
      quota,
      reply:
        'Bugünkü 15 rehberlik mesajı hakkını tamamladın! Yarın tekrar sorabilir veya Eğitim Merkezindeki 14 kavramlık sözlüğü inceleyebilirsin.',
    };
  }

  let result;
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
