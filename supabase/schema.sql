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
  avatar_gender TEXT NOT NULL DEFAULT 'kiz' CHECK (avatar_gender IN ('kiz', 'erkek')),
  consent_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  xp INTEGER NOT NULL DEFAULT 0,
  rank_title TEXT NOT NULL DEFAULT 'Ekran Yolcusu',
  badges JSONB NOT NULL DEFAULT '[]'::jsonb,
  completed_modules JSONB NOT NULL DEFAULT '[]'::jsonb,
  module5_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
  glare_profile JSONB NOT NULL DEFAULT '{"gorselSuphe": 25, "baglamKontrolu": 25, "ucSaniyeFreni": 25, "kanitUretimi": 25}'::jsonb,
  baseline_profile JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Mevcut veritabanları için idempotent sütun eklemesi
ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS baseline_profile JSONB NOT NULL DEFAULT '{}'::jsonb;

ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS avatar_gender TEXT NOT NULL DEFAULT 'kiz'
  CHECK (avatar_gender IN ('kiz', 'erkek'));

-- 2. Ön Test, Son Test ve Göreceli Yoksunluk Likert Ölçeği Sonuçları
CREATE TABLE IF NOT EXISTS public.assessment_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detective_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  test_type TEXT NOT NULL CHECK (test_type IN ('on_test', 'son_test', 'likert_olcek', 'likert_son')),
  total_score NUMERIC(6, 2) NOT NULL DEFAULT 0,
  max_score NUMERIC(6, 2) NOT NULL DEFAULT 100,
  subscores JSONB NOT NULL DEFAULT '{}'::jsonb,
  answers JSONB NOT NULL DEFAULT '{}'::jsonb,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Modül İçi Etkileşim Kayıtları (Modül 1-4 Otopsi Eylemleri ve Modül 5 Dijital Direksiyon Final Sınavı)
CREATE TABLE IF NOT EXISTS public.module_interactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  detective_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  module_no INTEGER CHECK (module_no BETWEEN 0 AND 5),
  item_id TEXT,
  interaction_type TEXT NOT NULL,
  score INTEGER NOT NULL DEFAULT 0,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- V2 Mimarisinde eski öğrenci kart oluşturma / onay akışı kaldırılmıştır;
-- Modül 5 etkileşimleri module_interactions (module_no = 5) ve driving_ethics_logs içinde tutulur.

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
  feed_total_manipulative INTEGER NOT NULL DEFAULT 8,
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
CREATE INDEX IF NOT EXISTS idx_driving_ethics_detective ON public.driving_ethics_logs(detective_code);

-- Satır Düzeyinde Güvenlik (RLS)
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.module_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prompt_logbook ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_chat_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.driving_ethics_logs ENABLE ROW LEVEL SECURITY;

-- Anonim portal akışı için kontrollü RLS politikaları
CREATE POLICY "Anonim öğrenci profili okuma" ON public.students FOR SELECT USING (true);
CREATE POLICY "Anonim öğrenci profili ekleme" ON public.students FOR INSERT WITH CHECK (consent_confirmed = true);
CREATE POLICY "Anonim öğrenci ilerleme güncelleme" ON public.students FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Ölçüm sonuçları okuma" ON public.assessment_results FOR SELECT USING (true);
CREATE POLICY "Ölçüm sonuçları ekleme" ON public.assessment_results FOR INSERT WITH CHECK (true);

CREATE POLICY "Modül etkileşimleri okuma" ON public.module_interactions FOR SELECT USING (true);
CREATE POLICY "Modül etkileşimleri ekleme" ON public.module_interactions FOR INSERT WITH CHECK (true);

CREATE POLICY "İstem günlüğü herkese açık okuma" ON public.prompt_logbook FOR SELECT USING (true);

CREATE POLICY "AI sohbet günlüğü okuma" ON public.ai_chat_logs FOR SELECT USING (true);
CREATE POLICY "AI sohbet günlüğü ekleme" ON public.ai_chat_logs FOR INSERT WITH CHECK (true);

CREATE POLICY "Dijital direksiyon logları okuma" ON public.driving_ethics_logs FOR SELECT USING (true);
CREATE POLICY "Dijital direksiyon logları ekleme" ON public.driving_ethics_logs FOR INSERT WITH CHECK (true);

