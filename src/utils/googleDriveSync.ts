import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  AppDivision,
  ChatSession,
  GlobalLanguage,
  ThinkingPowerMode,
  UniversityStudentProfile,
} from '../types';
import { SavedKnowledgeBookmark } from './bookmarks';

export const SCOPES = ['https://www.googleapis.com/auth/drive.file'];
export const DRIVE_BACKUP_FILENAME = 'the-ai-daee-account-sync.json';
export const AUTO_SYNC_INTERVAL_MS = 5000;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}
provider.setCustomParameters({
  prompt: 'select_account',
});

// Strict in-memory token management (never stored in localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export class DriveAuthExpiredError extends Error {
  status = 401;
  constructor(message = 'Google Drive session expired. Please sign in with Google again.') {
    super(message);
    this.name = 'DriveAuthExpiredError';
  }
}

export interface DriveFileMetadata {
  id: string;
  name: string;
  modifiedTime?: string;
  size?: string;
}

export interface SyncPreferences {
  division: AppDivision;
  language: GlobalLanguage;
  thinkingMode: ThinkingPowerMode;
  activeSpecialtyId: string | null;
}

export interface DriveAccountBackupPayload {
  schemaVersion: 1;
  app: 'The AI Daee';
  accountEmail: string;
  updatedAt: number;
  currentSessionId: string;
  sessions: ChatSession[];
  bookmarks: SavedKnowledgeBookmark[];
  universityProfile: UniversityStudentProfile;
  preferences: SyncPreferences;
}

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: (user: User | null) => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        if (onAuthFailure) onAuthFailure(user);
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure(null);
    }
  });
};

export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Failed to obtain Google Drive access token from sign-in.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const clearInMemoryAccessToken = (): void => {
  cachedAccessToken = null;
};

export const logout = async (): Promise<void> => {
  cachedAccessToken = null;
  await auth.signOut();
};

function sanitizeSessionsForCloud(sessions: ChatSession[]): ChatSession[] {
  // Keep full recent images on the latest 3 sessions; trim large base64 dataUrls on older sessions
  // so 5-second Drive syncing remains lightweight and under quota
  const MAX_RAW_JSON_BYTES = 3_500_000;
  const serialized = JSON.stringify(sessions);
  if (serialized.length <= MAX_RAW_JSON_BYTES) {
    return sessions;
  }

  return sessions.map((sess, idx) => {
    if (idx < 3) return sess;
    return {
      ...sess,
      messages: sess.messages.map((m) => ({
        ...m,
        images: m.images
          ? m.images.map((img) => ({
              ...img,
              data: '',
              dataUrl: '',
            }))
          : undefined,
      })),
    };
  });
}

export function buildBackupPayload(params: {
  accountEmail: string;
  currentSessionId: string;
  sessions: ChatSession[];
  bookmarks: SavedKnowledgeBookmark[];
  universityProfile: UniversityStudentProfile;
  preferences: SyncPreferences;
  updatedAt?: number;
}): DriveAccountBackupPayload {
  return {
    schemaVersion: 1,
    app: 'The AI Daee',
    accountEmail: params.accountEmail,
    updatedAt: params.updatedAt ?? Date.now(),
    currentSessionId: params.currentSessionId,
    sessions: sanitizeSessionsForCloud(params.sessions),
    bookmarks: params.bookmarks,
    universityProfile: params.universityProfile,
    preferences: params.preferences,
  };
}

export function computeSyncFingerprint(params: {
  currentSessionId: string;
  sessions: ChatSession[];
  bookmarks: SavedKnowledgeBookmark[];
  universityProfile: UniversityStudentProfile;
  preferences: SyncPreferences;
}): string {
  // Ignore updatedAt timestamp so identical content produces an identical fingerprint
  return JSON.stringify({
    currentSessionId: params.currentSessionId,
    sessions: params.sessions.map((s) => ({
      id: s.id,
      title: s.title,
      updatedAt: s.updatedAt,
      division: s.division,
      language: s.language,
      specialtyId: s.specialtyId,
      msgCount: s.messages.length,
      lastMsgContent: s.messages[s.messages.length - 1]?.content?.slice(0, 120) || '',
      lastMsgLen: s.messages.reduce((acc, m) => acc + (m.content?.length || 0), 0),
    })),
    bookmarks: params.bookmarks.map((b) => ({
      id: b.id,
      savedAt: b.savedAt,
      note: b.customNote || '',
    })),
    university: {
      name: params.universityProfile.studentName,
      day: params.universityProfile.currentDay,
      streak: params.universityProfile.streakDays,
      exams: params.universityProfile.totalExamsTaken,
      cgpa: params.universityProfile.cumulativeCgpa,
      lastCompletedDate: params.universityProfile.lastCompletedDate,
    },
    preferences: params.preferences,
  });
}

async function handleDriveResponseError(res: Response): Promise<never> {
  if (res.status === 401) {
    cachedAccessToken = null;
    throw new DriveAuthExpiredError();
  }
  let detail = `Google Drive request failed (${res.status})`;
  try {
    const errJson = await res.json();
    if (errJson?.error?.message) {
      detail = errJson.error.message;
    }
  } catch {
    // ignore JSON parse errors
  }
  throw new Error(detail);
}

