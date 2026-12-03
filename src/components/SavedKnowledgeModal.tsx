import React, { useState, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  X,
  BookmarkCheck,
  Bookmark,
  Trash2,
  Search,
  FileDown,
  ExternalLink,
  Edit2,
  Check,
  BookOpen,
  Sparkles,
  GraduationCap,
  Layers,
  Printer,
} from 'lucide-react';
import { SavedKnowledgeBookmark, removeBookmark, updateBookmarkNote } from '../utils/bookmarks';
import { exportQnAToPdf } from '../utils/pdfExport';

interface SavedKnowledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarks: SavedKnowledgeBookmark[];
  onBookmarksChange: (updated: SavedKnowledgeBookmark[]) => void;
  onSelectBookmarkPrompt?: (questionText: string) => void;
}

export const SavedKnowledgeModal: React.FC<SavedKnowledgeModalProps> = ({
  isOpen,
  onClose,
  bookmarks,
  onBookmarksChange,
  onSelectBookmarkPrompt,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteInput, setNoteInput] = useState('');
  const [expandedBookmarkId, setExpandedBookmarkId] = useState<string | null>(null);
  const [exportingId, setExportingId] = useState<string | null>(null);

  const filteredBookmarks = useMemo(() => {
    if (!searchQuery.trim()) return bookmarks;
    const q = searchQuery.toLowerCase();
    return bookmarks.filter(
      (b) =>
        b.question.toLowerCase().includes(q) ||
        b.fullAnswer.toLowerCase().includes(q) ||
        (b.customNote && b.customNote.toLowerCase().includes(q)) ||
        (b.specialtyId && b.specialtyId.toLowerCase().includes(q))
    );
  }, [bookmarks, searchQuery]);

  if (!isOpen) return null;

  const handleDelete = (id: string) => {
    const updated = removeBookmark(id);
    onBookmarksChange(updated);
  };

  const handleStartEditNote = (b: SavedKnowledgeBookmark) => {
    setEditingNoteId(b.id);
    setNoteInput(b.customNote || '');
  };

  const handleSaveNote = (id: string) => {
    const updated = updateBookmarkNote(id, noteInput);
    onBookmarksChange(updated);
    setEditingNoteId(null);
  };

  const handleExportPdf = async (b: SavedKnowledgeBookmark) => {
    if (exportingId) return;
    setExportingId(b.id);
    try {
      await exportQnAToPdf({
        question: b.question,
        answer: b.fullAnswer,
        division: b.division,
        timestamp: b.savedAt,
      });
    } catch (err) {
      console.error('Failed to export saved knowledge PDF:', err);
    } finally {
      setExportingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        className="bg-[#FDFBF7] border border-[#E4DCB8] rounded-2xl sm:rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#1E2922]"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#14342B] text-[#FFFFFF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#234A3F] flex items-center justify-center text-[#E0C9A6]">
              <BookmarkCheck className="w-5 h-5 text-[#E6D4B8]" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-serif font-semibold text-[#FDFBF7]">
                সংরক্ষিত জ্ঞান ও বুকমার্কস (Saved Knowledge)
              </h3>
              <p className="text-[11px] text-[#C4D5CB]">
                আপনার গবেষণাকৃত ও বুকমার্ক করা মূল্যবান ইসলামিক উত্তরসমূহ এক নজরে
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#C4D5CB] hover:text-[#FFFFFF] hover:bg-[#234A3F] transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Stats Bar */}
        <div className="p-4 bg-[#F7F2E6] border-b border-[#EAE2CE] flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#7A7260]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="সংরক্ষিত প্রশ্ন বা উত্তর খুঁজুন..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-[#D5C9B3] rounded-xl text-xs text-[#2A261D] focus:outline-hidden focus:ring-1 focus:ring-[#14342B]"
            />
          </div>

          <div className="text-xs font-semibold text-[#665D4D] bg-[#EFE9DC] px-3 py-2 rounded-xl border border-[#DCD1BC]">
            মোট সংরক্ষিত: <span className="font-bold text-[#14342B]">{bookmarks.length}</span> টি
          </div>
        </div>

        {/* Bookmarks List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {filteredBookmarks.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#EFE9DC] flex items-center justify-center text-[#8C7A5B] mb-3">
                <Bookmark className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-[#14342B] text-base mb-1">
                কোনো সংরক্ষিত জ্ঞান পাওয়া যায়নি
              </h4>
              <p className="text-xs text-[#6F6756] max-w-sm mx-auto">
                চ্যাট চলাকালীন যেকোনো উত্তর থেকে বুকমার্ক (Bookmark) আইকনে ক্লিক করে তা এখানে চিরতরে সংরক্ষণ করতে পারেন।
              </p>
            </div>
          ) : (
            filteredBookmarks.map((b) => {
              const isExpanded = expandedBookmarkId === b.id;
              const isEditing = editingNoteId === b.id;

              return (
                <div
                  key={b.id}
                  className="bg-white border border-[#E4DCB8] rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-[#14342B] text-[#E6D4B8] text-[10px] font-bold uppercase">
                          {b.division === 'dayee' ? 'দাঈ প্রশিক্ষণ' : 'সার্বজনীন'}
                        </span>
                        {b.specialtyId && (
                          <span className="px-2 py-0.5 rounded-md bg-[#EFE9DC] text-[#14342B] text-[10px] font-semibold uppercase">
                            {b.specialtyId.replace('_', ' ')}
                          </span>
                        )}
                        <span className="text-[10px] text-[#8C8472]">
                          সংরক্ষিত: {new Date(b.savedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="font-serif font-bold text-sm sm:text-base text-[#14342B]">
                        {b.question}
                      </h4>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleExportPdf(b)}
                        disabled={exportingId === b.id}
                        className="p-1.5 rounded-lg bg-[#FAF4E6] text-[#78511E] hover:text-[#503412] hover:bg-[#F2E8D2] transition-colors cursor-pointer"
                        title="PDF হিসেবে ডাউনলোড করুন"
                      >
                        <FileDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(b.id)}
                        className="p-1.5 rounded-lg bg-[#FBEAEA] text-[#903232] hover:bg-[#F5D6D6] transition-colors cursor-pointer"
                        title="বুকমার্ক মুছে ফেলুন"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Answer Preview / Full view */}
                  <div className="text-xs sm:text-sm text-[#3E382E] leading-relaxed bg-[#FAF8F3] p-3.5 rounded-xl border border-[#EFE8D6]">
                    {isExpanded ? (
                      <div className="prose prose-sm max-w-none text-[#3E382E]">
                        <ReactMarkdown>{b.fullAnswer}</ReactMarkdown>
                      </div>
                    ) : (
                      <p>{b.answerSnippet}</p>
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedBookmarkId(isExpanded ? null : b.id)}
                      className="mt-2 text-[11px] font-bold text-[#14342B] hover:underline cursor-pointer flex items-center gap-1"
                    >
                      {isExpanded ? 'সংক্ষিপ্ত রূপ দেখুন ▲' : 'সম্পূর্ণ উত্তর পড়ুন ▼'}
                    </button>
                  </div>

                  {/* Personal Note Section */}
                  <div className="pt-2 border-t border-[#F2ECE0] flex flex-col gap-1.5">
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={noteInput}
                          onChange={(e) => setNoteInput(e.target.value)}
                          placeholder="ব্যক্তিগত নোট বা মন্তব্য লিখুন..."
                          className="flex-1 px-3 py-1.5 bg-[#FAF7F0] border border-[#D5C9B3] rounded-lg text-xs text-[#2A261D]"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveNote(b.id)}
                          className="px-3 py-1.5 bg-[#14342B] text-white rounded-lg text-xs font-bold"
                        >
                          সংরক্ষণ
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#6F6756] italic">
                          {b.customNote ? `নোট: ${b.customNote}` : 'কোনো ব্যক্তিগত নোট নেই'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleStartEditNote(b)}
                          className="text-[11px] font-semibold text-[#855D28] hover:underline cursor-pointer flex items-center gap-1"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>{b.customNote ? 'নোট সম্পাদনা' : 'নোট যোগ করুন'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
