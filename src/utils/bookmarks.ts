import { ChatMessage, AppDivision } from '../types';

export interface SavedKnowledgeBookmark {
  id: string;
  messageId: string;
  question: string;
  answerSnippet: string;
  fullAnswer: string;
  division: AppDivision;
  specialtyId?: string;
  savedAt: number;
  customNote?: string;
}

const BOOKMARKS_STORAGE_KEY = 'the_ai_daee_saved_knowledge_bookmarks_v1';

export function loadSavedBookmarks(): SavedKnowledgeBookmark[] {
  try {
    const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.sort((a, b) => b.savedAt - a.savedAt);
    }
    return [];
  } catch (err) {
    console.error('Failed to load saved bookmarks from localStorage:', err);
    return [];
  }
}

export function saveBookmarks(bookmarks: SavedKnowledgeBookmark[]): void {
  try {
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
  } catch (err) {
    console.error('Failed to save bookmarks:', err);
  }
}

export function addBookmark(
  message: ChatMessage,
  questionText: string,
  division: AppDivision
): SavedKnowledgeBookmark[] {
  const existing = loadSavedBookmarks();
  // Check if already bookmarked
  if (existing.some((b) => b.messageId === message.id)) {
    return existing;
  }

  const cleanAnswer = message.content.trim();
  const snippet = cleanAnswer.length > 140 ? cleanAnswer.slice(0, 138) + '...' : cleanAnswer;
  const cleanQuestion = questionText.trim() || message.associatedQuestion || 'ইসলামিক গবেষণা ও প্রশ্নোত্তর';

  const newBookmark: SavedKnowledgeBookmark = {
    id: `bookmark-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    messageId: message.id,
    question: cleanQuestion,
    answerSnippet: snippet,
    fullAnswer: cleanAnswer,
    division: message.division || division,
    specialtyId: message.specialtyId,
    savedAt: Date.now(),
  };

  const updated = [newBookmark, ...existing];
  saveBookmarks(updated);
  return updated;
}

export function removeBookmark(bookmarkId: string): SavedKnowledgeBookmark[] {
  const existing = loadSavedBookmarks();
  const updated = existing.filter((b) => b.id !== bookmarkId);
  saveBookmarks(updated);
  return updated;
}

export function updateBookmarkNote(bookmarkId: string, note: string): SavedKnowledgeBookmark[] {
  const existing = loadSavedBookmarks();
  const found = existing.find((b) => b.id === bookmarkId);
  if (found) {
    found.customNote = note.trim();
    saveBookmarks(existing);
  }
  return existing;
}

export function isMessageBookmarked(messageId: string): boolean {
  const existing = loadSavedBookmarks();
  return existing.some((b) => b.messageId === messageId);
}
