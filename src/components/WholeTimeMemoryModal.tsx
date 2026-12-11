import React, { useState, useMemo } from 'react';
import {
  Brain,
  X,
  Plus,
  Search,
  Pin,
  PinOff,
  Edit2,
  Check,
  Trash2,
  Download,
  Sparkles,
  UserCheck,
  Heart,
  BookOpen,
  Compass,
  AlertTriangle,
  Power,
} from 'lucide-react';
import { WholeTimeMemoryItem, MemoryCategory } from '../types';
import {
  addOrUpdateMemoryItem,
  togglePinMemoryItem,
  editMemoryItem,
  deleteMemoryItem,
  clearAllMemoryItems,
} from '../utils/wholeTimeMemory';

interface WholeTimeMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  memories: WholeTimeMemoryItem[];
  onMemoriesChange: (items: WholeTimeMemoryItem[]) => void;
  memoryEnabled: boolean;
  onToggleMemoryEnabled: () => void;
  sessionsCount: number;
  bookmarksCount: number;
}

const CATEGORY_META: Record<
  MemoryCategory,
  { label: string; badgeClass: string; icon: React.ComponentType<{ className?: string }> }
> = {
  profile: {
    label: 'ব্যক্তিগত পরিচয়',
    badgeClass: 'bg-[#EEF5F0] text-[#14342B] border-[#C4DDD0]',
    icon: UserCheck,
  },
  spiritual: {
    label: 'আধ্যাত্মিক যাত্রা',
    badgeClass: 'bg-[#FBF3E2] text-[#7D5318] border-[#E7D4AD]',
    icon: Heart,
  },
  study: {
    label: 'অধ্যয়ন ও গবেষণা',
    badgeClass: 'bg-[#EEF2F6] text-[#284766] border-[#CBD6E2]',
    icon: BookOpen,
  },
  question_resolved: {
    label: 'আলোচিত বিষয়',
    badgeClass: 'bg-[#F3EFE6] text-[#5C5344] border-[#DDD3BF]',
    icon: Compass,
  },
  custom: {
    label: 'সংরক্ষিত নির্দেশনা',
    badgeClass: 'bg-[#E6F2EC] text-[#184D33] border-[#BBD8C7]',
    icon: Sparkles,
  },
};

const QUICK_PIN_PRESETS = [
  'আমি একজন শিক্ষার্থী; বিজ্ঞানের সাথে কুরআনের প্রজ্ঞাপূর্ণ সমন্বয় জানতে ভালোবাসি।',
  'উত্তর সবসময় সহজ, মর্মস্পর্শী এবং অহেতুক জটিলতা ছাড়া হিকমাহর সাথে দেবেন।',
  'আমি নিয়মিত সালাত ও আত্মিক উন্নতিতে ধারাবাহিক হতে চাই।',
];

