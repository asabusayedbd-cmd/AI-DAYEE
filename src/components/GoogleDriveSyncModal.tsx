import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  X,
  Cloud,
  CloudOff,
  CheckCircle2,
  RefreshCw,
  DownloadCloud,
  Trash2,
  ShieldCheck,
  AlertTriangle,
  LogOut,
  Clock,
  Pause,
  Play,
  FileJson,
  Loader2,
} from 'lucide-react';
import { GoogleSignInButton } from './GoogleSignInButton';
import {
  DRIVE_BACKUP_FILENAME,
  DriveAccountBackupPayload,
  DriveFileMetadata,
} from '../utils/googleDriveSync';

export type PendingDriveAction =
  | { type: 'enable_autosync'; hasExistingRemote: boolean }
  | { type: 'manual_sync' }
  | { type: 'restore_replace' }
  | { type: 'merge_restore' }
  | { type: 'delete_backup' };

interface GoogleDriveSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  needsAuth: boolean;
  isSigningIn: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  isAutoSyncEnabled: boolean;
  isSyncing: boolean;
  lastSyncedAt: number | null;
  nextSyncInSeconds: number;
  syncError: string | null;
  driveFileMeta: DriveFileMetadata | null;
  remotePreview: DriveAccountBackupPayload | null;
  localStats: {
    sessionsCount: number;
    bookmarksCount: number;
    universityDay: number;
    examsTaken: number;
  };
  pendingAction: PendingDriveAction | null;
  onSetPendingAction: (action: PendingDriveAction | null) => void;
  onConfirmEnableAutoSync: () => Promise<void>;
  onPauseAutoSync: () => void;
  onConfirmManualSync: () => Promise<void>;
  onConfirmMergeRestore: () => Promise<void>;
  onConfirmReplaceRestore: () => Promise<void>;
  onConfirmDeleteBackup: () => Promise<void>;
}

