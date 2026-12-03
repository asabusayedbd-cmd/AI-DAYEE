import React, { useState, useMemo } from 'react';
import {
  X,
  Sparkles,
  BookOpen,
  Scale,
  ShieldCheck,
  Heart,
  Globe,
  Coins,
  Dna,
  Compass,
  GraduationCap,
  Landmark,
  Utensils,
  Search,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Layers,
  Award,
  BookMarked,
  HelpCircle,
} from 'lucide-react';
import { ISLAMIC_SPECIALTIES } from '../data/specialtiesData';
import { IslamicSpecialty } from '../types';

interface SpecialtiesHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSpecialtyId?: string | null;
  onSelectSpecialty: (specialtyId: string | null) => void;
  onSelectPrompt: (promptText: string) => void;
}

export const SpecialtiesHubModal: React.FC<SpecialtiesHubModalProps> = ({
  isOpen,
  onClose,
  activeSpecialtyId,
  onSelectSpecialty,
  onSelectPrompt,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'foundational' | 'jurisprudential' | 'contemporary' | 'pastoral'
  >('all');
  const [inspectedSpecialtyId, setInspectedSpecialtyId] = useState<string>(
    activeSpecialtyId || ISLAMIC_SPECIALTIES[0].id
  );

  const filteredSpecialties = useMemo(() => {
    return ISLAMIC_SPECIALTIES.filter((s) => {
      const matchesCategory =
        selectedCategory === 'all' || s.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.titleBn.toLowerCase().includes(q) ||
        s.arabicTitle.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.descriptionBn.toLowerCase().includes(q) ||
        s.classicalScholars.some((c) => c.toLowerCase().includes(q)) ||
        s.sampleQueries.some(
          (sq) =>
            sq.title.toLowerCase().includes(q) ||
            sq.titleBn.toLowerCase().includes(q) ||
            sq.prompt.toLowerCase().includes(q)
        );
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const currentSpecialty = useMemo(() => {
    return (
      ISLAMIC_SPECIALTIES.find((s) => s.id === inspectedSpecialtyId) ||
      filteredSpecialties[0] ||
      ISLAMIC_SPECIALTIES[0]
    );
  }, [inspectedSpecialtyId, filteredSpecialties]);

  if (!isOpen) return null;

  const renderIcon = (name: string, className = 'w-5 h-5') => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      case 'BookOpen':
        return <BookOpen className={className} />;
      case 'Scale':
        return <Scale className={className} />;
      case 'Dna':
        return <Dna className={className} />;
      case 'Coins':
        return <Coins className={className} />;
      case 'Globe':
        return <Globe className={className} />;
      case 'Heart':
        return <Heart className={className} />;
      case 'Compass':
        return <Compass className={className} />;
      case 'GraduationCap':
        return <GraduationCap className={className} />;
      case 'Landmark':
        return <Landmark className={className} />;
      case 'Utensils':
        return <Utensils className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const handleActivateSpecialty = (specId: string) => {
    onSelectSpecialty(specId);
  };

  const handleLaunchQuery = (prompt: string, specId: string) => {
    onSelectSpecialty(specId);
    onSelectPrompt(prompt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl h-[92vh] max-h-[850px] bg-[#FBF9F5] rounded-3xl border border-[#D5C7B0] shadow-2xl flex flex-col overflow-hidden text-[#242724]">
        {/* Header */}
        <div className="px-6 py-4.5 bg-[#14342B] text-[#FAF7F0] flex items-center justify-between border-b border-[#2B6654] relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E6D4B8]/15 border border-[#E6D4B8]/30 flex items-center justify-center text-[#E6D4B8]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-[#FAF7F0] tracking-wide">
                  ইসলামি শাস্ত্রীয় বিশেষায়ন ও গবেষণা একাডেমি
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E6D4B8]/20 text-[#E6D4B8] border border-[#E6D4B8]/30">
                  ১৪টি বিশেষায়িত অনুষদ
                </span>
              </div>
              <p className="text-xs text-[#C5BBAA] font-arabic mt-0.5">
                الموسوعة التخصصية للعلوم الشرعية والمعارف المعاصرة
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="p-4 sm:px-6 bg-[#FFFFFF] border-b border-[#EAE2D2] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C8472]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="যেকোনো শাস্ত্র, বিষয় (যেমন: রিবা, জিন এডিটিং, কসমোলজি, তাফসীর)..."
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

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs">
            {[
              { id: 'all', label: 'সকল অনুষদ (All)' },
              { id: 'foundational', label: 'মৌলিক শাস্ত্র (Foundational)' },
              { id: 'jurisprudential', label: 'ফিকহ্ ও বিধান (Jurisprudence)' },
              { id: 'contemporary', label: 'সমসাময়িক ও বিজ্ঞান (Modern)' },
              { id: 'pastoral', label: 'দাওয়াহ্ ও আত্মশুদ্ধি (Pastoral)' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#183B2B] text-[#FAF7F0] shadow-xs'
                    : 'bg-[#F2ECE0] text-[#6C6353] hover:bg-[#E5DDCB]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Split Layout: Left List of Specialties, Right Deep Specialty Detail */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#EAE2D2] overflow-hidden">
          {/* Left Column: Specialties Navigation */}
          <div className="md:col-span-5 h-full overflow-y-auto p-3 sm:p-4 space-y-2 bg-[#FAF7F1]">
            <div className="flex items-center justify-between px-2 mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C8472]">
                শাস্ত্রীয় অনুষদ তালিকা ({filteredSpecialties.length})
              </span>
              {activeSpecialtyId && (
                <button
                  type="button"
                  onClick={() => onSelectSpecialty(null)}
                  className="text-[11px] text-[#A33C3C] hover:underline font-medium"
                >
                  ফিল্টার রিসেট
                </button>
              )}
            </div>

            {filteredSpecialties.length === 0 ? (
              <div className="text-center py-12 px-4 text-[#8C8472]">
                <HelpCircle className="w-8 h-8 mx-auto mb-2 opacity-60" />
                <p className="text-sm font-medium">কোনো অনুষদ বা বিষয় মেলেনি</p>
                <p className="text-xs mt-1">ভিন্ন শব্দ দিয়ে অনুসন্ধান করুন।</p>
              </div>
            ) : (
              filteredSpecialties.map((spec) => {
                const isInspected = spec.id === inspectedSpecialtyId;
                const isActiveInChat = spec.id === activeSpecialtyId;

                return (
                  <div
                    key={spec.id}
                    onClick={() => setInspectedSpecialtyId(spec.id)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 relative ${
                      isInspected
                        ? 'bg-[#FFFFFF] border-[#183B2B] shadow-sm'
                        : 'bg-[#FAF8F3] border-[#E8DFC9] hover:bg-[#FFFFFF] hover:border-[#D5C7B0]'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isActiveInChat
                          ? 'bg-[#183B2B] text-[#FAF7F0]'
                          : isInspected
                          ? 'bg-[#183B2B]/10 text-[#183B2B]'
                          : 'bg-[#ECE5D5] text-[#6C6353]'
                      }`}
                    >
                      {renderIcon(spec.iconName, 'w-4.5 h-4.5')}
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs sm:text-sm font-bold text-[#183B2B] truncate">
                          {spec.titleBn}
                        </h4>
                        {isActiveInChat && (
                          <span className="inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-[#183B2B] text-[#E6D4B8]">
                            সক্রিয়
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-arabic text-[#8A7963] truncate mt-0.5">
                        {spec.arabicTitle}
                      </p>
                      <p className="text-[11px] text-[#6C6353] line-clamp-1 mt-1">
                        {spec.descriptionBn}
                      </p>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 self-center shrink-0 transition-transform ${
                        isInspected
                          ? 'text-[#183B2B] translate-x-0.5'
                          : 'text-[#C5BBAA]'
                      }`}
                    />
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Deep Specialty Detail & Ready Exploration Prompts */}
          <div className="md:col-span-7 h-full overflow-y-auto p-4 sm:p-6 bg-[#FFFFFF] flex flex-col justify-between">
            {currentSpecialty ? (
              <div className="space-y-5">
                {/* Specialty Header Banner */}
                <div className="bg-gradient-to-br from-[#14342B] to-[#1E4D3E] text-[#FAF7F0] p-5 rounded-2xl border border-[#2B6654] relative shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#FAF7F0]/15 border border-[#FAF7F0]/25 flex items-center justify-center text-[#E6D4B8] shrink-0">
                        {renderIcon(currentSpecialty.iconName, 'w-6 h-6')}
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#FAF7F0]">
                          {currentSpecialty.titleBn}
                        </h3>
                        <p className="text-xs font-arabic text-[#E6D4B8] mt-0.5">
                          {currentSpecialty.arabicTitle}
                        </p>
                      </div>
                    </div>

                    {activeSpecialtyId === currentSpecialty.id ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E6D4B8] text-[#14342B] text-xs font-bold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        চ্যাটে সক্রিয়
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          handleActivateSpecialty(currentSpecialty.id)
                        }
                        className="px-3.5 py-1.5 rounded-xl bg-[#FAF7F0] text-[#14342B] hover:bg-[#E6D4B8] text-xs font-bold transition-all cursor-pointer shadow-xs shrink-0"
                      >
                        চ্যাটে এই বিশেষায়ন সক্রিয় করুন
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#E0D8CB] mt-3 leading-relaxed">
                    {currentSpecialty.descriptionBn}
                  </p>
                  <p className="text-[11px] text-[#C5BBAA] italic mt-1">
                    {currentSpecialty.description}
                  </p>
                </div>

                {/* Core Methodology & Authorities */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E8DFC9]">
                    <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-[#183B2B]">
                      <Award className="w-4 h-4 text-[#B38E46]" />
                      <span>ক্লাসিক্যাল মূল ইমাম ও কর্তৃপক্ষ:</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {currentSpecialty.classicalScholars.map((sc, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#DDD3BF] text-[#464A40] font-medium"
                        >
                          {sc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#FAF8F3] border border-[#E8DFC9]">
                    <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-[#183B2B]">
                      <BookMarked className="w-4 h-4 text-[#2D5A46]" />
                      <span>আন্তর্জাতিক সমসাময়িক একাডেমি:</span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {currentSpecialty.contemporaryCouncils.map((cc, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#DDD3BF] text-[#464A40] font-medium"
                        >
                          {cc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Usul / Foundational Rules */}
                <div className="p-4 rounded-xl bg-[#F6F2E9] border border-[#E2D6C0]">
                  <h4 className="text-xs font-bold text-[#183B2B] flex items-center gap-2 mb-1">
                    <Scale className="w-4 h-4 text-[#B38E46]" />
                    <span>শাস্ত্রীয় মূলনীতি ও তাহকীক পদ্ধতি (Core Usul):</span>
                  </h4>
                  <p className="text-xs text-[#464A40] leading-relaxed">
                    {currentSpecialty.coreMethodologyBn}
                  </p>
                  <p className="text-[11px] text-[#6C6353] italic mt-1">
                    {currentSpecialty.coreMethodology}
                  </p>
                </div>

                {/* Ready Deep Inquiries */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-[#183B2B] flex items-center gap-1.5 uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-[#B38E46]" />
                      <span>গবেষণাধর্মী নমুনা প্রশ্ন (ক্লিক করে চ্যাটে পাঠান):</span>
                    </h4>
                    <span className="text-[11px] text-[#8C8472]">
                      ১-ক্লিকে তাৎক্ষণিক অনুসন্ধান
                    </span>
                  </div>

                  <div className="space-y-2">
                    {currentSpecialty.sampleQueries.map((sq, i) => (
                      <div
                        key={i}
                        onClick={() =>
                          handleLaunchQuery(sq.prompt, currentSpecialty.id)
                        }
                        className="group p-3 rounded-xl border border-[#E8DFC9] bg-[#FAF8F3] hover:bg-[#FFFFFF] hover:border-[#183B2B] transition-all cursor-pointer flex items-center justify-between gap-3 shadow-2xs hover:shadow-xs"
                      >
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-[#183B2B] group-hover:text-[#14342B] flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-full bg-[#183B2B]/10 group-hover:bg-[#183B2B] group-hover:text-[#FAF7F0] text-[10px] flex items-center justify-center font-bold transition-colors">
                              {i + 1}
                            </span>
                            {sq.titleBn}
                          </h5>
                          <p className="text-[11px] text-[#6C6353] mt-1 line-clamp-1">
                            {sq.prompt}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#8C8472] group-hover:text-[#183B2B] group-hover:translate-x-1 transition-all shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Bottom Footer Help */}
            <div className="pt-4 mt-6 border-t border-[#EAE2D2] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8C8472]">
              <p>
                💡 যেকোনো বিশেষায়ন সক্রিয় করলে এআই স্বয়ংক্রিয়ভাবে সেই শাস্ত্রের নিখুঁত উসূল ও রেফারেন্স অনুযায়ী চিন্তা ও উত্তর দেবে।
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 rounded-xl bg-[#ECE5D5] text-[#242724] hover:bg-[#DDD3BF] font-semibold transition-colors cursor-pointer shrink-0"
              >
                বন্ধ করুন
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
