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

  downloadCsvFile('goreceli_yoksunluk_likert.csv', toUtf8Csv(headers, rows));
}

// 3. modul_1_4_etkilesim_loglari.csv (Modül 1, 2, 3 ve 4 detaylı öğrenci metrikleri + ham log)
export function exportInteractionsCsv(interactions = []) {
  const m14Logs = interactions.filter((item) =>
    ['modul-1', 'modul-2', 'modul-3', 'modul-4'].includes(item.module_id)
  );

  // Öğrenci bazında Modül 2, 3 & 4 özetleri (her satıra kontekst olarak eklenir)
  const studentM2 = new Map();
  const studentM3 = new Map();
  const studentM4 = new Map();

  m14Logs.forEach((item) => {
    const code = item.detective_code;
    const p = item.payload || {};

    if (item.module_id === 'modul-2') {
      if (!studentM2.has(code)) {
        studentM2.set(code, { fmTotal: 0, hasFm: false, crossExam: '', reflection: '' });
      }
      const acc = studentM2.get(code);
      if (item.item_id?.startsWith('m2_s') || item.interaction_type === 'modul2_curtain_scenario') {
        acc.fmTotal += Number(p.false_memory_errors ?? 0);
        acc.hasFm = true;
      }
      if (item.item_id === 'm2_cross_exam') acc.crossExam = p.cross_exam_score ?? '';
      if (item.item_id === 'm2_closing') acc.reflection = p.reflection_text ?? '';
    }

    if (item.module_id === 'modul-3') {
      if (!studentM3.has(code)) {
        studentM3.set(code, {
          freezes: [],
          earlyCount: 0,
          muteCount: 0,
          videoCount: 0,
          fallacyHits: 0,
          distractorErr: 0,
          typeCorrect: 0,
          matchingScore: '',
          reflection: '',
        });
      }
      const acc = studentM3.get(code);
      if (item.item_id?.startsWith('m3_v') || item.interaction_type === 'modul3_reel_completed') {
        acc.videoCount += 1;
        if (p.freeze_time_ms !== undefined) acc.freezes.push(Number(p.freeze_time_ms));
        if (p.early_freeze) acc.earlyCount += 1;
        if (p.mute_used) acc.muteCount += 1;
        acc.fallacyHits += Number(p.fallacy_hits ?? 0);
        acc.distractorErr += Number(p.distractor_errors ?? 0);
        if (p.fallacy_type_correct) acc.typeCorrect += 1;
      }
      if (item.item_id === 'm3_matching') acc.matchingScore = p.matching_score ?? '';
      if (item.item_id === 'm3_closing') acc.reflection = p.reflection_text ?? '';
    }

    if (item.module_id === 'modul-4') {
      if (!studentM4.has(code)) {
        studentM4.set(code, {
          preVals: [],
          postVals: [],
          drops: [],
          tricksScore: 0,
          matchingScore: '',
          reflection: '',
        });
      }
      const acc = studentM4.get(code);
      if (
        item.item_id?.startsWith('m4_k') ||
        item.interaction_type === 'modul4_scratch_scene' ||
        item.interaction_type === 'scratch_reality_completed'
      ) {
        const preV = p.pre_scratch_deprivation ?? p.envy_before;
        const postV = p.post_scratch_deprivation ?? p.envy_after;
        const dropV = p.deprivation_drop ?? p.envy_delta;
        if (preV !== undefined) acc.preVals.push(Number(preV));
        if (postV !== undefined) acc.postVals.push(Number(postV));
        if (dropV !== undefined) acc.drops.push(Number(dropV));
        acc.tricksScore += Number(p.tricks_correct_count ?? 0);
      }
      if (item.item_id === 'm4_matching') acc.matchingScore = p.matching_score ?? '';
      if (item.item_id === 'm4_closing') acc.reflection = p.reflection_text ?? '';
    }
  });

  const headers = [
    'log_id',
    'dedektif_kodu',
    'modul_id',
    'modul_no',
    'item_id',
    'etkilesim_turu',
    'puan',
    // Modül 1 sütunları
    'first_glance_fooled',
    'wrong_clicks',
    'classification_score',
    // Modül 2 sütunları
    'false_memory_total',
    'cross_exam_score',
    // Modül 3 sütunları
    'm3_avg_freeze_ms',
    'm3_early_freeze_count',
    'm3_mute_rate',
    'm3_fallacy_hits',
    'm3_distractor_errors',
    'm3_fallacy_type_score',
    'm3_matching_score',
    // Modül 4 sütunları
    'm4_pre_deprivation_avg',
    'm4_post_deprivation_avg',
    'm4_deprivation_drop_avg',
    'm4_tricks_score',
    'm4_matching_score',
    'm4_reflection_text',
    // Geriye dönük uyumluluk + nitel yansıtma
    'envy_delta',
    'reflection_text',
    'm3_reflection_text',
    'detay_json',
    'tarih',
  ];

  const rows = m14Logs.map((item) => {
    const p = item.payload || {};
    const m2 = studentM2.get(item.detective_code);
    const m3 = studentM3.get(item.detective_code);
    const m4 = studentM4.get(item.detective_code);

    const m3AvgFreeze =
      m3 && m3.freezes.length > 0
        ? Math.round(m3.freezes.reduce((a, b) => a + b, 0) / m3.freezes.length)
        : '';
    const m3MuteRate =
      m3 && m3.videoCount > 0 ? Math.round((m3.muteCount / m3.videoCount) * 100) : '';

    const avgArr = (arr) =>
      arr && arr.length > 0 ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(2) : '';

    return [
      item.id,
      item.detective_code,
      item.module_id,
      item.module_no ?? item.module_id?.replace('modul-', '') ?? '',
      item.item_id ?? p.caseId ?? '',
      item.interaction_type,
      item.score ?? 0,
      item.module_id === 'modul-1' && p.first_glance_fooled !== undefined
        ? p.first_glance_fooled
          ? 1
          : 0
        : '',
      item.module_id === 'modul-1' ? (p.wrong_clicks ?? '') : '',
      item.module_id === 'modul-1' ? (p.classification_score ?? '') : '',
      item.module_id === 'modul-2' && m2?.hasFm ? m2.fmTotal : '',
      item.module_id === 'modul-2' ? (p.cross_exam_score ?? m2?.crossExam ?? '') : '',
      item.module_id === 'modul-3' ? m3AvgFreeze : '',
      item.module_id === 'modul-3' && m3 ? m3.earlyCount : '',
      item.module_id === 'modul-3' ? m3MuteRate : '',
      item.module_id === 'modul-3' ? (p.fallacy_hits ?? m3?.fallacyHits ?? '') : '',
      item.module_id === 'modul-3' ? (p.distractor_errors ?? m3?.distractorErr ?? '') : '',
      item.module_id === 'modul-3' && m3 ? m3.typeCorrect : '',
      item.module_id === 'modul-3' ? (p.matching_score ?? m3?.matchingScore ?? '') : '',
      item.module_id === 'modul-4' ? avgArr(m4?.preVals) : '',
      item.module_id === 'modul-4' ? avgArr(m4?.postVals) : '',
      item.module_id === 'modul-4' ? avgArr(m4?.drops) : '',
      item.module_id === 'modul-4' && m4 ? m4.tricksScore : '',
      item.module_id === 'modul-4' ? (p.matching_score ?? m4?.matchingScore ?? '') : '',
      item.module_id === 'modul-4' ? (p.reflection_text ?? m4?.reflection ?? '') : '',
      p.deprivation_drop ?? p.envy_delta ?? '',
      p.reflection_text ?? (item.module_id === 'modul-2' ? m2?.reflection ?? '' : ''),
      item.module_id === 'modul-3' ? (p.reflection_text ?? m3?.reflection ?? '') : '',
      JSON.stringify(p),
      item.created_at || '',
    ];
  });

  downloadCsvFile('modul_1_4_etkilesim_loglari.csv', toUtf8Csv(headers, rows));
}

