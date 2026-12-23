// SPSS / Jamovi / Excel uyumlu UTF-8 BOM bilimsel CSV dışa aktarıcılar
import { DEPRIVATION_LIKERT_ITEMS, parseValidLikertValue, scoreDeprivationLikert } from '../data/assessmentData.js';
import { isJuryDemoSession } from './dataAdapter.js';

const EXCLUDED_SYSTEM_CODES = new Set(['DK-JURI', 'ADMIN01', 'DK-A001']);

function assertCanExportCsv(options = {}) {
  if (isJuryDemoSession(options)) {
    throw new Error('Jüri Demo modu salt-okunurdur; gerçek CSV dışa aktarımı engellenmiştir.');
  }
}

function isDemoOrSystemRow(row = {}, studentMap = null) {
  if (!row) return true;
  if (row.is_demo) return true;
  const code = row.detective_code || row.student_code || '';
  if (EXCLUDED_SYSTEM_CODES.has(code)) return true;
  if (studentMap && code && studentMap.has(code)) {
    const st = studentMap.get(code);
    if (st?.is_demo || st?.group_type === 'demo' || st?.group_type === 'admin') return true;
  }
  return false;
}

function getResearchStudents(students = [], includeDemo = false) {
  return students.filter((s) => {
    if (s.group_type !== 'deney' && s.group_type !== 'kontrol') return false;
    if (!includeDemo && isDemoOrSystemRow(s)) return false;
    return true;
  });
}

