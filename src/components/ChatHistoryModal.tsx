import React, { useState, useMemo, useRef } from 'react';
import {
  History,
  X,
  Plus,
  Search,
  Trash2,
  Edit2,
  Check,
  FileDown,
  Upload,
  Clock,
  MessageSquare,
  Sparkles,
  GraduationCap,
  Layers,
  ArrowRight,
  AlertTriangle,
  Download,
  CheckCircle2,
} from 'lucide-react';
import { ChatSession, AppDivision } from '../types';
import { exportConversationToPdf } from '../utils/pdfExport';
import { ISLAMIC_SPECIALTIES } from '../data/specialtiesData';
import {
  loadChatSessions,
  renameSession,
  deleteSession,
  clearAllSessions,
  exportHistoryAsJson,
  importHistoryFromJson,
} from '../utils/chatHistory';

interface ChatHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (session: ChatSession) => void;
  onNewChat: () => void;
  onSessionsChange: (updatedSessions: ChatSession[]) => void;
}

export const ChatHistoryModal: React.FC<ChatHistoryModalProps> = ({
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
  onSessionsChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingSessionId, setEditingSessionId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [exportingPdfId, setExportingPdfId] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredSessions = useMemo(() => {
    if (!searchQuery.trim()) return sessions;
    const q = searchQuery.toLowerCase();
    return sessions.filter((s) => {
      const matchTitle = s.title.toLowerCase().includes(q);
      const matchSpecialty = s.specialtyId && s.specialtyId.toLowerCase().includes(q);
      const matchMessages = s.messages.some((m) =>
        m.content.toLowerCase().includes(q)
      );
      return matchTitle || matchSpecialty || matchMessages;
    });
  }, [sessions, searchQuery]);

  // Group sessions by date
  const groupedSessions = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const yesterdayStart = todayStart - 86400000;
    const weekStart = todayStart - 86400000 * 7;

    const today: ChatSession[] = [];
    const yesterday: ChatSession[] = [];
    const thisWeek: ChatSession[] = [];
    const older: ChatSession[] = [];

    for (const sess of filteredSessions) {
      const time = sess.updatedAt || sess.createdAt || 0;
      if (time >= todayStart) {
        today.push(sess);
      } else if (time >= yesterdayStart) {
        yesterday.push(sess);
      } else if (time >= weekStart) {
        thisWeek.push(sess);
      } else {
        older.push(sess);
      }
    }

    return [
      { label: 'আজ (Today)', list: today },
      { label: 'গতকাল (Yesterday)', list: yesterday },
      { label: 'বিগত ৭ দিন (Previous 7 Days)', list: thisWeek },
      { label: 'পূর্ববর্তী সংরক্ষণ (Older Sessions)', list: older },
    ].filter((g) => g.list.length > 0);
  }, [filteredSessions]);

  if (!isOpen) return null;

  const handleStartRename = (session: ChatSession, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingSessionId(session.id);
    setEditTitle(session.title);
  };

  const handleSaveRename = (sessionId: string, e?: React.MouseEvent | React.FormEvent) => {
    if (e) e.stopPropagation();
    if (editTitle.trim()) {
      const updated = renameSession(sessionId, editTitle);
      onSessionsChange(updated);
    }
    setEditingSessionId(null);
  };

  const handleDelete = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = deleteSession(sessionId);
    onSessionsChange(updated);
    setSessionToDelete(null);
  };

  const handleClearAll = () => {
    clearAllSessions();
    onSessionsChange([]);
    setShowClearConfirm(false);
    onNewChat();
  };

  const handleExportPdf = async (session: ChatSession, e: React.MouseEvent) => {
    e.stopPropagation();
    if (exportingPdfId) return;
    setExportingPdfId(session.id);
    try {
      await exportConversationToPdf({
        messages: session.messages,
        division: session.division,
        sessionTitle: session.title,
        timestamp: session.updatedAt || session.createdAt,
      });
    } catch (err) {
      console.error('Failed to export PDF:', err);
    } finally {
      setExportingPdfId(null);
    }
  };

  const handleExportBackup = () => {
    const jsonStr = exportHistoryAsJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `The_AI_Daee_Chat_History_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const result = importHistoryFromJson(content);
        if (result.success) {
          const reloaded = loadChatSessions();
          onSessionsChange(reloaded);
          setImportStatus(`সফলভাবে ${result.count}টি চ্যাট রিস্টোর করা হয়েছে`);
          setTimeout(() => setImportStatus(null), 3500);
        } else {
          setImportStatus(result.error || 'ইমপোর্ট ব্যর্থ হয়েছে');
          setTimeout(() => setImportStatus(null), 4000);
        }
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatTimestamp = (ts: number) => {
    try {
      const d = new Date(ts);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' • ' + d.toLocaleDateString();
    } catch {
      return '';
    }
  };

  const getSpecialtyLabel = (specialtyId?: string | null) => {
    if (!specialtyId) return null;
    const spec = ISLAMIC_SPECIALTIES.find((s) => s.id === specialtyId);
    return spec ? spec.titleBn : specialtyId;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl h-[88vh] max-h-[750px] bg-[#FBF9F5] rounded-3xl border border-[#D5C7B0] shadow-2xl flex flex-col overflow-hidden text-[#242724]">
        {/* Header */}
        <div className="px-5 py-4 bg-[#14342B] text-[#FAF7F0] flex items-center justify-between border-b border-[#2B6654]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E6D4B8]/15 border border-[#E6D4B8]/30 flex items-center justify-center text-[#E6D4B8]">
              <History className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-[#FAF7F0] tracking-wide">
                  সংরক্ষিত চ্যাট ইতিহাস ও গবেষণা
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E6D4B8]/20 text-[#E6D4B8] border border-[#E6D4B8]/30">
                  {sessions.length}টি অধিবেশন
                </span>
              </div>
              <p className="text-xs text-[#C5BBAA] font-arabic mt-0.5">
                سجل المحادثات والبحوث الشرعية المحفوظة
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onNewChat();
                onClose();
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E6D4B8] text-[#14342B] hover:bg-[#FAF7F0] text-xs font-bold transition-all cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>নতুন কথোপকথন</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Action & Search Bar */}
        <div className="p-4 sm:px-6 bg-[#FFFFFF] border-b border-[#EAE2D2] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8472]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="সংরক্ষিত কথোপকথনে খুঁজুন (প্রশ্ন, বিষয় বা উত্তর)..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-[#F8F5EE] border border-[#DDD3BF] rounded-xl focus:outline-hidden focus:border-[#183B2B] text-[#242724] placeholder-[#8C8472]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C8472] hover:text-[#242724]"
              >
                মুছুন
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onNewChat();
                onClose();
              }}
              className="sm:hidden flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#14342B] text-[#FAF7F0] text-xs font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>নতুন চ্যাট</span>
            </button>

            <button
              type="button"
              onClick={handleExportBackup}
              title="সকল চ্যাট ইতিহাস JSON ব্যাকআপ ফাইল হিসেবে ডাউনলোড করুন"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#F2ECE0] text-[#464A40] hover:bg-[#E5DDCB] text-xs font-medium border border-[#DDD3BF] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#6C6353]" />
              <span className="hidden md:inline">ব্যাকআপ</span>
            </button>

            <label
              title="পূর্ববর্তী ব্যাকআপ JSON থেকে হিস্ট্রি রিস্টোর করুন"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#F2ECE0] text-[#464A40] hover:bg-[#E5DDCB] text-xs font-medium border border-[#DDD3BF] transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-[#6C6353]" />
              <span className="hidden md:inline">রিস্টোর</span>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>

            {sessions.length > 0 && (
              <button
                type="button"
                onClick={() => setShowClearConfirm(true)}
                title="সকল ইতিহাস মুছে ফেলুন"
                className="p-2 rounded-xl bg-[#FEE2E2] hover:bg-[#FCA5A5] text-[#991B1B] text-xs transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Status notification if imported */}
        {importStatus && (
          <div className="px-6 py-2 bg-[#E6F4EA] border-b border-[#B8E2C6] text-xs text-[#137333] font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{importStatus}</span>
          </div>
        )}

        {/* Confirm Clear Modal */}
        {showClearConfirm && (
          <div className="p-4 bg-[#FEF2F2] border-b border-[#FCA5A5] text-xs text-[#991B1B] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle className="w-4 h-4 shrink-0 text-[#DC2626]" />
              <span>আপনি কি নিশ্চিত যে সকল সংরক্ষিত চ্যাট মুছে ফেলতে চান? এটি পূর্বাবস্থায় ফিরিয়ে আনা সম্ভব নয়।</span>
            </div>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={handleClearAll}
                className="px-3 py-1 rounded-lg bg-[#DC2626] text-white font-bold hover:bg-[#B91C1C] cursor-pointer"
              >
                হ্যাঁ, মুছুন
              </button>
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-3 py-1 rounded-lg bg-[#E5E7EB] text-[#374151] font-semibold hover:bg-[#D1D5DB] cursor-pointer"
              >
                বাতিল
              </button>
            </div>
          </div>
        )}

        {/* Session List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {sessions.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-14 h-14 mx-auto rounded-3xl bg-[#EAE2D2] text-[#8C8472] flex items-center justify-center mb-4">
                <MessageSquare className="w-7 h-7 text-[#6C6353]" />
              </div>
              <h3 className="text-base font-bold text-[#183B2B] mb-1">
                কোনো সংরক্ষিত চ্যাট নেই
              </h3>
              <p className="text-xs text-[#6C6353] max-w-sm mx-auto mb-5 leading-relaxed">
                আপনার কথোপকথন স্বয়ংক্রিয়ভাবে এখানে সংরক্ষিত হবে, যাতে আপনি যেকোনো সময় পূর্ববর্তী ইসলামী গবেষণা ও প্রশ্নোত্তর পর্যালোচনা করতে পারেন।
              </p>
              <button
                type="button"
                onClick={() => {
                  onNewChat();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#14342B] text-[#FAF7F0] hover:bg-[#1C463A] font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>নতুন কথোপকথন শুরু করুন</span>
              </button>
            </div>
          ) : filteredSessions.length === 0 ? (
            <div className="text-center py-12 px-4 text-[#8C8472]">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium">কোনো ফলাফল পাওয়া যায়নি</p>
              <p className="text-xs mt-1">ভিন্ন শব্দ দিয়ে সন্ধান করুন।</p>
            </div>
          ) : (
            groupedSessions.map((group) => (
              <div key={group.label} className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#8C8472] px-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{group.label}</span>
                  <span className="text-[10px] font-normal text-[#A39986]">
                    ({group.list.length})
                  </span>
                </div>

                <div className="space-y-2">
                  {group.list.map((session) => {
                    const isCurrent = session.id === currentSessionId;
                    const isEditing = session.id === editingSessionId;
                    const specialtyName = getSpecialtyLabel(session.specialtyId);

                    return (
                      <div
                        key={session.id}
                        onClick={() => {
                          if (!isEditing) {
                            onSelectSession(session);
                            onClose();
                          }
                        }}
                        className={`group p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          isCurrent
                            ? 'bg-[#FFFFFF] border-[#183B2B] shadow-sm ring-1 ring-[#183B2B]/20'
                            : 'bg-[#FAF8F3] border-[#E8DFC9] hover:bg-[#FFFFFF] hover:border-[#D5C7B0]'
                        }`}
                      >
                        {/* Left Side: Session Title & Meta */}
                        <div className="flex-1 min-w-0">
                          {isEditing ? (
                            <div
                              className="flex items-center gap-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleSaveRename(session.id);
                                  if (e.key === 'Escape') setEditingSessionId(null);
                                }}
                                autoFocus
                                className="px-2.5 py-1 text-xs sm:text-sm bg-[#FFFFFF] border border-[#183B2B] rounded-lg w-full focus:outline-hidden"
                              />
                              <button
                                type="button"
                                onClick={(e) => handleSaveRename(session.id, e)}
                                className="p-1.5 rounded-lg bg-[#183B2B] text-white hover:bg-[#14342B]"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingSessionId(null);
                                }}
                                className="p-1.5 rounded-lg bg-[#E5DDCB] text-[#464A40] hover:bg-[#D4CBB8]"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs sm:text-sm font-bold text-[#183B2B] truncate group-hover:text-[#14342B]">
                                {session.title}
                              </h4>
                              {isCurrent && (
                                <span className="inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-[#183B2B] text-[#E6D4B8] shrink-0">
                                  বর্তমান
                                </span>
                              )}
                            </div>
                          )}

                          {/* Meta Tags */}
                          <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-[10px] text-[#6C6353]">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EDE6D8] font-medium text-[#464A40]">
                              <MessageSquare className="w-2.5 h-2.5" />
                              <span>{session.messages.length} বার্তা</span>
                            </span>

                            {session.division === 'dayee' ? (
                              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#E2ECE5] text-[#14342B] font-semibold border border-[#BFD4C6]">
                                <GraduationCap className="w-2.5 h-2.5" />
                                <span>দাঈ প্রশিক্ষণ</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#FAF4E6] text-[#855D28] font-semibold border border-[#E0C9A6]">
                                <Sparkles className="w-2.5 h-2.5" />
                                <span>সার্বজনীন</span>
                              </span>
                            )}

                            {specialtyName && (
                              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#14342B]/10 text-[#14342B] font-semibold border border-[#14342B]/20">
                                <Layers className="w-2.5 h-2.5 text-[#14342B]" />
                                <span className="truncate max-w-[120px]">{specialtyName}</span>
                              </span>
                            )}

                            <span className="text-[#8C8472] ml-1">
                              {formatTimestamp(session.updatedAt || session.createdAt)}
                            </span>
                          </div>
                        </div>

                        {/* Right Side: Action Buttons */}
                        <div
                          className="flex items-center gap-1 self-end sm:self-center shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={(e) => handleStartRename(session, e)}
                            title="শিরোনাম পরিবর্তন করুন"
                            className="p-1.5 rounded-lg text-[#6C6353] hover:text-[#183B2B] hover:bg-[#EDE6D8] transition-colors cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleExportPdf(session, e)}
                            disabled={exportingPdfId === session.id}
                            title="এই অধিবেশনের A4 PDF দলিল ডাউনলোড করুন"
                            className="p-1.5 rounded-lg text-[#6C6353] hover:text-[#183B2B] hover:bg-[#EDE6D8] transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <FileDown className="w-3.5 h-3.5" />
                          </button>

                          {sessionToDelete === session.id ? (
                            <div className="flex items-center gap-1 bg-[#FEE2E2] px-2 py-1 rounded-lg border border-[#FCA5A5] animate-in fade-in">
                              <span className="text-[10px] text-[#991B1B] font-bold">মুছবেন?</span>
                              <button
                                type="button"
                                onClick={(e) => handleDelete(session.id, e)}
                                className="px-1.5 py-0.5 rounded bg-[#DC2626] text-white text-[10px] font-bold hover:bg-[#B91C1C]"
                              >
                                হ্যাঁ
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSessionToDelete(null);
                                }}
                                className="px-1.5 py-0.5 rounded bg-[#E5E7EB] text-[#374151] text-[10px]"
                              >
                                না
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSessionToDelete(session.id);
                              }}
                              title="এই অধিবেশন মুছে ফেলুন"
                              className="p-1.5 rounded-lg text-[#A33C3C] hover:text-[#DC2626] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => {
                              onSelectSession(session);
                              onClose();
                            }}
                            className="ml-1 p-1.5 rounded-lg bg-[#183B2B]/10 text-[#183B2B] hover:bg-[#183B2B] hover:text-[#FAF7F0] transition-colors cursor-pointer"
                            title="এই কথোপকথনে যান"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F2EDE2] border-t border-[#EAE2D2] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8C8472]">
          <p>
            💡 প্রতিটি প্রশ্ন ও উত্তর স্বয়ংক্রিয়ভাবে সংরক্ষিত থাকে। যেকোনো অধিবেশন নির্বাচন করে পুনরায় শুরু বা A4 PDF ডাউনলোড করুন।
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#DDD3BF] text-[#242724] hover:bg-[#CFC3AC] font-semibold transition-colors cursor-pointer shrink-0"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
