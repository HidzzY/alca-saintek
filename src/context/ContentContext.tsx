import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BUNDLED_CONTENT } from '../data/bundledContent';
import { ELEMENTS as BUNDLED_ELEMENTS } from '../data/elements';
import {
  Chapter,
  ContentBundle,
  ContentVersionInfo,
  FlatFormula,
  PeriodicElement,
  Question,
  SubjectId,
  SubjectInfo,
} from '../types';
import { validateContentBundle, validateVersionInfo } from '../utils/contentValidator';

const CONTENT_STORAGE_KEY = 'alca-saintek-content-v1';
const REMOTE_BASE_URL = 'https://saintek.alca.my.id';
const VERSION_URL = `${REMOTE_BASE_URL}/version.json`;
const CONTENT_URL = `${REMOTE_BASE_URL}/content.json`;
const VERSION_TIMEOUT_MS = 5000;
const CONTENT_TIMEOUT_MS = 12000;

export type UpdateStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'updating'
  | 'up-to-date'
  | 'updated'
  | 'error';

export interface ToastInfo {
  id: number;
  type: 'success' | 'error';
  message: string;
}

interface ContentContextValue {
  content: ContentBundle;
  contentSource: 'bundled' | 'updated';
  subjects: SubjectInfo[];
  subjectMap: Record<SubjectId, SubjectInfo>;
  chaptersBySubject: Record<SubjectId, Chapter[]>;
  allChapters: Chapter[];
  chapterMap: Record<string, Chapter>;
  allFormulas: FlatFormula[];
  questionsBySubject: Record<SubjectId, Question[]>;
  elements: PeriodicElement[];
  // Update state & actions
  updateStatus: UpdateStatus;
  availableUpdate: ContentVersionInfo | null;
  updateMessage: string | null;
  showUpdateBanner: boolean;
  toast: ToastInfo | null;
  dismissBanner: () => void;
  dismissToast: () => void;
  checkForUpdates: (manual?: boolean) => Promise<void>;
  applyUpdate: () => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | null>(null);

function loadInitialContent(): { content: ContentBundle; source: 'bundled' | 'updated' } {
  try {
    const raw = localStorage.getItem(CONTENT_STORAGE_KEY);
    if (!raw) return { content: BUNDLED_CONTENT, source: 'bundled' };
    const parsed: unknown = JSON.parse(raw);
    const validated = validateContentBundle(parsed, BUNDLED_CONTENT.version);
    if (validated.ok) {
      return { content: validated.data, source: 'updated' };
    }
    return { content: BUNDLED_CONTENT, source: 'bundled' };
  } catch {
    return { content: BUNDLED_CONTENT, source: 'bundled' };
  }
}

async function fetchJsonWithTimeout(url: string, timeoutMs: number): Promise<unknown> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const sep = url.includes('?') ? '&' : '?';
    const res = await fetch(`${url}${sep}t=${Date.now()}`, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    window.clearTimeout(timer);
  }
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [{ content, source: contentSource }, setContentState] = useState(() =>
    loadInitialContent()
  );

  const [updateStatus, setUpdateStatus] = useState<UpdateStatus>('idle');
  const [availableUpdate, setAvailableUpdate] = useState<ContentVersionInfo | null>(null);
  const [updateMessage, setUpdateMessage] = useState<string | null>(null);
  const [bannerDismissedVersion, setBannerDismissedVersion] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastInfo | null>(null);

  const autoCheckedRef = useRef(false);
  const activeVersionRef = useRef(content.version);
  activeVersionRef.current = content.version;

