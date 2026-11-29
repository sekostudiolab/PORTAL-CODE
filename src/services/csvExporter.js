// SPSS / Jamovi / Excel uyumlu UTF-8 BOM 5 ayrı CSV dışa aktarıcı
import { LIKERT_ITEMS } from '../data/assessmentItems';

export function toUtf8Csv(headers, rows) {
  const escapeCell = (val) => {
    const str = String(val ?? '');
    if (/[",\n;]/.test(str)) {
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

// 1. on_son_test_verileri.csv (10+10 madde, 100 üzerinden puan, 5 boyut ve tepki süresi ms)
export function exportPrePostCsv(students = [], assessments = []) {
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
    'on_modul5_direksiyon_etik',
    'on_ort_reaksiyon_ms',
    'son_test_puani_100',
    'son_modul1_tarih_cografya',
    'son_modul2_piksel_onyargisi',
    'son_modul3_3s_kancasi',
    'son_modul4_kusursuzluk',
    'son_modul5_direksiyon_etik',
    'son_ort_reaksiyon_ms',
    'gelisim_farki',
  ];

  const targetStudents = students.filter((s) => s.group_type === 'deney' || s.group_type === 'kontrol');
  const rows = targetStudents.map((st) => {
    const userAsms = assessments.filter((a) => a.detective_code === st.detective_code);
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
      pre?.subscores?.modul5 ?? '',
      pre?.subscores?.avg_reaction_time_ms ?? '',
      postScore,
      post?.subscores?.modul1 ?? post?.subscores?.tarihCografya ?? '',
      post?.subscores?.modul2 ?? post?.subscores?.piksel ?? '',
      post?.subscores?.modul3 ?? post?.subscores?.videoSafsata ?? '',
      post?.subscores?.modul4 ?? post?.subscores?.kusursuzluk ?? '',
      post?.subscores?.modul5 ?? '',
      post?.subscores?.avg_reaction_time_ms ?? '',
      delta,
    ];
  });

  downloadCsvFile('on_son_test_verileri.csv', toUtf8Csv(headers, rows));
}

// 2. goreceli_yoksunluk_likert.csv (8 madde; M7-M8 otomatik ters çevrilmiş skor + 8-40 toplam puan)
export function exportLikertCsv(students = [], assessments = [], interactions = []) {
  const itemHeadersPre = LIKERT_ITEMS.map((item) => `on_${item.id}${item.reverse ? '_ters' : ''}`);
  const itemHeadersPost = LIKERT_ITEMS.map((item) => `son_${item.id}${item.reverse ? '_ters' : ''}`);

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
    if (!record) return { items: LIKERT_ITEMS.map(() => ''), total: '', avg: '' };
    const rawMap = record.answers || {};
    const hasAnswers = LIKERT_ITEMS.some((it) => rawMap[it.id] !== undefined && rawMap[it.id] !== null);
    if (!hasAnswers) {
      return {
        items: LIKERT_ITEMS.map(() => ''),
        total: record.total_score ?? '',
        avg: record.subscores?.relative_deprivation_avg ?? '',
      };
    }

    let sum = 0;
    const items = LIKERT_ITEMS.map((item) => {
      const raw = Number(rawMap[item.id] ?? 3);
      const scored = item.reverse ? 6 - raw : raw;
      sum += scored;
      return scored;
    });
    return {
      items,
      total: sum,
      avg: (sum / LIKERT_ITEMS.length).toFixed(2),
    };
  };

  const targetStudents = students.filter((s) => s.group_type === 'deney' || s.group_type === 'kontrol');
  const rows = targetStudents.map((st) => {
    const userAsms = assessments.filter((a) => a.detective_code === st.detective_code);
    const lPre = [...userAsms].reverse().find((a) => a.test_type === 'likert_olcek');
    const lPost = [...userAsms].reverse().find((a) => a.test_type === 'likert_son');
    const preParsed = extractScoredList(lPre);
    const postParsed = extractScoredList(lPost);

    const m4Logs = interactions.filter(
      (i) => i.detective_code === st.detective_code && i.module_id === 'modul-4' && i.interaction_type === 'scratch_reality_completed'
    );

    const avg = (arr, key) =>
      arr.length > 0
        ? (arr.reduce((sum, item) => sum + Number(item.payload?.[key] ?? 0), 0) / arr.length).toFixed(2)
        : '';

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
      avg(m4Logs, 'envy_before'),
      avg(m4Logs, 'envy_after'),
      avg(m4Logs, 'envy_delta'),
    ];
  });

  downloadCsvFile('goreceli_yoksunluk_likert.csv', toUtf8Csv(headers, rows));
}

// 3. modul_1_4_etkilesim_loglari.csv (Büyüteç, Üçlü Perde, 3S, Kazı-Kazan envy_delta)
export function exportInteractionsCsv(interactions = []) {
  const headers = [
    'log_id',
    'dedektif_kodu',
    'modul_id',
    'modul_no',
    'item_id',
    'etkilesim_turu',
    'puan',
    'envy_delta',
    'detay_json',
    'tarih',
  ];

  const m14Logs = interactions.filter((item) =>
    ['modul-1', 'modul-2', 'modul-3', 'modul-4'].includes(item.module_id)
  );

  const rows = m14Logs.map((item) => [
    item.id,
    item.detective_code,
    item.module_id,
    item.module_no ?? item.module_id?.replace('modul-', '') ?? '',
    item.item_id ?? item.payload?.caseId ?? '',
    item.interaction_type,
    item.score ?? 0,
    item.payload?.envy_delta ?? '',
    JSON.stringify(item.payload || {}),
    item.created_at || '',
  ]);
  downloadCsvFile('modul_1_4_etkilesim_loglari.csv', toUtf8Csv(headers, rows));
}

// 4. piksel_sifat_ve_sahte_bellek.csv
export function exportPixelMemoryCsv(students = [], interactions = []) {
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'vaka_id',
    'atanan_isik_cercevesi',
    'secilen_sifatlar',
    'onyargili_sifat_sayisi',
    'sahte_bellek_hatasi_sayisi',
    'tarih',
  ];

  const m2Logs = interactions.filter(
    (i) => i.module_id === 'modul-2' && i.interaction_type === 'triple_context_stage1'
  );
  const rows = m2Logs.map((log) => {
    const st = studentMap.get(log.detective_code);
    const p = log.payload || {};
    return [
      log.detective_code,
      st?.group_type || '',
      st?.grade || '',
      p.caseId || '',
      p.assignedTone || '',
      Array.isArray(p.selectedAdjectives) ? p.selectedAdjectives.join(' | ') : '',
      p.biasedCount ?? '',
      p.falseMemoryErrorCount ?? '',
      log.created_at || '',
    ];
  });

  downloadCsvFile('piksel_sifat_ve_sahte_bellek.csv', toUtf8Csv(headers, rows));
}

// 5. modul5_direksiyon_ve_etik.csv
export function exportDrivingEthicsCsv(students = [], drivingLogs = []) {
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

  const rows = drivingLogs.map((log) => {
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

  downloadCsvFile('modul5_direksiyon_ve_etik.csv', toUtf8Csv(headers, rows));
}
