import * as React from 'react';
import type { RouteId } from '@/src/context/StudyContext';

export type HighlightColor = 'blue' | 'yellow' | 'green' | 'pink';

export interface SavedQaTurn {
  id: number;
  question: string;
  answer: string;
  reasoning?: string;
  durationMs?: number;
  status: 'done' | 'stopped';
}

export interface QaHistorySession {
  id: string;
  route: RouteId;
  pageTitle: string;
  selectedText: string;
  contextSnippet: string;
  turns: SavedQaTurn[];
  createdAt: number;
  updatedAt: number;
}

export interface TextHighlightRecord {
  id: string;
  route: RouteId;
  pageTitle: string;
  color: HighlightColor;
  exact: string;
  canonicalText: string;
  startOffset: number;
  endOffset: number;
  prefix: string;
  suffix: string;
  createdAt: number;
}

export const QA_HISTORY_STORAGE_KEY = 'air5023_qa_history_v1';
export const HIGHLIGHTS_STORAGE_KEY = 'air5023_highlights_v1';
export const QA_HISTORY_EVENT = 'air5023-qa-history-changed';
export const HIGHLIGHTS_EVENT = 'air5023-highlights-changed';

const MAX_QA_SESSIONS = 120;
const MAX_HIGHLIGHTS = 400;

export const HIGHLIGHT_COLORS: {
  id: HighlightColor;
  label: string;
  swatchClass: string;
}[] = [
  { id: 'blue', label: '蓝', swatchClass: 'bg-blue-500/45 ring-blue-600/45 dark:bg-blue-400/50 dark:ring-blue-400/55' },
  { id: 'yellow', label: '黄', swatchClass: 'bg-amber-400/55 ring-amber-500/50 dark:bg-amber-400/45 dark:ring-amber-400/50' },
  { id: 'green', label: '绿', swatchClass: 'bg-emerald-500/45 ring-emerald-600/45 dark:bg-emerald-400/45 dark:ring-emerald-400/50' },
  { id: 'pink', label: '粉', swatchClass: 'bg-pink-500/45 ring-pink-600/45 dark:bg-pink-400/45 dark:ring-pink-400/50' },
];

function safeReadArray<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function safeWriteArray<T>(key: string, items: T[], eventName: string) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore quota / private browsing failures
  }
  window.dispatchEvent(new CustomEvent(eventName));
}

/* ==================== Q&A History ==================== */

export function loadQaHistory(): QaHistorySession[] {
  return safeReadArray<QaHistorySession>(QA_HISTORY_STORAGE_KEY).sort(
    (a, b) => b.updatedAt - a.updatedAt,
  );
}

export function upsertQaHistorySession(session: QaHistorySession): QaHistorySession[] {
  const list = loadQaHistory();
  const idx = list.findIndex((item) => item.id === session.id);
  const next =
    idx >= 0
      ? [session, ...list.filter((item) => item.id !== session.id)]
      : [session, ...list];
  const trimmed = next.slice(0, MAX_QA_SESSIONS);
  safeWriteArray(QA_HISTORY_STORAGE_KEY, trimmed, QA_HISTORY_EVENT);
  return trimmed;
}

export function deleteQaHistorySession(id: string): QaHistorySession[] {
  const next = loadQaHistory().filter((item) => item.id !== id);
  safeWriteArray(QA_HISTORY_STORAGE_KEY, next, QA_HISTORY_EVENT);
  return next;
}

export function clearQaHistory(): void {
  safeWriteArray(QA_HISTORY_STORAGE_KEY, [], QA_HISTORY_EVENT);
}

export function useQaHistory(): QaHistorySession[] {
  const [items, setItems] = React.useState<QaHistorySession[]>(() => loadQaHistory());

  React.useEffect(() => {
    const sync = () => setItems(loadQaHistory());
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === QA_HISTORY_STORAGE_KEY) sync();
    };
    window.addEventListener(QA_HISTORY_EVENT, sync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(QA_HISTORY_EVENT, sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return items;
}

/* ==================== Fluorescent Highlights ==================== */

export function loadHighlights(): TextHighlightRecord[] {
  return safeReadArray<TextHighlightRecord>(HIGHLIGHTS_STORAGE_KEY).sort(
    (a, b) => b.createdAt - a.createdAt,
  );
}

export function addHighlightRecord(record: TextHighlightRecord): TextHighlightRecord[] {
  const existing = loadHighlights();
  // Replace exact overlapping range on the same route to prevent stacked duplicates
  const filtered = existing.filter((item) => {
    if (item.route !== record.route) return true;
    const overlaps = item.startOffset < record.endOffset && record.startOffset < item.endOffset;
    return !overlaps;
  });
  const next = [record, ...filtered].slice(0, MAX_HIGHLIGHTS);
  safeWriteArray(HIGHLIGHTS_STORAGE_KEY, next, HIGHLIGHTS_EVENT);
  return next;
}

export function updateHighlightColor(
  id: string,
  color: HighlightColor,
): TextHighlightRecord[] {
  const next = loadHighlights().map((item) =>
    item.id === id ? { ...item, color } : item,
  );
  safeWriteArray(HIGHLIGHTS_STORAGE_KEY, next, HIGHLIGHTS_EVENT);
  return next;
}

export function deleteHighlightRecord(id: string): TextHighlightRecord[] {
  const next = loadHighlights().filter((item) => item.id !== id);
  safeWriteArray(HIGHLIGHTS_STORAGE_KEY, next, HIGHLIGHTS_EVENT);
  return next;
}

export function clearHighlights(route?: RouteId): TextHighlightRecord[] {
  const next = route ? loadHighlights().filter((item) => item.route !== route) : [];
  safeWriteArray(HIGHLIGHTS_STORAGE_KEY, next, HIGHLIGHTS_EVENT);
  return next;
}

export function useHighlights(): TextHighlightRecord[] {
  const [items, setItems] = React.useState<TextHighlightRecord[]>(() => loadHighlights());

  React.useEffect(() => {
    const sync = () => setItems(loadHighlights());
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === HIGHLIGHTS_STORAGE_KEY) sync();
    };
    window.addEventListener(HIGHLIGHTS_EVENT, sync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(HIGHLIGHTS_EVENT, sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return items;
}

export function formatRecordTime(ts: number): string {
  const now = Date.now();
  const diff = Math.max(0, now - ts);
  if (diff < 60_000) return '刚刚';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`;
  const d = new Date(ts);
  const today = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  if (
    d.getFullYear() === today.getFullYear() &&
    d.getMonth() === today.getMonth() &&
    d.getDate() === today.getDate()
  ) {
    return `${hh}:${mm}`;
  }
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const da = String(d.getDate()).padStart(2, '0');
  return `${mo}-${da} ${hh}:${mm}`;
}