  const pushToast = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ id: Date.now(), type, message });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const checkForUpdates = useCallback(async (manual = false) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      if (manual) {
        setUpdateStatus('error');
        setUpdateMessage('Tidak ada koneksi internet. Cek lagi saat sudah online.');
      }
      return;
    }

    if (manual) {
      setUpdateStatus('checking');
      setUpdateMessage(null);
    }

    try {
      const raw = await fetchJsonWithTimeout(VERSION_URL, VERSION_TIMEOUT_MS);
      const info = validateVersionInfo(raw);
      if (!info) {
        if (manual) {
          setUpdateStatus('error');
          setUpdateMessage('Format info versi di server tidak valid. Coba lagi nanti.');
        }
        return;
      }

      if (info.version > activeVersionRef.current) {
        setAvailableUpdate(info);
        setUpdateStatus('available');
        setBannerDismissedVersion(null);
        setUpdateMessage(`Tersedia versi ${info.version} (${info.updatedAt}).`);
      } else {
        setAvailableUpdate(null);
        if (manual) {
          setUpdateStatus('up-to-date');
          setUpdateMessage(`Materi sudah versi terbaru (v${activeVersionRef.current}).`);
        }
      }
    } catch (err) {
      if (manual) {
        const isAbort = err instanceof DOMException && err.name === 'AbortError';
        setUpdateStatus('error');
        setUpdateMessage(
          isAbort
            ? 'Waktu cek habis (lebih dari 5 detik). Coba lagi saat koneksi stabil.'
            : 'Gagal mengecek update dari server. Coba lagi nanti.'
        );
      }
    }
  }, []);

  const applyUpdate = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      const msg = 'Tidak ada koneksi internet. Materi lama tetap dipakai.';
      setUpdateStatus('error');
      setUpdateMessage(msg);
      pushToast('error', msg);
      return;
    }

    setUpdateStatus('updating');
    setUpdateMessage('Mengunduh materi terbaru...');

    try {
      const raw = await fetchJsonWithTimeout(CONTENT_URL, CONTENT_TIMEOUT_MS);
      const validated = validateContentBundle(raw, activeVersionRef.current);
      if (!validated.ok) {
        const msg = `Update dibatalkan karena data tidak valid: ${validated.reason} Materi lama tetap aman.`;
        setUpdateStatus('error');
        setUpdateMessage(msg);
        pushToast('error', 'Data materi dari server tidak valid. Materi lama tetap dipakai.');
        return;
      }

      const nextBundle = validated.data;
      try {
        localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(nextBundle));
      } catch {
        const msg = 'Penyimpanan perangkat penuh. Materi gagal disimpan secara lokal.';
        setUpdateStatus('error');
        setUpdateMessage(msg);
        pushToast('error', msg);
        return;
      }

      setContentState({ content: nextBundle, source: 'updated' });
      setAvailableUpdate(null);
      setBannerDismissedVersion(null);
      setUpdateStatus('updated');
      const okMsg = `Materi berhasil diperbarui ke versi ${nextBundle.version}`;
      setUpdateMessage(`${okMsg} (${nextBundle.updatedAt}).`);
      pushToast('success', okMsg);
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === 'AbortError';
      const msg = isAbort
        ? 'Unduhan melebihi batas waktu. Materi lama tetap dipakai.'
        : 'Gagal mengunduh materi terbaru. Coba lagi nanti — materi lama tetap aman.';
      setUpdateStatus('error');
      setUpdateMessage(msg);
      pushToast('error', 'Gagal memperbarui materi. Tetap memakai versi sebelumnya.');
    }
  }, [pushToast]);

  // Silent automatic check once on app open when online
  useEffect(() => {
    if (autoCheckedRef.current) return;
    autoCheckedRef.current = true;
    void checkForUpdates(false);
  }, [checkForUpdates]);

  const dismissBanner = useCallback(() => {
    if (availableUpdate) {
      setBannerDismissedVersion(availableUpdate.version);
    }
  }, [availableUpdate]);

  const derived = useMemo(() => {
    const subjects: SubjectInfo[] = content.subjects.map((s) => ({
      id: s.id,
      name: s.name,
      shortName: s.shortName,
      tagline: s.tagline,
      description: s.description,
      accentHex: s.accentHex,
    }));

    const subjectMap = {} as Record<SubjectId, SubjectInfo>;
    const chaptersBySubject = {} as Record<SubjectId, Chapter[]>;
    const questionsBySubject = {} as Record<SubjectId, Question[]>;
    const allChapters: Chapter[] = [];
    const chapterMap: Record<string, Chapter> = {};
    const allFormulas: FlatFormula[] = [];

    for (const s of content.subjects) {
      subjectMap[s.id] = {
        id: s.id,
        name: s.name,
        shortName: s.shortName,
        tagline: s.tagline,
        description: s.description,
        accentHex: s.accentHex,
      };
      chaptersBySubject[s.id] = s.chapters;
      questionsBySubject[s.id] = s.questions;

      for (const ch of s.chapters) {
        allChapters.push(ch);
        chapterMap[ch.id] = ch;
        for (const f of ch.formulas) {
          allFormulas.push({
            ...f,
            subjectId: ch.subjectId,
            chapterId: ch.id,
            chapterTitle: ch.title,
          });
        }
      }
    }

    const elements =
      content.elements && content.elements.length > 0 ? content.elements : BUNDLED_ELEMENTS;

    return {
      subjects,
      subjectMap,
      chaptersBySubject,
      allChapters,
      chapterMap,
      allFormulas,
      questionsBySubject,
      elements,
    };
  }, [content]);

  const showUpdateBanner =
    availableUpdate !== null &&
    availableUpdate.version > content.version &&
    bannerDismissedVersion !== availableUpdate.version &&
    (updateStatus === 'available' || updateStatus === 'updating');

  const value = useMemo<ContentContextValue>(
    () => ({
      content,
      contentSource,
      ...derived,
      updateStatus,
      availableUpdate,
      updateMessage,
      showUpdateBanner,
      toast,
      dismissBanner,
      dismissToast,
      checkForUpdates,
      applyUpdate,
    }),
    [
      content,
      contentSource,
      derived,
      updateStatus,
      availableUpdate,
      updateMessage,
      showUpdateBanner,
      toast,
      dismissBanner,
      dismissToast,
      checkForUpdates,
      applyUpdate,
    ]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent harus dipakai di dalam ContentProvider');
  }
  return ctx;
}