export const WholeTimeMemoryModal: React.FC<WholeTimeMemoryModalProps> = ({
  isOpen,
  onClose,
  memories,
  onMemoriesChange,
  memoryEnabled,
  onToggleMemoryEnabled,
  sessionsCount,
  bookmarksCount,
}) => {
  const [newMemoryText, setNewMemoryText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'pinned' | MemoryCategory>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredMemories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return memories.filter((m) => {
      if (activeFilter === 'pinned' && !m.pinned) return false;
      if (activeFilter !== 'all' && activeFilter !== 'pinned' && m.category !== activeFilter) {
        return false;
      }
      if (q && !m.fact.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [memories, activeFilter, searchQuery]);

  const pinnedCount = useMemo(
    () => memories.filter((m) => m.pinned).length,
    [memories]
  );

  if (!isOpen) return null;

  const handleAddMemory = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = newMemoryText.trim();
    if (!trimmed) return;
    const updated = addOrUpdateMemoryItem(trimmed, 'custom', { pinned: true });
    onMemoriesChange(updated);
    setNewMemoryText('');
  };

  const handleTogglePin = (id: string) => {
    onMemoriesChange(togglePinMemoryItem(id));
  };

  const handleStartEdit = (item: WholeTimeMemoryItem) => {
    setEditingId(item.id);
    setEditText(item.fact);
  };

  const handleSaveEdit = (id: string) => {
    if (editText.trim()) {
      onMemoriesChange(editMemoryItem(id, editText));
    }
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    onMemoriesChange(deleteMemoryItem(id));
  };

  const handleClearAll = () => {
    onMemoriesChange(clearAllMemoryItems());
    setConfirmClear(false);
  };

  const handleExportMemories = () => {
    const payload = JSON.stringify(
      {
        app: "The AI Da'ee Whole-Time Memory",
        exportedAt: new Date().toISOString(),
        memoriesCount: memories.length,
        memories,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `The_AI_Daee_WholeTime_Memory_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl h-[88vh] max-h-[760px] bg-[#FBF9F5] rounded-3xl border border-[#D5C7B0] shadow-2xl flex flex-col overflow-hidden text-[#242724]">
        {/* Header */}
        <div className="px-5 py-4 bg-[#14342B] text-[#FAF7F0] flex flex-wrap items-center justify-between gap-3 border-b border-[#2B6654]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#E6D4B8]/15 border border-[#E6D4B8]/30 flex items-center justify-center text-[#E6D4B8] shrink-0">
              <Brain className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-[#FAF7F0] tracking-wide font-serif">
                  চিরস্থায়ী হিকমাহ মেমোরি (Whole-Time Memory)
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#E6D4B8]/20 text-[#E6D4B8] border border-[#E6D4B8]/30 tabular-nums">
                  {memories.length} স্মৃতি · {sessionsCount} সেশন
                </span>
              </div>
              <p className="text-xs text-[#C5BBAA] mt-0.5 truncate">
                সকল চ্যাটের প্রেক্ষাপট, আপনার যাত্রা ও পূর্ববর্তী শিক্ষা আজীবন স্মরণ রাখা হয়
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMemoryEnabled}
              aria-pressed={memoryEnabled}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                memoryEnabled
                  ? 'bg-[#25604A] text-[#E8F7EE] border-[#458B70]'
                  : 'bg-[#463F34] text-[#DFD7C8] border-[#665C4D]'
              }`}
            >
              <Power className="w-3.5 h-3.5" />
              <span>{memoryEnabled ? 'চালু (ON)' : 'বন্ধ (OFF)'}</span>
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

        {/* Summary & Custom Memory Composer */}
        <div className="p-4 sm:px-6 bg-white border-b border-[#EAE2D2] space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center bg-[#FAF7F0] p-2.5 rounded-2xl border border-[#E7DEC9] tabular-nums">
            <div>
              <div className="text-sm font-bold text-[#14342B]">{memories.length}</div>
              <div className="text-[11px] text-[#6E6656]">মোট সংরক্ষিত স্মৃতি</div>
            </div>
            <div className="border-x border-[#E2D8C3]">
              <div className="text-sm font-bold text-[#855D28]">{pinnedCount}</div>
              <div className="text-[11px] text-[#6E6656]">পিন করা মূল তথ্য</div>
            </div>
            <div>
              <div className="text-sm font-bold text-[#14342B]">
                {sessionsCount} · {bookmarksCount}
              </div>
              <div className="text-[11px] text-[#6E6656]">সেশন ও বুকমার্ক</div>
            </div>
          </div>

          <form onSubmit={handleAddMemory} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newMemoryText}
              onChange={(e) => setNewMemoryText(e.target.value)}
              placeholder="যেকোনো ব্যক্তিগত প্রেক্ষাপট বা পছন্দ লিখে পিন করুন (যেমন: আমার নাম..., আমি এই বিষয়ে জানতে চাই...)"
              className="flex-1 px-3.5 py-2 text-xs sm:text-sm bg-[#F8F5EE] border border-[#DDD3BF] rounded-xl focus:outline-hidden focus:border-[#183B2B] text-[#242724] placeholder-[#8C8472]"
            />
            <button
              type="submit"
              disabled={!newMemoryText.trim()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#14342B] hover:bg-[#1E4D3F] disabled:opacity-40 text-[#FAF7F0] text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>স্থায়ী স্মৃতিতে যুক্ত করুন</span>
            </button>
          </form>

          {/* Quick presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-semibold text-[#786F5E] mr-1">দ্রুত পিন:</span>
            {QUICK_PIN_PRESETS.map((preset, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setNewMemoryText(preset)}
                className="px-2.5 py-1 rounded-lg bg-[#FAF7F0] hover:bg-[#F1E9D9] text-[10px] text-[#183B2B] border border-[#DFD5C2] transition-colors cursor-pointer truncate max-w-[260px]"
              >
                + {preset}
              </button>
            ))}
          </div>

          {/* Search & Category Filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-1">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C8472]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="স্মৃতিতে খুঁজুন..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F8F5EE] border border-[#DDD3BF] rounded-xl focus:outline-hidden focus:border-[#183B2B]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
              {(
                [
                  { id: 'all', label: 'সব' },
                  { id: 'pinned', label: 'পিন করা' },
                  { id: 'profile', label: 'পরিচিতি' },
                  { id: 'spiritual', label: 'আধ্যাত্মিক' },
                  { id: 'question_resolved', label: 'আলোচিত' },
                  { id: 'study', label: 'অধ্যয়ন' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    activeFilter === tab.id
                      ? 'bg-[#14342B] text-[#FAF7F0] border-[#14342B]'
                      : 'bg-[#F5EFE3] text-[#554E40] border-[#DFD5C2] hover:bg-[#ECE3D2]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              {memories.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={handleExportMemories}
                    title="স্মৃতি ব্যাকআপ ডাউনলোড"
                    className="p-1.5 rounded-lg bg-[#F2ECE0] hover:bg-[#E5DDCB] text-[#464A40] border border-[#DDD3BF] cursor-pointer shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    title="সকল স্মৃতি মুছুন"
                    className="p-1.5 rounded-lg bg-[#FEE2E2] hover:bg-[#FCA5A5] text-[#991B1B] cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Confirm Clear */}
        {confirmClear && (
          <div className="px-5 py-3 bg-[#FEF2F2] border-b border-[#FCA5A5] text-xs text-[#991B1B] flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-medium">
              <AlertTriangle className="w-4 h-4 shrink-0 text-[#DC2626]" />
              <span>সব দীর্ঘমেয়াদী স্মৃতি মুছে ফেলতে চান? (চ্যাট ইতিহাস অক্ষুণ্ণ থাকবে)</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClearAll}
                className="px-3 py-1 rounded-lg bg-[#DC2626] text-white font-bold hover:bg-[#B91C1C] cursor-pointer"
              >
                হ্যাঁ, মুছুন
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-3 py-1 rounded-lg bg-[#E5E7EB] text-[#374151] font-semibold hover:bg-[#D1D5DB] cursor-pointer"
              >
                বাতিল
              </button>
            </div>
          </div>
        )}

        {/* Memory Entries List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-2.5">
          {filteredMemories.length === 0 ? (
            <div className="text-center py-14 px-4">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-[#EAE2D2] text-[#14342B] flex items-center justify-center mb-3">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-[#183B2B] mb-1">
                {memories.length === 0
                  ? 'এখনো কোনো দীর্ঘমেয়াদী স্মৃতি তৈরি হয়নি'
                  : 'এই ফিল্টারে কোনো স্মৃতি পাওয়া যায়নি'}
              </h3>
              <p className="text-xs text-[#6C6353] max-w-md mx-auto leading-relaxed">
                প্রতিটি কথোপকথনের পর প্রজ্ঞাপূর্ণ মূল বিষয়, আপনার লক্ষ্য ও পূর্ববর্তী আলোচনা এখানে আজীবন সংরক্ষিত হবে এবং নতুন চ্যাটেও দাঈ তা স্মরণ রাখবেন।
              </p>
            </div>
          ) : (
            filteredMemories.map((item) => {
              const meta = CATEGORY_META[item.category] || CATEGORY_META.custom;
              const CatIcon = meta.icon;
              const isEditing = editingId === item.id;

              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl border transition-colors ${
                    item.pinned
                      ? 'bg-white border-[#C4B290] shadow-2xs'
                      : 'bg-[#FAF8F3] border-[#E8DFC9] hover:bg-white'
                  }`}
                >
                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveEdit(item.id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                        autoFocus
                        className="flex-1 px-3 py-1.5 text-xs sm:text-sm bg-white border border-[#183B2B] rounded-lg focus:outline-hidden"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveEdit(item.id)}
                        className="p-1.5 rounded-lg bg-[#183B2B] text-white cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="p-1.5 rounded-lg bg-[#E5DDCB] text-[#464A40] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <p className="text-xs sm:text-[13px] text-[#222823] leading-relaxed">
                          {item.fact}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[10px] text-[#7A7263]">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-semibold ${meta.badgeClass}`}
                          >
                            <CatIcon className="w-2.5 h-2.5" />
                            <span>{meta.label}</span>
                          </span>
                          {item.pinned && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#14342B] text-[#FAF7F0] font-semibold">
                              <Pin className="w-2.5 h-2.5" />
                              <span>পিন করা</span>
                            </span>
                          )}
                          <span>{new Date(item.updatedAt || item.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleTogglePin(item.id)}
                          title={item.pinned ? 'আনপিন করুন' : 'সর্বদা অগ্রাধিকার দিয়ে মনে রাখুন (Pin)'}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            item.pinned
                              ? 'bg-[#FAF2E2] text-[#855D28] hover:bg-[#F2E6CD]'
                              : 'text-[#6C6353] hover:text-[#183B2B] hover:bg-[#EDE6D8]'
                          }`}
                        >
                          {item.pinned ? <PinOff className="w-3.5 h-3.5" /> : <Pin className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStartEdit(item)}
                          title="সম্পাদনা করুন"
                          className="p-1.5 rounded-lg text-[#6C6353] hover:text-[#183B2B] hover:bg-[#EDE6D8] transition-colors cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          title="মুছে ফেলুন"
                          className="p-1.5 rounded-lg text-[#A33C3C] hover:text-[#DC2626] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F2EDE2] border-t border-[#EAE2D2] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6E6656]">
          <p>
            🧠 চিরস্থায়ী মেমোরি ব্রাউজার ও অ্যাপের স্থানীয় IndexedDB-তে সীমাহীনভাবে সংরক্ষিত থাকে—নতুন চ্যাটেও দাঈ পূর্ববর্তী যাত্রা মনে রাখবেন।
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
