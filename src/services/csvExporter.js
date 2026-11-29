// SPSS / Jamovi / Excel uyumlu UTF-8 BOM 4 ayrı CSV dışa aktarıcı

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

// 1. on_son_test_verileri.csv
export function exportPrePostCsv(students = [], assessments = []) {
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'on_test_puani',
    'on_tarih_cografya',
    'on_piksel',
    'on_video_safsata',
    'on_kusursuzluk',
    'on_ort_reaksiyon_ms',
    'son_test_puani',
    'son_tarih_cografya',
    'son_piksel',
    'son_video_safsata',
    'son_kusursuzluk',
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
      pre?.subscores?.tarihCografya ?? '',
      pre?.subscores?.piksel ?? '',
      pre?.subscores?.videoSafsata ?? '',
      pre?.subscores?.kusursuzluk ?? '',
      pre?.subscores?.avg_reaction_time_ms ?? '',
      postScore,
      post?.subscores?.tarihCografya ?? '',
      post?.subscores?.piksel ?? '',
      post?.subscores?.videoSafsata ?? '',
      post?.subscores?.kusursuzluk ?? '',
      post?.subscores?.avg_reaction_time_ms ?? '',
      delta,
    ];
  });

  downloadCsvFile('on_son_test_verileri.csv', toUtf8Csv(headers, rows));
}

// 2. modul_etkilesim_loglari.csv
export function exportInteractionsCsv(interactions = []) {
  const headers = ['log_id', 'dedektif_kodu', 'modul_id', 'etkilesim_turu', 'puan', 'detay_json', 'tarih'];
  const rows = interactions.map((item) => [
    item.id,
    item.detective_code,
    item.module_id,
    item.interaction_type,
    item.score ?? 0,
    JSON.stringify(item.payload || {}),
    item.created_at || '',
  ]);
  downloadCsvFile('modul_etkilesim_loglari.csv', toUtf8Csv(headers, rows));
}

// 3. piksel_sifat_ve_sahte_bellek.csv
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

// 4. goreceli_yoksunluk_likert.csv
export function exportLikertCsv(students = [], assessments = [], interactions = []) {
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'on_likert_toplam',
    'on_likert_ort',
    'son_likert_toplam',
    'son_likert_ort',
    'm4_envy_before_ort',
    'm4_envy_after_ort',
    'm4_envy_delta_ort',
  ];

  const targetStudents = students.filter((s) => s.group_type === 'deney' || s.group_type === 'kontrol');
  const rows = targetStudents.map((st) => {
    const userAsms = assessments.filter((a) => a.detective_code === st.detective_code);
    const lPre = [...userAsms].reverse().find((a) => a.test_type === 'likert_olcek');
    const lPost = [...userAsms].reverse().find((a) => a.test_type === 'likert_son');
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
      lPre?.total_score ?? '',
      lPre?.subscores?.relative_deprivation_avg ?? '',
      lPost?.total_score ?? '',
      lPost?.subscores?.relative_deprivation_avg ?? '',
      avg(m4Logs, 'envy_before'),
      avg(m4Logs, 'envy_after'),
      avg(m4Logs, 'envy_delta'),
    ];
  });

  downloadCsvFile('goreceli_yoksunluk_likert.csv', toUtf8Csv(headers, rows));
}

// 5. direksiyon_ve_etik_loglari.csv
export function exportDrivingEthicsCsv(students = [], drivingLogs = []) {
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'log_id',
    'dedektif_kodu',
    'grup',
    'sinif',
    'feed_true_positive',
    'feed_total_manipulative',
    'manipulasyon_yakalama_yuzde',
    'feed_false_positive',
    'feed_total_real',
    'yanlis_alarm_yuzde',
    'ethics_decision_score',
    'value_filter_usage',
    'feed_reaction_time_ms',
    'passed',
    'tarih',
  ];

  const rows = drivingLogs.map((log) => {
    const st = studentMap.get(log.detective_code);
    const totalManip = Number(log.feed_total_manipulative || 4);
    const totalReal = Number(log.feed_total_real || 2);
    const tp = Number(log.feed_true_positive || 0);
    const fp = Number(log.feed_false_positive || 0);
    const tpPct = totalManip > 0 ? Math.round((tp / totalManip) * 100) : 0;
    const fpPct = totalReal > 0 ? Math.round((fp / totalReal) * 100) : 0;

    return [
      log.id,
      log.detective_code,
      st?.group_type || '',
      st?.grade || '',
      tp,
      totalManip,
      tpPct,
      fp,
      totalReal,
      fpPct,
      log.ethics_decision_score ?? 0,
      log.value_filter_usage ?? 0,
      log.feed_reaction_time_ms ?? 0,
      log.passed ? 'GECTI' : 'KALDI',
      log.created_at || '',
    ];
  });

  downloadCsvFile('direksiyon_ve_etik_loglari.csv', toUtf8Csv(headers, rows));
}