// 4. piksel_sifat_ve_sahte_bellek.csv (Modül 2 13 sütun)
export function exportPixelMemoryCsv(students = [], interactions = []) {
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
        String(i.item_id || '').startsWith('m2_s'))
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

// 6. goreli_yoksunluk_kazi_kazan.csv (Modül 4 Kazı-Kazan 10 sütun)
export function exportDeprivationScratchCsv(students = [], interactions = []) {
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
        String(i.item_id || '').startsWith('m4_k'))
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

  downloadCsvFile('goreli_yoksunluk_kazi_kazan.csv', toUtf8Csv(headers, rows));
}

// 7. on_son_test_ve_yoksunluk_spss.csv (Faz 7 SPSS Hazır 19 sütunlu Ön/Son Test + Likert çıktı)
export function exportPrePostSpssCsv(students = [], phase7Assessments = []) {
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

  const rows = phase7Assessments.map((rec) => {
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

  downloadCsvFile('on_son_test_ve_yoksunluk_spss.csv', toUtf8Csv(headers, rows));
}

// 8. modul5_direksiyon_sinavi.csv (Faz 7 Modül 5 Ehliyet Sınavı 10 sütunlu çıktı)
export function exportModul5ExamCsv(students = [], m5Results = []) {
  const studentMap = new Map(students.map((s) => [s.detective_code, s]));
  const headers = [
    'dedektif_kodu',
    'grup',
    'sinif',
    'ilk_deneme_puani',
    'final_puani',
    'deneme_sayisi',
    'durtu_tuzagi_tiklama_sayisi',
    'm3_video_fren_ms_ort',
    'ehliyet_kazandi_mi',
    'sure_sn',
  ];

  const rows = m5Results.map((rec) => {
    const st = studentMap.get(rec.student_code);
    return [
      rec.student_code,
      rec.group_name || st?.group_type || '',
      rec.grade || st?.grade || '',
      rec.first_attempt_score ?? 0,
      rec.final_score ?? 0,
      rec.attempt_count ?? 1,
      rec.impulse_trap_clicks ?? 0,
      rec.avg_video_freeze_ms ?? 0,
      rec.passed ? 'EVET' : 'HAYIR',
      rec.duration_sec ?? 0,
    ];
  });

  downloadCsvFile('modul5_direksiyon_sinavi.csv', toUtf8Csv(headers, rows));
}
