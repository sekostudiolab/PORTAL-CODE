-- Dijital Ehliyet 101: Bilişsel Bağışıklık ve Medya Otopsisi Portalı
-- Supabase PostgreSQL Kurulum Şeması ve KVKK Uyumlu Anonim RLS Politikaları
-- ÖNEMLİ: Kişisel veri (ad, soyad, e-posta, telefon, profil fotoğrafı, okul adı) sütunu KESİNLİKLE içermez.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Anonim Öğrenci ve Rol Profilleri
CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detective_code TEXT NOT NULL UNIQUE,
  pin_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('deney', 'kontrol', 'admin', 'jury_demo', 'guest')),
  grade INTEGER NOT NULL CHECK (grade IN (6, 7, 8)),
  group_type TEXT NOT NULL CHECK (group_type IN ('deney', 'kontrol', 'admin', 'demo')),
  consent_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  xp INTEGER NOT NULL DEFAULT 0,
  rank_title TEXT NOT NULL DEFAULT 'Çırak Gözlemci',
  badges JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_modules JSONB NOT NULL DEFAULT '[]'::jsonb,
  glare_profile JSONB NOT NULL DEFAULT '{"gorselSuphe": 25, "baglamKontrolu": 25, "ucSaniyeFreni": 25, "kanitUretimi": 25}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Ön Test, Son Test ve Bilişsel Bağışıklık Ölçek Sonuçları
CREATE TABLE IF NOT EXISTS public.assessment_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detective_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  test_type TEXT NOT NULL CHECK (test_type IN ('on_test', 'son_test', 'likert_olcek')),
  total_score NUMERIC(6, 2) NOT NULL DEFAULT 0,
  max_score NUMERIC(6, 2) NOT NULL DEFAULT 100,
  subscores JSONB NOT NULL DEFAULT '{}'::jsonb,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Modül İçi Etkileşim Kayıtları (Otopsi Tıklamaları, 3S Frenleri vb.)
CREATE TABLE IF NOT EXISTS public.module_interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detective_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  interaction_type TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Modül 5: Öğrenci Bilişsel Kalkan Doğrulama Kartları (Vibe Card Vitrin)
CREATE TABLE IF NOT EXISTS public.vibe_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detective_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  title TEXT NOT NULL,
  target_trap TEXT NOT NULL,
  verification_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  prompt_used TEXT NOT NULL,
  values_tag TEXT NOT NULL DEFAULT 'Dürüstlük',
  approved_for_showcase BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Geliştirici Öğrenci İstem Günlüğü (Prompt Logbook)
CREATE TABLE IF NOT EXISTS public.prompt_logbook (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  log_date DATE NOT NULL,
  student_slot TEXT NOT NULL CHECK (student_slot IN ('Öğrenci 1', 'Öğrenci 2', 'Öğrenci 3')),
  category TEXT NOT NULL CHECK (category IN ('Vibe Coding', 'Web 2.0', 'Bilimsel Tasarım')),
  title TEXT NOT NULL,
  goal TEXT NOT NULL,
  prompt_text TEXT NOT NULL,
  student_review_note TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Yapay Zekâ Rehber Sohbet Günlükleri (Tamamen Anonim)
CREATE TABLE IF NOT EXISTS public.ai_chat_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detective_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  user_message TEXT NOT NULL,
  assistant_reply TEXT NOT NULL,
  mode TEXT NOT NULL DEFAULT 'cloud',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Modül 5: Dijital Direksiyon ve Etik Karar Simülasyonu (Model 2C) Logları
CREATE TABLE IF NOT EXISTS public.driving_ethics_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES public.students(id) ON DELETE SET NULL,
  detective_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  feed_true_positive INTEGER NOT NULL DEFAULT 0,
  feed_false_positive INTEGER NOT NULL DEFAULT 0,
  feed_total_manipulative INTEGER NOT NULL DEFAULT 4,
  feed_total_real INTEGER NOT NULL DEFAULT 2,
  feed_reaction_time_ms INTEGER NOT NULL DEFAULT 0,
  ethics_decision_score NUMERIC(6, 2) NOT NULL DEFAULT 0,
  value_filter_usage INTEGER NOT NULL DEFAULT 0,
  passed BOOLEAN NOT NULL DEFAULT FALSE,
  details_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- İndeksler
CREATE INDEX IF NOT EXISTS idx_students_detective_code ON public.students(detective_code);
CREATE INDEX IF NOT EXISTS idx_assessment_detective_test ON public.assessment_results(detective_code, test_type);
CREATE INDEX IF NOT EXISTS idx_interactions_detective_module ON public.module_interactions(detective_code, module_id);
CREATE INDEX IF NOT EXISTS idx_vibe_cards_detective ON public.vibe_cards(detective_code);
CREATE INDEX IF NOT EXISTS idx_driving_ethics_detective ON public.driving_ethics_logs(detective_code);

-- Satır Düzeyinde Güvenlik (RLS)
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.module_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vibe_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prompt_logbook ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_chat_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.driving_ethics_logs ENABLE ROW LEVEL SECURITY;

-- Anonim portal akışı için kontrollü RLS politikaları
CREATE POLICY "Anonim öğrenci profili okuma" ON public.students FOR SELECT USING (true);
CREATE POLICY "Anonim öğrenci profili ekleme" ON public.students FOR INSERT WITH CHECK (consent_confirmed = true);
CREATE POLICY "Anonim öğrenci ilerleme güncelleme" ON public.students FOR UPDATE USING (true);

CREATE POLICY "Ölçüm sonuçları okuma" ON public.assessment_results FOR SELECT USING (true);
CREATE POLICY "Ölçüm sonuçları ekleme" ON public.assessment_results FOR INSERT WITH CHECK (true);

CREATE POLICY "Modül etkileşimleri okuma" ON public.module_interactions FOR SELECT USING (true);
CREATE POLICY "Modül etkileşimleri ekleme" ON public.module_interactions FOR INSERT WITH CHECK (true);

CREATE POLICY "Doğrulama kartları okuma" ON public.vibe_cards FOR SELECT USING (true);
CREATE POLICY "Doğrulama kartları ekleme" ON public.vibe_cards FOR INSERT WITH CHECK (true);

CREATE POLICY "İstem günlüğü herkese açık okuma" ON public.prompt_logbook FOR SELECT USING (true);

CREATE POLICY "AI sohbet günlüğü okuma" ON public.ai_chat_logs FOR SELECT USING (true);
CREATE POLICY "AI sohbet günlüğü ekleme" ON public.ai_chat_logs FOR INSERT WITH CHECK (true);

CREATE POLICY "Dijital direksiyon logları okuma" ON public.driving_ethics_logs FOR SELECT USING (true);
CREATE POLICY "Dijital direksiyon logları ekleme" ON public.driving_ethics_logs FOR INSERT WITH CHECK (true);
