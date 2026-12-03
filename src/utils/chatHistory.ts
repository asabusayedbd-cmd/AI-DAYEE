import { ChatSession, ChatMessage, AppDivision, GlobalLanguage } from '../types';

const STORAGE_KEY = 'the_ai_daee_chat_sessions_v1';
const CURRENT_SESSION_ID_KEY = 'the_ai_daee_current_session_id_v1';

export function loadChatSessions(): ChatSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    }
    return [];
  } catch (err) {
    console.error('Failed to load chat sessions from localStorage:', err);
    return [];
  }
}

export function saveChatSessions(sessions: ChatSession[]): void {
  try {
    // To preserve localStorage limits (5MB-10MB), strip heavy base64 data for old sessions if needed
    const serialized = JSON.stringify(sessions);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (err) {
    console.warn('LocalStorage quota warning, trimming image payloads from older sessions...', err);
    try {
      const lightweightSessions = sessions.map((sess, idx) => {
        if (idx > 2) {
          return {
            ...sess,
            messages: sess.messages.map((m) => ({
              ...m,
              images: m.images ? m.images.map((img) => ({ ...img, data: '', dataUrl: '' })) : undefined,
            })),
          };
        }
        return sess;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lightweightSessions));
    } catch (fallbackErr) {
      console.error('Failed to save chat sessions even after stripping images:', fallbackErr);
    }
  }
}

export function saveOrUpdateSession(
  sessionId: string,
  messages: ChatMessage[],
  division: AppDivision,
  language: GlobalLanguage,
  specialtyId?: string | null,
  customTitle?: string
): { sessions: ChatSession[]; currentSession: ChatSession } {
  if (messages.length === 0) {
    return { sessions: loadChatSessions(), currentSession: createNewSession(division, language, specialtyId) };
  }

  const existingSessions = loadChatSessions();
  const index = existingSessions.findIndex((s) => s.id === sessionId);

  const firstUserMsg = messages.find((m) => m.role === 'user');
  let title = customTitle;
  if (!title) {
    if (index !== -1 && existingSessions[index].title && !existingSessions[index].title.startsWith('কথোপকথন')) {
      title = existingSessions[index].title;
    } else if (firstUserMsg && firstUserMsg.content) {
      const cleanContent = firstUserMsg.content.trim().replace(/^###\s*/, '').replace(/\n+/g, ' ');
      title = cleanContent.length > 50 ? cleanContent.slice(0, 48) + '...' : cleanContent;
    } else if (firstUserMsg?.images?.length) {
      title = 'চিত্র ও পাণ্ডুলিপি বিশ্লেষণ';
    } else {
      title = 'নতুন জিজ্ঞাসা ও গবেষণা';
    }
  }

  const now = Date.now();
  let currentSession: ChatSession;

  if (index !== -1) {
    currentSession = {
      ...existingSessions[index],
      title: customTitle || existingSessions[index].title || title,
      messages,
      division,
      language,
      specialtyId: specialtyId !== undefined ? specialtyId : existingSessions[index].specialtyId,
      updatedAt: now,
    };
    existingSessions[index] = currentSession;
  } else {
    currentSession = {
      id: sessionId,
      title,
      createdAt: now,
      updatedAt: now,
      messages,
      division,
      language,
      specialtyId: specialtyId || null,
    };
    existingSessions.unshift(currentSession);
  }

  // Sort by latest update
  existingSessions.sort((a, b) => b.updatedAt - a.updatedAt);
  saveChatSessions(existingSessions);
  saveCurrentSessionId(sessionId);

  return { sessions: existingSessions, currentSession };
}

export function deleteSession(sessionId: string): ChatSession[] {
  const existing = loadChatSessions().filter((s) => s.id !== sessionId);
  saveChatSessions(existing);
  const currentId = getCurrentSessionId();
  if (currentId === sessionId) {
    localStorage.removeItem(CURRENT_SESSION_ID_KEY);
  }
  return existing;
}

export function renameSession(sessionId: string, newTitle: string): ChatSession[] {
  const existing = loadChatSessions();
  const session = existing.find((s) => s.id === sessionId);
  if (session && newTitle.trim()) {
    session.title = newTitle.trim();
    session.updatedAt = Date.now();
    saveChatSessions(existing);
  }
  return existing;
}

export function clearAllSessions(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(CURRENT_SESSION_ID_KEY);
  } catch (err) {
    console.error('Error clearing sessions:', err);
  }
}

export function createNewSession(
  division: AppDivision = 'common',
  language: GlobalLanguage = 'bn',
  specialtyId?: string | null
): ChatSession {
  const id = `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const newSession: ChatSession = {
    id,
    title: 'নতুন কথোপকথন',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
    division,
    language,
    specialtyId: specialtyId || null,
  };
  saveCurrentSessionId(id);
  return newSession;
}

export function getCurrentSessionId(): string | null {
  try {
    return localStorage.getItem(CURRENT_SESSION_ID_KEY);
  } catch {
    return null;
  }
}

export function saveCurrentSessionId(id: string): void {
  try {
    localStorage.setItem(CURRENT_SESSION_ID_KEY, id);
  } catch (err) {
    console.warn('Could not save currentSessionId', err);
  }
}

export function exportHistoryAsJson(): string {
  const sessions = loadChatSessions();
  return JSON.stringify(
    {
      app: 'The AI Daee',
      exportedAt: new Date().toISOString(),
      sessionsCount: sessions.length,
      sessions,
    },
    null,
    2
  );
}

export function importHistoryFromJson(jsonString: string): { success: boolean; count: number; error?: string } {
  try {
    const data = JSON.parse(jsonString);
    const sessions = Array.isArray(data) ? data : data.sessions;
    if (!Array.isArray(sessions)) {
      return { success: false, count: 0, error: 'অবৈধ ফাইল ফরম্যাট (Invalid history file format)' };
    }
    const currentSessions = loadChatSessions();
    const existingIds = new Set(currentSessions.map((s) => s.id));
    const merged = [...currentSessions];

    let importedCount = 0;
    for (const sess of sessions) {
      if (sess && sess.id && Array.isArray(sess.messages)) {
        if (!existingIds.has(sess.id)) {
          merged.push(sess);
          existingIds.add(sess.id);
          importedCount++;
        }
      }
    }

    merged.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    saveChatSessions(merged);
    return { success: true, count: importedCount };
  } catch (err: any) {
    return { success: false, count: 0, error: err?.message || 'JSON পার্স করতে ব্যর্থ হয়েছে' };
  }
}
