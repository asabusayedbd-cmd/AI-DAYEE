import { ChatSession, MemoryCategory, WholeTimeMemoryItem } from '../types';
import type { SavedKnowledgeBookmark } from './bookmarks';

const MEMORY_ITEMS_KEY = 'the_ai_daee_whole_time_memories_v1';
const MEMORY_ENABLED_KEY = 'the_ai_daee_whole_time_memory_enabled_v1';

// IndexedDB Store for unlimited whole-time durability (sessions + memory ledger)
const IDB_NAME = 'the_ai_daee_whole_time_db';
const IDB_VERSION = 1;
const STORE_KV = 'kv_store';

function openMemoryDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_KV)) {
          db.createObjectStore(STORE_KV);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function idbWrite(key: string, value: unknown): Promise<void> {
  const db = await openMemoryDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_KV, 'readwrite');
      tx.objectStore(STORE_KV).put(value, key);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    db.close();
  }
}

export async function idbRead<T>(key: string): Promise<T | null> {
  const db = await openMemoryDb();
  if (!db) return null;
  try {
    return await new Promise<T | null>((resolve) => {
      const tx = db.transaction(STORE_KV, 'readonly');
      const req = tx.objectStore(STORE_KV).get(key);
      req.onsuccess = () => {
        db.close();
        resolve((req.result as T) ?? null);
      };
      req.onerror = () => {
        db.close();
        resolve(null);
      };
    });
  } catch {
    db.close();
    return null;
  }
}