export const GoogleDriveSyncModal: React.FC<GoogleDriveSyncModalProps> = ({
  isOpen,
  onClose,
  user,
  needsAuth,
  isSigningIn,
  onSignIn,
  onSignOut,
  isAutoSyncEnabled,
  isSyncing,
  lastSyncedAt,
  nextSyncInSeconds,
  syncError,
  driveFileMeta,
  remotePreview,
  localStats,
  pendingAction,
  onSetPendingAction,
  onConfirmEnableAutoSync,
  onPauseAutoSync,
  onConfirmManualSync,
  onConfirmMergeRestore,
  onConfirmReplaceRestore,
  onConfirmDeleteBackup,
}) => {
  const [isExecutingAction, setIsExecutingAction] = useState(false);

  if (!isOpen) return null;

  const isConnected = Boolean(user && !needsAuth);

  const runConfirmed = async (fn: () => Promise<void>) => {
    setIsExecutingAction(true);
    try {
      await fn();
    } finally {
      setIsExecutingAction(false);
    }
  };

  const formatTimestamp = (ts?: number | string | null) => {
    if (!ts) return 'এখনো সিঙ্ক হয়নি';
    try {
      const date = typeof ts === 'number' ? new Date(ts) : new Date(ts);
      return date.toLocaleString('bn-BD', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        day: 'numeric',
        month: 'short',
      });
    } catch {
      return String(ts);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F241D]/60 backdrop-blur-xs p-3 sm:p-4 animate-fade-in">
      <div className="relative w-full max-w-xl bg-[#FBF9F5] border border-[#DECDB3] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#14342B] via-[#1B4639] to-[#14342B] text-[#FAF7F0] px-5 py-4 flex items-center justify-between border-b border-[#2B6654]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#E0C9A6]/30 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-[#E6D4B8]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold tracking-tight">
                Google Account & Drive Auto-Sync (5s)
              </h2>
              <p className="text-[11px] text-[#D7C9B0]">
                প্রতি ৫ সেকেন্ডে আপনার চ্যাট, বুকমার্ক ও বিশ্ববিদ্যালয় অগ্রগতি গুগল ড্রাইভে সংরক্ষণ
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#D7C9B0] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-sm text-[#2D302B]">
          {/* Account Connection Card */}
          <div className="rounded-2xl bg-white border border-[#E5DEC9] p-4 shadow-2xs">
            {isConnected && user ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Google User'}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full border-2 border-[#183B2B]/20 object-cover shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-[#14342B] text-[#E6D4B8] flex items-center justify-center font-bold text-base shrink-0">
                      {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#14342B] truncate">
                        {user.displayName || 'Google Account'}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E2ECE5] text-[#14342B] text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3 text-[#1E6942]" />
                        Connected
                      </span>
                    </div>
                    <p className="text-xs text-[#6B6558] truncate">{user.email}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#7E2D2D] bg-[#FDF2F2] hover:bg-[#FBE4E4] border border-[#F1C8C8] transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>সাইন আউট</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center text-center py-2 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF4E6] border border-[#E0C9A6] flex items-center justify-center">
                  <CloudOff className="w-6 h-6 text-[#855D28]" />
                </div>
                <div>
                  <h3 className="font-bold text-[#14342B] text-base">
                    {user && needsAuth
                      ? 'গুগল ড্রাইভ সেশন নবায়ন করুন (Re-authenticate)'
                      : 'গুগল অ্যাকাউন্ট দিয়ে সাইন ইন করুন'}
                  </h3>
                  <p className="text-xs text-[#5E6458] mt-1 max-w-md">
                    সাইন ইন করলে আপনার সব চ্যাট ইতিহাস, সংরক্ষিত জ্ঞান ও ২ বছরের ইসলামিক বিশ্ববিদ্যালয় প্রগ্রেস প্রতি ৫ সেকেন্ডে গুগল ড্রাইভে (<code className="font-mono text-[11px]">{DRIVE_BACKUP_FILENAME}</code>) নিরাপদে অটো-সেভ হবে।
                  </p>
                </div>
                <GoogleSignInButton
                  onClick={onSignIn}
                  isLoading={isSigningIn}
                  label={user && needsAuth ? 'Reconnect with Google' : 'Sign in with Google'}
                />
              </div>
            )}
          </div>

          {/* Sync Status & Controls when connected */}
          {isConnected && (
            <>
              {/* 5-Second Auto-Sync Live Status Banner */}
              <div
                className={`rounded-2xl p-4 border transition-colors ${
                  isAutoSyncEnabled
                    ? 'bg-[#EDF5EF] border-[#BFD8C6]'
                    : 'bg-[#FAF4E6] border-[#E5D5B5]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      {isSyncing ? (
                        <RefreshCw className="w-4 h-4 text-[#183B2B] animate-spin" />
                      ) : isAutoSyncEnabled ? (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1E6942] animate-pulse" />
                      ) : (
                        <Pause className="w-4 h-4 text-[#855D28]" />
                      )}
                      <span className="font-bold text-sm text-[#14342B]">
                        {isSyncing
                          ? 'গুগল ড্রাইভে সিঙ্ক হচ্ছে...'
                          : isAutoSyncEnabled
                          ? '৫-সেকেন্ড অটো-সিঙ্ক চালু আছে (Active)'
                          : 'অটো-সিঙ্ক সাময়িকভাবে বিরত (Paused)'}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#555B4F]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        সর্বশেষ সিঙ্ক: {formatTimestamp(lastSyncedAt || driveFileMeta?.modifiedTime)}
                      </span>
                      {isAutoSyncEnabled && !isSyncing && (
                        <span className="font-mono px-2 py-0.5 rounded-md bg-white/80 border border-[#C8DEC5] text-[#14342B] font-semibold">
                          পরবর্তী চেক: {nextSyncInSeconds}s
                        </span>
                      )}
                    </div>
                  </div>

                  {isAutoSyncEnabled ? (
                    <button
                      type="button"
                      onClick={onPauseAutoSync}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-[#6C5328] hover:bg-[#FAF4E6] border border-[#DCCCB1] shadow-2xs cursor-pointer"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>বিরতি দিন</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onSetPendingAction({
                          type: 'enable_autosync',
                          hasExistingRemote: Boolean(driveFileMeta),
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#14342B] text-[#FAF7F0] hover:bg-[#1E4D3E] shadow-xs cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 text-[#E6D4B8]" />
                      <span>৫-সেকেন্ড অটো-সিঙ্ক চালু করুন</span>
                    </button>
                  )}
                </div>
              </div>

              {syncError && (
                <div className="rounded-xl bg-[#FDF2F2] border border-[#F1C8C8] p-3 flex items-start gap-2 text-xs text-[#7E2D2D]">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{syncError}</span>
                </div>
              )}

              {/* Local vs Google Drive Summary Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white border border-[#E5DEC9] p-3.5 space-y-2">
                  <div className="text-xs font-bold text-[#14342B] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#1E6942]" />
                    <span>বর্তমান ডিভাইস ডেটা (Local)</span>
                  </div>
                  <ul className="text-xs text-[#555B4F] space-y-1">
                    <li>• কথোপকথন সেশন: <strong>{localStats.sessionsCount}</strong> টি</li>
                    <li>• সংরক্ষিত জ্ঞান বুকমার্ক: <strong>{localStats.bookmarksCount}</strong> টি</li>
                    <li>• বিশ্ববিদ্যালয়: দিন <strong>{localStats.universityDay}</strong> ({localStats.examsTaken} পরীক্ষা)</li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-white border border-[#E5DEC9] p-3.5 space-y-2">
                  <div className="text-xs font-bold text-[#14342B] flex items-center gap-1.5">
                    <FileJson className="w-4 h-4 text-[#855D28]" />
                    <span>গুগল ড্রাইভ ফাইল (Drive)</span>
                  </div>
                  {driveFileMeta ? (
                    <ul className="text-xs text-[#555B4F] space-y-1">
                      <li className="truncate font-mono text-[11px] text-[#183B2B]">
                        {driveFileMeta.name}
                      </li>
                      {remotePreview ? (
                        <>
                          <li>• সেশন: <strong>{remotePreview.sessions?.length || 0}</strong> টি • বুকমার্ক: <strong>{remotePreview.bookmarks?.length || 0}</strong> টি</li>
                          <li>• বিশ্ববিদ্যালয় দিন: <strong>{remotePreview.universityProfile?.currentDay || 1}</strong></li>
                        </>
                      ) : (
                        <li>• আপডেট: {formatTimestamp(driveFileMeta.modifiedTime)}</li>
                      )}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#7A7467]">
                      গুগল ড্রাইভে এখনো কোনো ব্যাকআপ ফাইল তৈরি করা হয়নি।
                    </p>
                  )}
                </div>
              </div>

              {/* Explicit Confirmation Dialog Box for Mutating / Destructive Operations */}
              {pendingAction && (
                <div className="rounded-2xl bg-[#FFFBEB] border-2 border-[#D97706]/60 p-4 space-y-3 shadow-sm">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm text-[#78350F]">
                        {pendingAction.type === 'delete_backup' &&
                          `গুগল ড্রাইভ থেকে "${DRIVE_BACKUP_FILENAME}" মুছে ফেলবেন?`}
                        {pendingAction.type === 'enable_autosync' &&
                          (pendingAction.hasExistingRemote
                            ? `"${DRIVE_BACKUP_FILENAME}" ফাইলটি সিঙ্ক ও ৫-সেকেন্ড অটো-সেভ চালু করবেন?`
                            : `গুগল ড্রাইভে "${DRIVE_BACKUP_FILENAME}" তৈরি করে প্রতি ৫ সেকেন্ডে অটো-সেভ চালু করবেন?`)}
                        {pendingAction.type === 'manual_sync' &&
                          `এখনই গুগল ড্রাইভে "${DRIVE_BACKUP_FILENAME}" আপডেট করবেন?`}
                        {pendingAction.type === 'merge_restore' &&
                          'গুগল ড্রাইভের ডেটার সাথে লোকাল ডেটা মার্জ (Merge) করবেন?'}
                        {pendingAction.type === 'restore_replace' &&
                          'গুগল ড্রাইভের ডেটা দিয়ে বর্তমান ডিভাইসের ডেটা প্রতিস্থাপন করবেন?'}
                      </h4>
                      <p className="text-xs text-[#92400E] leading-relaxed">
                        {pendingAction.type === 'delete_backup' &&
                          'এই কাজটি গুগল ড্রাইভ থেকে ব্যাকআপ ফাইলটি স্থায়ীভাবে মুছে ফেলবে (লোকাল ডেটা অক্ষত থাকবে)।'}
                        {pendingAction.type === 'enable_autosync' &&
                          `এতে ${localStats.sessionsCount} টি চ্যাট, ${localStats.bookmarksCount} টি বুকমার্ক ও বিশ্ববিদ্যালয়ের দিন-${localStats.universityDay} প্রগ্রেস প্রতি ৫ সেকেন্ডে স্বয়ংক্রিয়ভাবে গুগল ড্রাইভে সংরক্ষিত ও আপডেট হবে।`}
                        {pendingAction.type === 'manual_sync' &&
                          `আপনার বর্তমান ${localStats.sessionsCount} টি চ্যাট, ${localStats.bookmarksCount} টি বুকমার্ক ও দিন-${localStats.universityDay} প্রগ্রেস ড্রাইভ ফাইলে লেখা হবে।`}
                        {pendingAction.type === 'merge_restore' &&
                          'লোকাল ও ড্রাইভের উভয় চ্যাট ও বুকমার্ক একসাথে যুক্ত করা হবে যাতে কোনো তথ্য না হারায়।'}
                        {pendingAction.type === 'restore_replace' &&
                          'বর্তমান ডিভাইসের লোকাল সেশন ও বুকমার্ক ড্রাইভের সংরক্ষিত সংস্করণ দিয়ে বদলে ফেলা হবে।'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      disabled={isExecutingAction}
                      onClick={() => onSetPendingAction(null)}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#5E584B] bg-white hover:bg-[#F4EFE4] border border-[#DDD3BF] cursor-pointer"
                    >
                      বাতিল (Cancel)
                    </button>

                    {pendingAction.type === 'enable_autosync' && pendingAction.hasExistingRemote && (
                      <button
                        type="button"
                        disabled={isExecutingAction}
                        onClick={() => runConfirmed(onConfirmMergeRestore)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#1D5E3C] text-white hover:bg-[#164A2F] shadow-xs cursor-pointer disabled:opacity-60"
                      >
                        {isExecutingAction && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        <span>ড্রাইভের সাথে মার্জ ও অটো-সিঙ্ক চালু</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={isExecutingAction}
                      onClick={() => {
                        if (pendingAction.type === 'enable_autosync') {
                          runConfirmed(onConfirmEnableAutoSync);
                        } else if (pendingAction.type === 'manual_sync') {
                          runConfirmed(onConfirmManualSync);
                        } else if (pendingAction.type === 'merge_restore') {
                          runConfirmed(onConfirmMergeRestore);
                        } else if (pendingAction.type === 'restore_replace') {
                          runConfirmed(onConfirmReplaceRestore);
                        } else if (pendingAction.type === 'delete_backup') {
                          runConfirmed(onConfirmDeleteBackup);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white shadow-xs cursor-pointer disabled:opacity-60 ${
                        pendingAction.type === 'delete_backup'
                          ? 'bg-[#B83E3E] hover:bg-[#992F2F]'
                          : 'bg-[#14342B] hover:bg-[#1E4D3E]'
                      }`}
                    >
                      {isExecutingAction && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>
                        {pendingAction.type === 'delete_backup'
                          ? 'হ্যাঁ, ড্রাইভ ফাইল মুছুন (Confirm Delete)'
                          : 'নিশ্চিত করুন (Confirm)'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {/* Manual Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EAE2D2]">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={() => onSetPendingAction({ type: 'manual_sync' })}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-[#14342B] text-[#FAF7F0] hover:bg-[#1E4D3E] shadow-xs cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-[#E6D4B8] ${isSyncing ? 'animate-spin' : ''}`} />
                    <span>এখনই ড্রাইভে সেভ করুন</span>
                  </button>

                  {driveFileMeta && (
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() => onSetPendingAction({ type: 'merge_restore' })}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-[#FAF4E6] text-[#6C5328] hover:bg-[#F2E8D2] border border-[#E0C9A6] cursor-pointer disabled:opacity-60"
                    >
                      <DownloadCloud className="w-3.5 h-3.5 text-[#855D28]" />
                      <span>ড্রাইভ থেকে রিস্টোর/মার্জ</span>
                    </button>
                  )}
                </div>

                {driveFileMeta && (
                  <button
                    type="button"
                    disabled={isSyncing}
                    onClick={() => onSetPendingAction({ type: 'delete_backup' })}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#7E2D2D] bg-[#FDF2F2] hover:bg-[#FBE4E4] border border-[#F1C8C8] cursor-pointer disabled:opacity-60"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>ব্যাকআপ মুছুন</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