// CSV-02: Excel / elektronik tablo formül enjeksiyonu koruması (=, +, -, @ önek kaçışı)
export function sanitizeCsvCell(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number') {
    return Number.isFinite(val) ? String(val) : '';
  }
  const str = String(val);
  if (str === '') return '';
  // Saf sayısal değerleri (ör. -2 veya -3.5) bozma
  if (/^-?\d+(\.\d+)?$/.test(str)) {
    return str;
  }
  // CSV-02: Excel/Calc formül enjeksiyonu koruması (=, +, -, @, \t, \r önek kaçışı)
  if (/^[\t\r=+\-@]/.test(str) || /^[\s]*[=+\-@]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

export function toUtf8Csv(headers, rows) {
  const escapeCell = (val) => {
    const str = sanitizeCsvCell(val);
    if (/[",\r\n;]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const headerLine = headers.map(escapeCell).join(',');
  const dataLines = rows.map((row) => row.map(escapeCell).join(','));
  return `\uFEFF${[headerLine, ...dataLines].join('\r\n')}`;
}

export function downloadCsvFile(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// 1. on_son_test_verileri.csv (12+12 madde, 100 üzerinden puan, 4 boyut ve tepki süresi ms)
export function exportPrePostCsv(
  students = [],
  assessments = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'on_test_puani_100',
    'on_modul1_tarih_cografya',
    'on_modul2_piksel_onyargisi',
    'on_modul3_3s_kancasi',
    'on_modul4_kusursuzluk',
    'on_ort_reaksiyon_ms',
    'son_test_puani_100',
    'son_modul1_tarih_cografya',
    'son_modul2_piksel_onyargisi',
    'son_modul3_3s_kancasi',
    'son_modul4_kusursuzluk',
    'son_ort_reaksiyon_ms',
    'gelisim_farki',
  ];

  const targetStudents = getResearchStudents(students, includeDemo);
  const filteredAsms = includeDemo
    ? assessments
    : assessments.filter((a) => !isDemoOrSystemRow(a, studentMap));
  const rows = targetStudents.map((st) => {
    const userAsms = filteredAsms.filter((a) => a.detective_code === st.detective_code);
    const pre = [...userAsms].reverse().find((a) => a.test_type === 'on_test');
    const post = [...userAsms].reverse().find((a) => a.test_type === 'son_test');
    const preScore = pre ? Number(pre.total_score) : '';
    const postScore = post ? Number(post.total_score) : '';
    const delta = pre && post ? postScore - preScore : '';
    const sMeta = studentMap.get(st.detective_code) || st;

    return [
      sMeta.detective_code,
      sMeta.group_type,
      sMeta.grade,
      preScore,
      pre?.subscores?.modul1 ?? pre?.subscores?.tarihCografya ?? '',
      pre?.subscores?.modul2 ?? pre?.subscores?.piksel ?? '',
      pre?.subscores?.modul3 ?? pre?.subscores?.videoSafsata ?? '',
      pre?.subscores?.modul4 ?? pre?.subscores?.kusursuzluk ?? '',
      pre?.subscores?.avg_reaction_time_ms ?? '',
      postScore,
      post?.subscores?.modul1 ?? post?.subscores?.tarihCografya ?? '',
      post?.subscores?.modul2 ?? post?.subscores?.piksel ?? '',
      post?.subscores?.modul3 ?? post?.subscores?.videoSafsata ?? '',
      post?.subscores?.modul4 ?? post?.subscores?.kusursuzluk ?? '',
      post?.subscores?.avg_reaction_time_ms ?? '',
      delta,
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('on_son_test_verileri.csv', csv);
  return csv;
}

// 2. goreceli_yoksunluk_likert.csv (8 madde Y1-Y8; Y6 ve Y8 otomatik ters çevrilmiş skor + 8-40 toplam puan)
export function exportLikertCsv(
  students = [],
  assessments = [],
  interactions = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const itemHeadersPre = DEPRIVATION_LIKERT_ITEMS.map((item) => `on_${item.id}${item.reverse ? '_ters' : ''}`);
  const itemHeadersPost = DEPRIVATION_LIKERT_ITEMS.map((item) => `son_${item.id}${item.reverse ? '_ters' : ''}`);

  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    ...itemHeadersPre,
    'on_likert_toplam_8_40',
    'on_likert_ort',
    ...itemHeadersPost,
    'son_likert_toplam_8_40',
    'son_likert_ort',
    'm4_envy_before_ort',
    'm4_envy_after_ort',
    'm4_envy_delta_ort',
  ];

  const extractScoredList = (record) => {
    if (!record) return { items: DEPRIVATION_LIKERT_ITEMS.map(() => ''), total: '', avg: '' };
    const scoredMap = record.subscores?.scored_items || {};
    const rawMap = record.answers || {};
    const hasAnswers =
      DEPRIVATION_LIKERT_ITEMS.some((it) => rawMap[it.id] !== undefined && rawMap[it.id] !== null) ||
      DEPRIVATION_LIKERT_ITEMS.some((it) => scoredMap[it.id] !== undefined && scoredMap[it.id] !== null);
    if (!hasAnswers) {
      return {
        items: DEPRIVATION_LIKERT_ITEMS.map(() => ''),
        total: record.total_score ?? '',
        avg: record.subscores?.relative_deprivation_avg ?? '',
      };
    }

    const hasScoredAll = DEPRIVATION_LIKERT_ITEMS.every(
      (item) => parseValidLikertValue(scoredMap[item.id]) !== null
    );
    if (hasScoredAll) {
      let sum = 0;
      const items = DEPRIVATION_LIKERT_ITEMS.map((item) => {
        const val = parseValidLikertValue(scoredMap[item.id]);
        sum += val;
        return val;
      });
      return {
        items,
        total: sum,
        avg: (sum / DEPRIVATION_LIKERT_ITEMS.length).toFixed(2),
      };
    }

    const scoredResult = scoreDeprivationLikert(rawMap);
    const items = DEPRIVATION_LIKERT_ITEMS.map((item) => scoredResult.scoredItems[item.id] ?? '');
    return {
      items,
      total: scoredResult.isValid ? scoredResult.total : '',
      avg: scoredResult.isValid ? scoredResult.average.toFixed(2) : '',
    };
  };

  const targetStudents = getResearchStudents(students, includeDemo);
  const filteredAsms = includeDemo ? assessments : assessments.filter((a) => !isDemoOrSystemRow(a, studentMap));
  const filteredInts = includeDemo ? interactions : interactions.filter((i) => !isDemoOrSystemRow(i, studentMap));

  const rows = targetStudents.map((st) => {
    const userAsms = filteredAsms.filter((a) => a.detective_code === st.detective_code);
    const lPre = [...userAsms].reverse().find((a) => a.test_type === 'likert_olcek');
    const lPost = [...userAsms].reverse().find((a) => a.test_type === 'likert_son');
    const preParsed = extractScoredList(lPre);
    const postParsed = extractScoredList(lPost);

    const m4Logs = filteredInts.filter(
      (i) =>
        i.detective_code === st.detective_code &&
        i.module_id === 'modul-4' &&
        (i.interaction_type === 'modul4_scratch_scene' || i.interaction_type === 'scratch_reality_completed')
    );

    const avg = (arr, keys) => {
      if (!arr.length) return '';
      const keyList = Array.isArray(keys) ? keys : [keys];
      const total = arr.reduce((sum, item) => {
        const val = keyList.map((k) => item.payload?.[k]).find((v) => v !== undefined);
        return sum + Number(val ?? 0);
      }, 0);
      return (total / arr.length).toFixed(2);
    };

    return [
      st.detective_code,
      st.group_type,
      st.grade,
      ...preParsed.items,
      preParsed.total,
      preParsed.avg,
      ...postParsed.items,
      postParsed.total,
      postParsed.avg,
      avg(m4Logs, ['pre_scratch_deprivation', 'envy_before']),
      avg(m4Logs, ['post_scratch_deprivation', 'envy_after']),
      avg(m4Logs, ['deprivation_drop', 'envy_delta']),
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('goreceli_yoksunluk_likert.csv', csv);
  return csv;
}

// 3. modul_1_4_etkilesim_loglari.csv (Satır bazlı saf etkileşim günlüğü — SPSS psödo-replikasyon önlenir)
export function exportInteractionsCsv(
  interactions = [],
  students = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = Array.isArray(students) && students.length ? new Map(students.map((s) => [s.detective_code, s])) : null;
  const m14Logs = interactions.filter(
    (item) =>
      ['modul-1', 'modul-2', 'modul-3', 'modul-4'].includes(item.module_id) &&
      (includeDemo || !isDemoOrSystemRow(item, studentMap))
  );

  const headers = [
    'log_id',
    'dedektif_kodu',
    'modul_id',
    'modul_no',
    'item_id',
    'etkilesim_turu',
    'puan',
    'first_glance_fooled',
    'wrong_clicks',
    'classification_score',
    'false_memory_errors',
    'cross_exam_score',
    'm3_freeze_ms',
    'm3_early_freeze',
    'm3_mute_used',
    'm3_fallacy_hits',
    'm3_distractor_errors',
    'm3_fallacy_type_correct',
    'm3_matching_score',
    'm4_pre_deprivation',
    'm4_post_deprivation',
    'm4_deprivation_drop',
    'm4_tricks_correct',
    'm4_matching_score',
    'reflection_text',
    'detay_json',
    'tarih',
  ];

  const rows = m14Logs.map((item) => {
    const p = item.payload || {};
    return [
      item.id,
      item.detective_code,
      item.module_id,
      item.module_no ?? item.module_id?.replace('modul-', '') ?? '',
      item.item_id ?? p.caseId ?? '',
      item.interaction_type,
      item.score ?? 0,
      item.module_id === 'modul-1' && p.first_glance_fooled !== undefined ? (p.first_glance_fooled ? 1 : 0) : '',
      item.module_id === 'modul-1' ? (p.wrong_clicks ?? '') : '',
      item.module_id === 'modul-1' ? (p.classification_score ?? '') : '',
      item.module_id === 'modul-2' ? (p.false_memory_errors ?? p.falseMemoryErrorCount ?? '') : '',
      item.module_id === 'modul-2' ? (p.cross_exam_score ?? '') : '',
      item.module_id === 'modul-3' ? (p.freeze_time_ms ?? '') : '',
      item.module_id === 'modul-3' && p.early_freeze !== undefined ? (p.early_freeze ? 1 : 0) : '',
      item.module_id === 'modul-3' && p.mute_used !== undefined ? (p.mute_used ? 1 : 0) : '',
      item.module_id === 'modul-3' ? (p.fallacy_hits ?? '') : '',
      item.module_id === 'modul-3' ? (p.distractor_errors ?? '') : '',
      item.module_id === 'modul-3' && p.fallacy_type_correct !== undefined ? (p.fallacy_type_correct ? 1 : 0) : '',
      item.module_id === 'modul-3' ? (p.matching_score ?? '') : '',
      item.module_id === 'modul-4' ? (p.pre_scratch_deprivation ?? p.envy_before ?? '') : '',
      item.module_id === 'modul-4' ? (p.post_scratch_deprivation ?? p.envy_after ?? '') : '',
      item.module_id === 'modul-4' ? (p.deprivation_drop ?? p.envy_delta ?? '') : '',
      item.module_id === 'modul-4' ? (p.tricks_correct_count ?? '') : '',
      item.module_id === 'modul-4' ? (p.matching_score ?? '') : '',
      p.reflection_text ?? '',
      JSON.stringify(p),
      item.created_at || '',
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('modul_1_4_etkilesim_loglari.csv', csv);
  return csv;
}

// 4. piksel_sifat_ve_sahte_bellek.csv (Modül 2 13 sütun)
export function exportPixelMemoryCsv(
  students = [],
  interactions = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'senaryo_id',
    'ilk_isik_cercevesi',
    'ilk_sifatlar',
    'ilk_kutuplu_sayi',
    'son_sifatlar',
    'son_kutuplu_sayi',
    'onyargi_dusus_farki',
    'sahte_bellek_hata_sayisi',
    'perde_etkilesim_sayisi',
    'sure_sn',
  ];

  const m2Logs = interactions.filter(
    (i) =>
      i.module_id === 'modul-2' &&
      (i.interaction_type === 'modul2_curtain_scenario' ||
        i.interaction_type === 'triple_context_stage1' ||
        String(i.item_id || '').startsWith('m2_s')) &&
      (includeDemo || !isDemoOrSystemRow(i, studentMap))
  );

  const rows = m2Logs.map((log) => {
    const st = studentMap.get(log.detective_code);
    const p = log.payload || {};
    const initialList = p.initial_adjectives || p.selectedAdjectives || [];
    const finalList = p.final_adjectives || [];
    return [
      log.detective_code,
      st?.group_type || '',
      st?.grade || '',
      p.scenario_id || p.caseId || log.item_id || '',
      p.initial_frame || p.assignedTone || '',
      Array.isArray(initialList) ? initialList.join(' | ') : '',
      p.initial_polarized_count ?? p.biasedCount ?? '',
      Array.isArray(finalList) ? finalList.join(' | ') : '',
      p.final_polarized_count ?? '',
      p.polarized_bias_shift ?? '',
      p.false_memory_errors ?? p.falseMemoryErrorCount ?? '',
      p.slider_interactions ?? '',
      p.duration_sec ?? '',
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('piksel_sifat_ve_sahte_bellek.csv', csv);
  return csv;
}

// 5. modul5_direksiyon_ve_etik.csv
export function exportDrivingEthicsCsv(
  students = [],
  drivingLogs = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'log_id',
    'dedektif_kodu',
    'grup',
    'sinif',
    'feed_true_positive',
    'feed_false_positive',
    'feed_reaction_time_ms',
    'ethics_decision_score',
    'value_filter_usage',
    'passed',
    'tarih',
  ];

  const targetLogs = includeDemo
    ? drivingLogs
    : drivingLogs.filter((l) => !isDemoOrSystemRow(l, studentMap));
  const rows = targetLogs.map((log) => {
    const st = studentMap.get(log.detective_code);
    return [
      log.id,
      log.detective_code,
      st?.group_type || '',
      st?.grade || '',
      log.feed_true_positive ?? 0,
      log.feed_false_positive ?? 0,
      log.feed_reaction_time_ms ?? 0,
      log.ethics_decision_score ?? 0,
      log.value_filter_usage ?? 0,
      log.passed ? 'GECTI' : 'KALDI',
      log.created_at || '',
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('modul5_direksiyon_ve_etik.csv', csv);
  return csv;
}

// 6. goreli_yoksunluk_kazi_kazan.csv (Modül 4 Kazı-Kazan 10 sütun)
export function exportDeprivationScratchCsv(
  students = [],
  interactions = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'sahne_id',
    'kazima_oncesi_yoksunluk',
    'kazima_sonrasi_yoksunluk',
    'yoksunluk_dusus_farki',
    'kazima_yuzdesi',
    'kazima_suresi_sn',
    'mutfak_hilesi_dogru_sayisi',
  ];

  const m4Logs = interactions.filter(
    (i) =>
      i.module_id === 'modul-4' &&
      (i.interaction_type === 'modul4_scratch_scene' ||
        i.interaction_type === 'scratch_reality_completed' ||
        String(i.item_id || '').startsWith('m4_k')) &&
      (includeDemo || !isDemoOrSystemRow(i, studentMap))
  );

  const rows = m4Logs.map((log) => {
    const st = studentMap.get(log.detective_code);
    const p = log.payload || {};
    return [
      log.detective_code,
      st?.group_type || '',
      st?.grade || '',
      p.sceneCode || p.caseId || log.item_id || '',
      p.pre_scratch_deprivation ?? p.envy_before ?? '',
      p.post_scratch_deprivation ?? p.envy_after ?? '',
      p.deprivation_drop ?? p.envy_delta ?? '',
      p.scratch_percent ?? p.scratched_percent ?? '',
      p.scratch_duration_sec ?? p.duration_sec ?? '',
      p.tricks_correct_count ?? '',
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('goreli_yoksunluk_kazi_kazan.csv', csv);
  return csv;
}

// 7. on_son_test_ve_yoksunluk_spss.csv (Faz 7 SPSS Hazır Ön/Son Test + Likert + Tepki Süresi)
export function exportPrePostSpssCsv(
  students = [],
  phase7Assessments = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'test_turu',
    'boyut1_puan',
    'boyut2_puan',
    'boyut3_puan',
    'boyut4_puan',
    'bilissel_kalkan_toplam',
    'ort_tepki_ms',
    'y1',
    'y2',
    'y3',
    'y4',
    'y5',
    'y6_ters',
    'y7',
    'y8_ters',
    'goreli_yoksunluk_toplam',
    'sure_sn',
  ];

  const targetList = includeDemo
    ? phase7Assessments
    : phase7Assessments.filter((r) => !isDemoOrSystemRow(r, studentMap));

  const rows = targetList.map((rec) => {
    const st = studentMap.get(rec.student_code);
    const sc = rec.likert_scored_items || {};
    return [
      rec.student_code,
      rec.group_name || st?.group_type || '',
      rec.grade || st?.grade || '',
      rec.assessment_type === 'post' ? 'SON_TEST' : 'ON_TEST',
      rec.dim1_score ?? 0,
      rec.dim2_score ?? 0,
      rec.dim3_score ?? 0,
      rec.dim4_score ?? 0,
      rec.total_cognitive_score ?? 0,
      rec.avg_reaction_time_ms ?? '',
      sc.y1 ?? '',
      sc.y2 ?? '',
      sc.y3 ?? '',
      sc.y4 ?? '',
      sc.y5 ?? '',
      sc.y6 ?? '',
      sc.y7 ?? '',
      sc.y8 ?? '',
      rec.deprivation_total ?? '',
      rec.duration_sec ?? '',
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('on_son_test_ve_yoksunluk_spss.csv', csv);
  return csv;
}

// 8. modul5_direksiyon_sinavi.csv (Faz 7 Modül 5 Ehliyet Sınavı + Model 2C Yanlış Alarm & Değer Filtresi)
export function exportModul5ExamCsv(
  students = [],
  m5Results = [],
  { includeDemo = false, role = null, download = true } = {}
) {
  assertCanExportCsv({ role });
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'ilk_deneme_puani',
    'final_puani',
    'deneme_sayisi',
    'durtu_tuzagi_tiklama_sayisi',
    'dogru_manipulasyon_tespiti',
    'yanlis_alarm_dijital_paranoya',
    'deger_filtresi_durak_sayisi',
    'm3_video_fren_ms_ort',
    'ehliyet_kazandi_mi',
    'sure_sn',
  ];

  const targetList = includeDemo
    ? m5Results
    : m5Results.filter((r) => !isDemoOrSystemRow(r, studentMap));

  const rows = targetList.map((rec) => {
    const st = studentMap.get(rec.student_code);
    const vf = rec.value_filter_usage;
    const vfCount = typeof vf === 'object' && vf !== null ? vf.stops_with_filter ?? 0 : Number(vf || 0);
    return [
      rec.student_code,
      rec.group_name || st?.group_type || '',
      rec.grade || st?.grade || '',
      rec.first_attempt_score ?? 0,
      rec.final_score ?? 0,
      rec.attempt_count ?? 1,
      rec.impulse_trap_clicks ?? 0,
      rec.feed_true_positive ?? '',
      rec.false_alarm_count ?? rec.feed_false_positive ?? 0,
      vfCount,
      rec.avg_video_freeze_ms ?? 0,
      rec.passed ? 'EVET' : 'HAYIR',
      rec.duration_sec ?? 0,
    ];
  });

  const csv = toUtf8Csv(headers, rows);
  if (download !== false) downloadCsvFile('modul5_direksiyon_sinavi.csv', csv);
  return csv;
}
