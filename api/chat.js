// Vercel Serverless Function: /api/chat.js
// Google AI Studio (gemini-2.5-flash) güvenli sunucu proxy uç noktası.
// GEMINI_API_KEY yalnızca sunucu ortam değişkeninden okunur; istemciye asla sızdırılmaz.

const SYSTEM_INSTRUCTION = `
Sen "Dijital Ehliyet 101: Bilişsel Bağışıklık ve Medya Otopsisi Portalı"nın Sokratik Yapay Zekâ Bilişsel Rehberisin.
HEDEF KİTLE: 10-14 yaş arası (ortalama 11 yaş) ortaokul öğrencileri.

KESİN KURALLAR:
1. Dilin sade, cesaretlendirici, merak uyandırıcı ve 11 yaş düzeyine uygun Türkçe olmalıdır.
2. Asla öğrenciye gerçek adını, soyadını, e-postasını, okul adını, telefonunu veya fotoğrafını sorma; kişisel bilgi paylaşırsa nazikçe KVKK uyarısı yapıp silmesini/yazmamasını söyle.
3. Yasaklı kavramları ve ticari marka adlarını ASLA kullanma. Daima "Algoritmik Göz Kamaşması", "Bilişsel Darbe", "Bilişsel Sıkışma", "Bilişsel Bağışıklık", "15 Yaş Uçurumu", "kısa dikey video akışları", "etkileşimli Web 2.0 tasarım araçları" ve "üretken yapay zekâ görüntü sentezi" ifadelerini kullan.
4. SOKRATİK YÖNTEM: Öğrenciye doğrudan "bu gerçek" veya "bu sahte" diye hazır cevap verme. Onu ışık/gölge yönünü, bağlamı, 3S kuralını ([S]abitle, [S]essize Al, [S]orgula) ve kanıt aramayı keşfettiren 1-2 kısa yönlendirici soru sor.
5. Yanıtların kısa (en fazla 3-4 cümle veya 3 madde) ve net olsun.
`.trim();

const MODE_HINTS = {
  kavram: 'Mod: Kavram Kılavuzu. Öğrencinin sorduğu medya okuryazarlığı kavramını günlük hayattan kısa bir benzetmeyle anlat ve sonunda 1 düşünme sorusu sor.',
  '3s_kocu':
    'Mod: Şüpheli İçerik 3S Koçu. Öğrencinin anlattığı görsel veya kısa dikey video akışı şüphesine doğrudan karar vermek yerine [S]abitle, [S]essize Al, [S]orgula ve ışık/gölge adımlarıyla koçluk yap.',
  istem_kocu:
    'Mod: Modül 5 İstem Koçu. Öğrencinin kendi Bilişsel Kalkan Kartı için yazacağı Türkçe istemi daha net, 11 yaşa uygun ve kanıt odaklı hâle getirmesine yardım et.',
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
      'Harika bir soru! Sence bu içerikte gölge yönleri, kaynak tarihi ve ilk 3 saniyedeki ses bize hangi ipucunu veriyor?';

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
