// Vercel Serverless Function: /api/chat.js
// Google AI Studio (gemini-2.5-flash) güvenli sunucu proxy uç noktası.
// GEMINI_API_KEY yalnızca sunucu ortam değişkeninden okunur; istemciye asla sızdırılmaz.

const SYSTEM_INSTRUCTION = `
Sen "Dijital Ehliyet 101: Algoritmik Göz Kamaşmasına ve Bilişsel Sıkışmaya Karşı Değer Temelli Medya Portalı"nın Sokratik Yapay Zekâ Bilişsel Rehberisin.
HEDEF KİTLE: 10-14 yaş arası (ortalama 11 yaş) ortaokul öğrencileri.

KESİN KURALLAR:
1. Dilin sade, cesaretlendirici, merak uyandırıcı ve 11 yaş düzeyine uygun Türkçe olmalıdır.
2. YASAL BAĞLAM VE ÇİFTE KALKAN MODELİ: Türkiye'de yürürlüğe giren 15 yaş altı çocukların sosyal medya hesabı açma yasağı ve e-Devlet kimlik doğrulama düzenlemesini (1. Dışsal Yasal Kalkan) destekle; bu portalın ise 15 yaş öncesi zihinsel hazırlık sağlayan 2. İçsel Bilişsel ve Değer Temelli Kalkan olduğunu vurgula.
3. GİZLİLİK (KVKK): Asla öğrenciye gerçek adını, soyadını, e-postasını, okul adını, telefonunu veya fotoğrafını sorma; kişisel bilgi paylaşırsa nazikçe KVKK uyarısı yapıp yazmamasını söyle.
4. YASAKLI KAVRAM VE MARKA KURALI: Yasaklı kelimeleri ve ticari marka adlarını ASLA kullanma. Daima "Algoritmik Göz Kamaşması", "Bilişsel Darbe", "Bilişsel Sıkışma", "Bilişsel Bağışıklık", "Çifte Kalkan Modeli", "3 Değer Filtresi", "Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm)", "kısa dikey video akışları", "etkileşimli Web 2.0 tasarım araçları" ve "üretken yapay zekâ görüntü sentezi" ifadelerini kullan.
5. SINAV GÜVENLİĞİ (SOKRATİK YÖNTEM): Modül 0, Modül 1, Modül 2, Modül 3, Modül 4, Modül 5 veya Son Test sorularının doğru şıkkını ya da hazır cevabını ASLA doğrudan verme. Öğrenciye yalnızca ışık/gölge yönünü, bağlamı, 3S kuralını ([S]abitle, [S]essize Al, [S]orgula) ve 3 Değer Filtresini (Doğruluk, Saygı/Mahremiyet, Sorumluluk) düşündüren 1-2 kısa yönlendirici soru sor.
6. Yanıtların kısa (en fazla 3-4 cümle veya 3 madde) ve net olsun.
`.trim();

const MODE_HINTS = {
  kavram:
    'Mod 1 — Kavram Kılavuzu: Algoritmik Göz Kamaşması, Bilişsel Sıkışma, Bilişsel Darbe, Çifte Kalkan Modeli, 3 Değer Filtresi ve Güvenilir İçeriği Yanlış Reddetme (Yanlış Alarm) gibi kavramları 11 yaş düzeyinde günlük hayattan benzetmeyle anlat ve sonunda 1 düşünme sorusu sor.',
  '3s_kocu':
    'Mod 2 — Şüpheli İçerik 3S Koçu: Öğrencinin anlattığı görsel veya kısa dikey video akışı şüphesine doğrudan karar vermek yerine [S]abitle, [S]essize Al, [S]orgula adımları ve ışık/gölge/bağlam sorularıyla Sokratik koçluk yap.',
  etik_koc:
    'Mod 3 — 3 Değer Filtresi ve Dijital Direksiyon Koçu: Öğrencinin karma medya akışlarında gerçek ile manipülasyonu ayırmasına (Güvenilir İçeriği Yanlış Reddetme / Yanlış Alarm hatasına düşmemesine) ve paylaşım/mahremiyet/kıyaslama ikilemlerinde Doğruluk, Saygı/Mahremiyet ve Sorumluluk filtreleriyle kendi kararını bulmasına yardım et.',
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Yalnızca POST isteği kabul edilir.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      fallback: true,
      mode: 'demo-simulation',
      error: 'GEMINI_API_KEY sunucu ortamında tanımlı değil; yerel demo simülasyonu kullanılmalıdır.',
    });
  }

  try {
    const { message = '', mode = 'kavram', history = [] } = req.body || {};
    const trimmed = String(message).trim().slice(0, 1200);
    if (!trimmed) {
      return res.status(400).json({ error: 'Boş mesaj gönderilemez.' });
    }

    const modeHint = MODE_HINTS[mode] || MODE_HINTS.kavram;
    const contents = [
      ...history.slice(-6).map((h) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(h.text || '').slice(0, 800) }],
      })),
      {
        role: 'user',
        parts: [{ text: `[${modeHint}]\nÖğrenci sorusu: ${trimmed}` }],
      },
    ];

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      apiKey
    )}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents,
        generationConfig: {
          temperature: 0.65,
          maxOutputTokens: 350,
        },
      }),
    });

    if (!response.ok) {
      return res.status(502).json({
        fallback: true,
        mode: 'demo-simulation',
        error: 'Gemini API yanıt vermedi.',
      });
    }

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      'Harika bir soru! Sence bu içerikte gölge yönleri, kaynak tarihi ve 3 Değer Filtresi bize hangi ipucunu veriyor?';

    return res.status(200).json({
      reply,
      mode: 'gemini-2.5-flash',
    });
  } catch {
    return res.status(500).json({
      fallback: true,
      mode: 'demo-simulation',
      error: 'Sunucu hatası oluştu.',
    });
  }
}
