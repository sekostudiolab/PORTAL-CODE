// /api/chat sunucu uç noktası istemcisi ve çevrimdışı Sokratik rehber yedeği (Faz 4'te tam bağlanacaktır)

export async function askSocraticGuide({ message, detectiveCode }) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, detectiveCode }),
    });
    if (!response.ok) {
      throw new Error('Sunucu yanıt vermedi');
    }
    const data = await response.json();
    return {
      reply: data.reply,
      mode: data.mode || 'cloud',
    };
  } catch {
    return {
      mode: 'offline-fallback',
      reply:
        'Şu anda çevrimdışı Sokratik Rehber Modu çalışıyor. Bir içeriği incelerken kendine şu üç soruyu sor: 1) Işık ve gölgeler tek yönde mi? 2) Bu görselin gerçek tarihi ve mekânı nerede? 3) İlk 3 saniyedeki ses/yazı bana acele mi ettiriyor?',
    };
  }
}
