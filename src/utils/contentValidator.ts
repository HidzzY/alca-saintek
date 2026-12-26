import { ContentBundle, ContentVersionInfo, SubjectId } from '../types';

const REQUIRED_SUBJECT_IDS: SubjectId[] = ['matematika', 'fisika', 'kimia'];

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateVersionInfo(raw: unknown): ContentVersionInfo | null {
  if (!isObject(raw)) return null;
  if (typeof raw.version !== 'number' || !Number.isFinite(raw.version) || raw.version < 1) {
    return null;
  }
  if (!isNonEmptyString(raw.updatedAt)) return null;
  return {
    version: raw.version,
    updatedAt: raw.updatedAt.trim(),
  };
}

export function validateContentBundle(
  raw: unknown,
  minExclusiveVersion?: number
): { ok: true; data: ContentBundle } | { ok: false; reason: string } {
  if (!isObject(raw)) {
    return { ok: false, reason: 'Format data bukan objek JSON yang valid.' };
  }

  const versionInfo = validateVersionInfo(raw);
  if (!versionInfo) {
    return { ok: false, reason: 'Field version atau updatedAt tidak valid.' };
  }

  if (minExclusiveVersion !== undefined && versionInfo.version <= minExclusiveVersion) {
    return {
      ok: false,
      reason: `Versi konten (${versionInfo.version}) tidak lebih baru dari versi aktif (${minExclusiveVersion}).`,
    };
  }

  if (!Array.isArray(raw.subjects) || raw.subjects.length < 3) {
    return { ok: false, reason: 'Daftar mata pelajaran harus berisi 3 mapel lengkap.' };
  }

  const seenSubjectIds = new Set<string>();
  const seenChapterIds = new Set<string>();
  const seenQuestionIds = new Set<string>();

  for (const subj of raw.subjects) {
    if (!isObject(subj)) {
      return { ok: false, reason: 'Ada data mata pelajaran yang tidak valid.' };
    }
    if (!isNonEmptyString(subj.id) || !REQUIRED_SUBJECT_IDS.includes(subj.id as SubjectId)) {
      return { ok: false, reason: 'ID mata pelajaran tidak dikenali.' };
    }
    if (seenSubjectIds.has(subj.id)) {
      return { ok: false, reason: `Duplikasi mata pelajaran: ${subj.id}.` };
    }
    seenSubjectIds.add(subj.id);

    if (!isNonEmptyString(subj.name) || !isNonEmptyString(subj.tagline)) {
      return { ok: false, reason: `Metadata mata pelajaran ${subj.id} tidak lengkap.` };
    }

    if (!Array.isArray(subj.chapters) || subj.chapters.length === 0) {
      return { ok: false, reason: `Mata pelajaran ${subj.name} tidak memiliki bab.` };
    }

    const subjChapterIds = new Set<string>();
    for (const ch of subj.chapters) {
      if (!isObject(ch)) {
        return { ok: false, reason: `Ada data bab tidak valid di ${subj.name}.` };
      }
      if (!isNonEmptyString(ch.id) || !isNonEmptyString(ch.title) || !isNonEmptyString(ch.summary)) {
        return { ok: false, reason: `Data bab di ${subj.name} kurang lengkap.` };
      }
      if (seenChapterIds.has(ch.id)) {
        return { ok: false, reason: `ID bab ganda ditemukan: ${ch.id}.` };
      }
      if (!Array.isArray(ch.formulas) || !Array.isArray(ch.examples) || !Array.isArray(ch.keyConcepts)) {
        return { ok: false, reason: `Struktur isi bab "${ch.title}" tidak lengkap.` };
      }
      seenChapterIds.add(ch.id);
      subjChapterIds.add(ch.id);
    }

    if (!Array.isArray(subj.questions) || subj.questions.length === 0) {
      return { ok: false, reason: `Mata pelajaran ${subj.name} tidak memiliki bank soal.` };
    }

    for (const q of subj.questions) {
      if (!isObject(q)) {
        return { ok: false, reason: `Ada data soal tidak valid di ${subj.name}.` };
      }
      if (!isNonEmptyString(q.id) || !isNonEmptyString(q.chapterId) || !isNonEmptyString(q.question)) {
        return { ok: false, reason: `Data soal di ${subj.name} tidak lengkap.` };
      }
      if (seenQuestionIds.has(q.id)) {
        return { ok: false, reason: `ID soal ganda ditemukan: ${q.id}.` };
      }
      if (!subjChapterIds.has(q.chapterId)) {
        return { ok: false, reason: `Soal ${q.id} merujuk ke bab yang tidak ada (${q.chapterId}).` };
      }
      if (
        !Array.isArray(q.options) ||
        q.options.length !== 4 ||
        !q.options.every((opt) => typeof opt === 'string')
      ) {
        return { ok: false, reason: `Pilihan jawaban soal ${q.id} harus berjumlah 4 teks.` };
      }
      if (
        typeof q.correctIndex !== 'number' ||
        !Number.isInteger(q.correctIndex) ||
        q.correctIndex < 0 ||
        q.correctIndex > 3
      ) {
        return { ok: false, reason: `Kunci jawaban soal ${q.id} tidak valid.` };
      }
      if (!isNonEmptyString(q.explanation)) {
        return { ok: false, reason: `Pembahasan soal ${q.id} kosong.` };
      }
      seenQuestionIds.add(q.id);
    }
  }

  for (const reqId of REQUIRED_SUBJECT_IDS) {
    if (!seenSubjectIds.has(reqId)) {
      return { ok: false, reason: `Mata pelajaran wajib "${reqId}" tidak ditemukan.` };
    }
  }

  // Optional elements check
  if (raw.elements !== undefined) {
    if (!Array.isArray(raw.elements) || raw.elements.length === 0) {
      return { ok: false, reason: 'Data tabel periodik tidak valid.' };
    }
    for (const el of raw.elements) {
      if (!isObject(el) || typeof el.number !== 'number' || !isNonEmptyString(el.symbol) || !isNonEmptyString(el.nameId)) {
        return { ok: false, reason: 'Ada data unsur tabel periodik yang tidak valid.' };
      }
    }
  }

  return { ok: true, data: raw as unknown as ContentBundle };
}