-- 8. Küresel Portal Ayarları (Modül Kilitleri, Davet Kodları, Kontrol Telafi Açılışı)
CREATE TABLE IF NOT EXISTS public.portal_settings (
  id TEXT PRIMARY KEY DEFAULT 'global',
  invite_code_deney TEXT NOT NULL DEFAULT 'DENEY2027',
  invite_code_kontrol TEXT NOT NULL DEFAULT 'KONTROL2027',
  unlock_control_after_post_test BOOLEAN NOT NULL DEFAULT FALSE,
  module_locks JSONB NOT NULL DEFAULT '{"modul-1": true, "modul-2": true, "modul-3": true, "modul-4": true, "modul-5": true, "son-test": true}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.portal_settings (id) VALUES ('global') ON CONFLICT (id) DO NOTHING;

-- 9. Faz 7 SPSS Ön/Son Test & Göreli Yoksunluk Likert Bataryası
CREATE TABLE IF NOT EXISTS public.phase7_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_code TEXT NOT NULL REFERENCES public.students(detective_code) ON DELETE CASCADE,
  group_name TEXT NOT NULL,
  grade INTEGER NOT NULL CHECK (grade IN (6, 7, 8)),
  assessment_type TEXT NOT NULL CHECK (assessment_type IN ('pre', 'post')),
  dim1_score INTEGER NOT NULL DEFAULT 0,
  dim2_score INTEGER NOT NULL DEFAULT 0,
  dim3_score INTEGER NOT NULL DEFAULT 0,
  dim4_score INTEGER NOT NULL DEFAULT 0,
  total_cognitive_score INTEGER NOT NULL DEFAULT 0,
  avg_reaction_time_ms INTEGER NOT NULL DEFAULT 0,
  likert_raw_items JSONB NOT NULL DEFAULT '{}'::jsonb,
  likert_scored_items JSONB NOT NULL DEFAULT '{}'::jsonb,
  deprivation_total INTEGER NOT NULL DEFAULT 0,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  item_answers JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Modül 5: Dijital Direksiyon Sınav Sonuçları (Öğrenci Başına Tek Güncel Satır / Upsert)
CREATE TABLE IF NOT EXISTS public.module5_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_code TEXT NOT NULL UNIQUE REFERENCES public.students(detective_code) ON DELETE CASCADE,
  group_name TEXT NOT NULL,
  grade INTEGER NOT NULL CHECK (grade IN (6, 7, 8)),
  first_attempt_score NUMERIC(6, 2) NOT NULL DEFAULT 0,
  final_score NUMERIC(6, 2) NOT NULL DEFAULT 0,
  attempt_count INTEGER NOT NULL DEFAULT 1,
  impulse_trap_clicks INTEGER NOT NULL DEFAULT 0,
  feed_total_manipulative INTEGER NOT NULL DEFAULT 8,
  feed_total_real INTEGER NOT NULL DEFAULT 2,
  feed_true_positive INTEGER NOT NULL DEFAULT 0,
  feed_false_positive INTEGER NOT NULL DEFAULT 0,
  false_alarm_count INTEGER NOT NULL DEFAULT 0,
  value_filter_usage JSONB NOT NULL DEFAULT '{}'::jsonb,
  d5_freeze_ms INTEGER,
  d6_freeze_ms INTEGER,
  avg_video_freeze_ms INTEGER NOT NULL DEFAULT 0,
  passed BOOLEAN NOT NULL DEFAULT FALSE,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  stop_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_phase7_student_type ON public.phase7_assessments(student_code, assessment_type);
CREATE INDEX IF NOT EXISTS idx_module5_results_student ON public.module5_results(student_code);

ALTER TABLE public.portal_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.phase7_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.module5_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Portal ayarları okuma" ON public.portal_settings FOR SELECT USING (true);
CREATE POLICY "Portal ayarları güncelleme" ON public.portal_settings FOR ALL USING (true) WITH CHECK (true);

CREATE POLICY "Faz 7 ölçüm okuma" ON public.phase7_assessments FOR SELECT USING (true);
CREATE POLICY "Faz 7 ölçüm ekleme" ON public.phase7_assessments FOR INSERT WITH CHECK (true);

CREATE POLICY "Modül 5 sonuç okuma" ON public.module5_results FOR SELECT USING (true);
CREATE POLICY "Modül 5 sonuç yazma" ON public.module5_results FOR ALL USING (true) WITH CHECK (true);