export async function findDriveBackupFile(accessToken: string): Promise<DriveFileMetadata | null> {
  const query = encodeURIComponent(`name='${DRIVE_BACKUP_FILENAME}' and trashed=false`);
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&spaces=drive&fields=files(id,name,modifiedTime,size)&orderBy=modifiedTime%20desc&pageSize=5`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    await handleDriveResponseError(res);
  }

  const data = (await res.json()) as { files?: DriveFileMetadata[] };
  if (data.files && data.files.length > 0) {
    return data.files[0];
  }
  return null;
}

export async function readDriveBackupFile(
  accessToken: string,
  fileId: string
): Promise<DriveAccountBackupPayload | null> {
  const url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    await handleDriveResponseError(res);
  }

  const text = await res.text();
  if (!text.trim()) return null;

  const parsed = JSON.parse(text) as Partial<DriveAccountBackupPayload>;
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.sessions)) {
    throw new Error('Invalid Google Drive backup file format.');
  }

  return parsed as DriveAccountBackupPayload;
}

export async function upsertDriveBackupFile(
  accessToken: string,
  payload: DriveAccountBackupPayload,
  existingFileId?: string | null
): Promise<DriveFileMetadata> {
  const jsonBody = JSON.stringify(payload);

  if (existingFileId) {
    const res = await fetch(
      `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(existingFileId)}?uploadType=media&fields=id,name,modifiedTime,size`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: jsonBody,
      }
    );

    if (res.status === 404) {
      // File was deleted externally; create fresh below
      return createBackupFileMultipart(accessToken, jsonBody);
    }

    if (!res.ok) {
      await handleDriveResponseError(res);
    }

    return (await res.json()) as DriveFileMetadata;
  }

  return createBackupFileMultipart(accessToken, jsonBody);
}

async function createBackupFileMultipart(
  accessToken: string,
  jsonBody: string
): Promise<DriveFileMetadata> {
  const boundary = `-------daee-sync-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const metadata = {
    name: DRIVE_BACKUP_FILENAME,
    mimeType: 'application/json',
    description: "The AI Da'ee automatic account sync backup (chats, bookmarks & 2-year university progress).",
  };

  const multipartRequestBody =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${jsonBody}\r\n` +
    `--${boundary}--`;

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,modifiedTime,size',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary="${boundary}"`,
      },
      body: multipartRequestBody,
    }
  );

  if (!res.ok) {
    await handleDriveResponseError(res);
  }

  return (await res.json()) as DriveFileMetadata;
}

export async function deleteDriveBackupFile(
  accessToken: string,
  fileId: string
): Promise<void> {
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (res.status === 404) return;
  if (!res.ok) {
    await handleDriveResponseError(res);
  }
}

export function mergeDriveAndLocalData(
  local: {
    sessions: ChatSession[];
    bookmarks: SavedKnowledgeBookmark[];
    universityProfile: UniversityStudentProfile;
    currentSessionId: string;
    preferences: SyncPreferences;
  },
  remote: DriveAccountBackupPayload
): {
  sessions: ChatSession[];
  bookmarks: SavedKnowledgeBookmark[];
  universityProfile: UniversityStudentProfile;
  currentSessionId: string;
  preferences: SyncPreferences;
} {
  // Merge sessions by ID, preferring whichever has newer updatedAt or more messages
  const sessionMap = new Map<string, ChatSession>();
  for (const s of remote.sessions || []) {
    if (s && s.id) sessionMap.set(s.id, s);
  }
  for (const s of local.sessions || []) {
    if (!s || !s.id) continue;
    const existing = sessionMap.get(s.id);
    if (!existing) {
      sessionMap.set(s.id, s);
    } else if (
      (s.messages?.length || 0) > (existing.messages?.length || 0) ||
      ((s.messages?.length || 0) === (existing.messages?.length || 0) &&
        (s.updatedAt || 0) > (existing.updatedAt || 0))
    ) {
      sessionMap.set(s.id, s);
    }
  }
  const mergedSessions = Array.from(sessionMap.values()).sort(
    (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
  );

  // Merge bookmarks by messageId / id
  const bookmarkMap = new Map<string, SavedKnowledgeBookmark>();
  for (const b of remote.bookmarks || []) {
    if (b && b.id) bookmarkMap.set(b.messageId || b.id, b);
  }
  for (const b of local.bookmarks || []) {
    if (b && b.id) {
      const key = b.messageId || b.id;
      if (!bookmarkMap.has(key)) {
        bookmarkMap.set(key, b);
      }
    }
  }
  const mergedBookmarks = Array.from(bookmarkMap.values()).sort(
    (a, b) => (b.savedAt || 0) - (a.savedAt || 0)
  );

  // Choose whichever university profile has more completed exams or higher currentDay
  const remoteUni = remote.universityProfile;
  const localUni = local.universityProfile;
  const useRemoteUni =
    remoteUni &&
    ((remoteUni.totalExamsTaken || 0) > (localUni.totalExamsTaken || 0) ||
      ((remoteUni.totalExamsTaken || 0) === (localUni.totalExamsTaken || 0) &&
        (remoteUni.currentDay || 1) > (localUni.currentDay || 1)));

  const mergedUniversity = useRemoteUni ? remoteUni : localUni;

  const targetSessionId =
    mergedSessions.some((s) => s.id === local.currentSessionId)
      ? local.currentSessionId
      : remote.currentSessionId && mergedSessions.some((s) => s.id === remote.currentSessionId)
      ? remote.currentSessionId
      : mergedSessions[0]?.id || local.currentSessionId;

  return {
    sessions: mergedSessions,
    bookmarks: mergedBookmarks,
    universityProfile: mergedUniversity,
    currentSessionId: targetSessionId,
    preferences: remote.preferences || local.preferences,
  };
}