export function loadWholeTimeMemoryEnabled(): boolean {
  try {
    const raw = localStorage.getItem(MEMORY_ENABLED_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function saveWholeTimeMemoryEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(MEMORY_ENABLED_KEY, String(enabled));
  } catch {
    // ignore storage errors
  }
}

export function loadWholeTimeMemories(): WholeTimeMemoryItem[] {
  try {
    const raw = localStorage.getItem(MEMORY_ITEMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.sort((a, b) => {
      if (Boolean(b.pinned) !== Boolean(a.pinned)) {
        return Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      }
      return (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0);
    });
  } catch {
    return [];
  }
}

export function saveWholeTimeMemories(items: WholeTimeMemoryItem[]): void {
  const sorted = [...items].sort((a, b) => {
    if (Boolean(b.pinned) !== Boolean(a.pinned)) {
      return Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
    }
    return (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0);
  });

  // Always mirror full unlimited memory items in IndexedDB
  void idbWrite('whole_time_memories', sorted);

  // Mirror recent / compact set into localStorage for synchronous startup
  try {
    localStorage.setItem(MEMORY_ITEMS_KEY, JSON.stringify(sorted.slice(0, 350)));
  } catch {
    try {
      localStorage.setItem(MEMORY_ITEMS_KEY, JSON.stringify(sorted.slice(0, 120)));
    } catch {
      // ignore localStorage overflow; IndexedDB holds full record
    }
  }
}

export async function hydrateWholeTimeMemoriesFromDb(): Promise<WholeTimeMemoryItem[] | null> {
  const dbItems = await idbRead<WholeTimeMemoryItem[]>('whole_time_memories');
  if (!Array.isArray(dbItems) || dbItems.length === 0) return null;
  const local = loadWholeTimeMemories();
  if (dbItems.length > local.length) {
    try {
      localStorage.setItem(MEMORY_ITEMS_KEY, JSON.stringify(dbItems.slice(0, 350)));
    } catch {
      // ignore
    }
    return dbItems;
  }
  return local;
}

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function addOrUpdateMemoryItem(
  fact: string,
  category: MemoryCategory = 'custom',
  options?: { pinned?: boolean; sourceSessionId?: string }
): WholeTimeMemoryItem[] {
  const cleanFact = fact.replace(/\s+/g, ' ').trim().slice(0, 320);
  if (!cleanFact) return loadWholeTimeMemories();

  const existing = loadWholeTimeMemories();
  const normNew = normalizeForMatch(cleanFact);

  // Deduplicate near-identical facts
  const duplicateIndex = existing.findIndex((item) => {
    const normOld = normalizeForMatch(item.fact);
    if (normOld === normNew) return true;
    if (normNew.length > 24 && (normOld.includes(normNew) || normNew.includes(normOld))) {
      return true;
    }
    return false;
  });

  const now = Date.now();
  if (duplicateIndex !== -1) {
    const updated = [...existing];
    updated[duplicateIndex] = {
      ...updated[duplicateIndex],
      fact: cleanFact.length >= updated[duplicateIndex].fact.length ? cleanFact : updated[duplicateIndex].fact,
      pinned: options?.pinned ?? updated[duplicateIndex].pinned,
      updatedAt: now,
    };
    saveWholeTimeMemories(updated);
    return loadWholeTimeMemories();
  }

  const newItem: WholeTimeMemoryItem = {
    id: `mem-${now}-${Math.random().toString(36).slice(2, 7)}`,
    fact: cleanFact,
    category,
    pinned: Boolean(options?.pinned),
    sourceSessionId: options?.sourceSessionId,
    createdAt: now,
    updatedAt: now,
  };

  const next = [newItem, ...existing];
  saveWholeTimeMemories(next);
  return loadWholeTimeMemories();
}

export function togglePinMemoryItem(id: string): WholeTimeMemoryItem[] {
  const existing = loadWholeTimeMemories();
  const next = existing.map((item) =>
    item.id === id ? { ...item, pinned: !item.pinned, updatedAt: Date.now() } : item
  );
  saveWholeTimeMemories(next);
  return loadWholeTimeMemories();
}

export function editMemoryItem(id: string, newFact: string): WholeTimeMemoryItem[] {
  const clean = newFact.replace(/\s+/g, ' ').trim().slice(0, 320);
  if (!clean) return loadWholeTimeMemories();
  const existing = loadWholeTimeMemories();
  const next = existing.map((item) =>
    item.id === id ? { ...item, fact: clean, updatedAt: Date.now() } : item
  );
  saveWholeTimeMemories(next);
  return loadWholeTimeMemories();
}

export function deleteMemoryItem(id: string): WholeTimeMemoryItem[] {
  const next = loadWholeTimeMemories().filter((item) => item.id !== id);
  saveWholeTimeMemories(next);
  return loadWholeTimeMemories();
}

export function clearAllMemoryItems(): WholeTimeMemoryItem[] {
  saveWholeTimeMemories([]);
  return [];
}

/**
 * Automatically distills durable, non-trivial long-term insights from each completed Q&A exchange
 * so the AI remembers the seeker's personal background, doubts resolved, and ongoing spiritual path.
 */
export function distillMemoryFromExchange(params: {
  userText: string;
  assistantText: string;
  sessionId: string;
  specialtyId?: string;
  division: 'common' | 'dayee';
}): WholeTimeMemoryItem[] {
  const { userText, assistantText, sessionId, specialtyId, division } = params;
  const q = userText.replace(/\s+/g, ' ').trim();
  const a = assistantText.replace(/\s+/g, ' ').trim();
  if (!q || q.length < 6 || !a || a.length < 30) {
    return loadWholeTimeMemories();
  }
  // Ignore transient service notices
  if (a.includes('হাই ডিমান্ড') || a.includes('Quota exceeded') || a.includes('উচ্চ ট্রাফিকের সম্মুখীন')) {
    return loadWholeTimeMemories();
  }

  let latest = loadWholeTimeMemories();
  const qLower = q.toLowerCase();

  // 1. Detect explicit personal / profile / spiritual background statements
  const profilePatterns = [
    /(?:আমার নাম|i am|my name is|i'm|আমি একজন|আমি পড়ি|i study|i work as|my background|আমাদের পরিবার|i converted|আমি অমুসলিম|i am a (?:student|hindu|christian|atheist|agnostic|muslim|developer|doctor|teacher))/i,
  ];
  if (profilePatterns.some((rx) => rx.test(q))) {
    latest = addOrUpdateMemoryItem(
      `জিজ্ঞাসাকারীর পরিচয়/প্রেক্ষাপট: "${q.slice(0, 180)}"`,
      'profile',
      { sourceSessionId: sessionId }
    );
  }

  // 2. Detect ongoing spiritual struggles / goals (prayer, repentance, doubts, heart healing)
  const spiritualSignals = [
    'নামাজ', 'সালাত', 'তওবা', 'তাওবা', 'গুনাহ', 'হতাশ', 'মনোযোগ', 'খুশু', 'কষ্ট', 'শান্তি',
    'দোয়া', 'দুআ', 'ঈমান', 'salah', 'prayer', 'sin', 'repent', 'tawbah', 'iman', 'anxiety', 'depress', 'faith',
  ];
  const isSpiritualJourney = spiritualSignals.some((kw) => qLower.includes(kw));

  // Extract concise 1-sentence core takeaway from the assistant answer (skip markdown headings)
  const cleanAnswerLines = assistantText
    .split('\n')
    .map((l) => l.replace(/^#+\s*/, '').replace(/[*_`>]/g, '').trim())
    .filter((l) => l.length > 25 && !l.startsWith('📖') && !l.startsWith('Evidence'));

  const coreTakeaway = (cleanAnswerLines[0] || '').slice(0, 140);
  const qSummary = q.length > 110 ? q.slice(0, 108) + '...' : q;

  const category: MemoryCategory =
    division === 'dayee' || specialtyId
      ? 'study'
      : isSpiritualJourney
      ? 'spiritual'
      : 'question_resolved';

  const summaryText = coreTakeaway
    ? `আলোচনা (${new Date().toLocaleDateString('en-CA')}): "${qSummary}" → মূল শিক্ষা: ${coreTakeaway}`
    : `আলোচনা (${new Date().toLocaleDateString('en-CA')}): "${qSummary}"`;

  latest = addOrUpdateMemoryItem(summaryText, category, {
    sourceSessionId: sessionId,
  });

  return latest;
}

function tokenizeQuery(text: string): string[] {
  return normalizeForMatch(text)
    .split(' ')
    .filter((w) => w.length >= 3)
    .slice(0, 18);
}

export interface RecalledMemoryContext {
  promptContext: string;
  recalledLabels: string[];
  matchedSessionCount: number;
}

/**
 * Searches ALL whole-time long-term memories + ALL historical chat sessions + saved bookmarks
 * to supply unbroken continuous memory across every conversation.
 */
export function buildWholeTimeMemoryContext(params: {
  queryText: string;
  memories: WholeTimeMemoryItem[];
  sessions: ChatSession[];
  currentSessionId: string;
  bookmarks: SavedKnowledgeBookmark[];
}): RecalledMemoryContext {
  const { queryText, memories, sessions, currentSessionId, bookmarks } = params;
  const tokens = tokenizeQuery(queryText);

  const pastSessions = sessions.filter(
    (s) => s.id !== currentSessionId && s.messages && s.messages.length > 0
  );

  if (memories.length === 0 && pastSessions.length === 0 && bookmarks.length === 0) {
    return { promptContext: '', recalledLabels: [], matchedSessionCount: 0 };
  }

  // Rank memory items: Pinned > Profile/Spiritual > Keyword match > Recency
  const scoredMemories = memories.map((m) => {
    const normFact = normalizeForMatch(m.fact);
    let score = m.pinned ? 100 : 0;
    if (m.category === 'profile') score += 45;
    if (m.category === 'custom') score += 35;
    if (m.category === 'spiritual') score += 12;
    for (const tok of tokens) {
      if (normFact.includes(tok)) score += 22;
    }
    const ageDays = Math.max(0, (Date.now() - (m.updatedAt || m.createdAt || Date.now())) / 86400000);
    score += Math.max(0, 15 - ageDays * 0.5);
    return { item: m, score };
  });

  scoredMemories.sort((a, b) => b.score - a.score);
  const topMemories = scoredMemories.slice(0, 12).map((x) => x.item);

  // Score past sessions across ALL time for cross-session recall
  const scoredSessions = pastSessions.map((sess) => {
    const userMsgs = sess.messages.filter((m) => m.role === 'user').map((m) => m.content).join(' ');
    const fullHaystack = normalizeForMatch(`${sess.title} ${sess.specialtyId || ''} ${userMsgs}`);
    let matchHits = 0;
    for (const tok of tokens) {
      if (fullHaystack.includes(tok)) matchHits += 1;
    }
    return {
      sess,
      matchHits,
      recency: sess.updatedAt || sess.createdAt || 0,
    };
  });

  scoredSessions.sort((a, b) => {
    if (b.matchHits !== a.matchHits) return b.matchHits - a.matchHits;
    return b.recency - a.recency;
  });

  const relevantPastSessions = scoredSessions.slice(0, 5);
  const matchedSessionCount = relevantPastSessions.filter((s) => s.matchHits > 0).length;

  const lines: string[] = [];
  const recalledLabels: string[] = [];

  lines.push(
    `[WHOLE-TIME SEEKER CONTINUITY & MEMORY — ${sessions.length} total sessions, ${memories.length} remembered insights, ${bookmarks.length} saved bookmarks]`
  );

  if (topMemories.length > 0) {
    lines.push('Long-Term Seeker Memory & Journey Notes:');
    for (const m of topMemories) {
      const tag = m.pinned ? '[PINNED]' : `[${m.category.toUpperCase()}]`;
      lines.push(`- ${tag} ${m.fact}`);
      if (recalledLabels.length < 4) {
        recalledLabels.push(m.fact.slice(0, 95) + (m.fact.length > 95 ? '...' : ''));
      }
    }
  }

  if (relevantPastSessions.length > 0) {
    lines.push('Relevant Past Conversations Across Whole Time:');
    for (const entry of relevantPastSessions) {
      const { sess } = entry;
      const dateStr = new Date(sess.updatedAt || sess.createdAt || Date.now()).toLocaleDateString('en-CA');
      const firstQ = sess.messages.find((m) => m.role === 'user')?.content?.replace(/\s+/g, ' ').slice(0, 100) || sess.title;
      const lastA = [...sess.messages]
        .reverse()
        .find((m) => m.role === 'assistant')?.content?.replace(/[#*_`>\n]+/g, ' ').trim().slice(0, 140);
      lines.push(`- [${dateStr}] "${sess.title}" — Asked: "${firstQ}"${lastA ? ` | Core guidance given: ${lastA}...` : ''}`);
      if (entry.matchHits > 0 && recalledLabels.length < 5) {
        recalledLabels.push(`পূর্ববর্তী আলোচনা (${dateStr}): ${sess.title}`);
      }
    }
  }

  if (bookmarks.length > 0) {
    const matchedBookmarks = bookmarks.filter((b) => {
      const h = normalizeForMatch(`${b.question} ${b.customNote || ''}`);
      return tokens.some((t) => h.includes(t));
    });
    const bmSlice = (matchedBookmarks.length > 0 ? matchedBookmarks : bookmarks).slice(0, 3);
    if (bmSlice.length > 0) {
      lines.push('Seeker Saved Bookmarks (Treasured Knowledge):');
      for (const b of bmSlice) {
        lines.push(`- "${b.question.slice(0, 90)}"${b.customNote ? ` (Note: ${b.customNote.slice(0, 70)})` : ''}`);
      }
    }
  }

  return {
    promptContext: lines.join('\n').slice(0, 3800),
    recalledLabels,
    matchedSessionCount,
  };
}
