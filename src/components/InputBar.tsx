import React, { useRef, useEffect, useState } from 'react';
import {
  Send,
  Loader2,
  BrainCircuit,
  Zap,
  Flame,
  ImagePlus,
  X,
  FileImage,
  Info,
  Globe,
} from 'lucide-react';
import { ThinkingPowerMode, AttachedImage } from '../types';

interface InputBarProps {
  input: string;
  setInput: (value: string) => void;
  attachedImages: AttachedImage[];
  onImagesChange: (images: AttachedImage[]) => void;
  onSend: () => void;
  isLoading: boolean;
  thinkingMode: ThinkingPowerMode;
  onSelectThinkingMode: (mode: ThinkingPowerMode) => void;
  webSearchEnabled?: boolean;
  onToggleWebSearch?: () => void;
}

export const InputBar: React.FC<InputBarProps> = React.memo(({
  input,
  setInput,
  attachedImages,
  onImagesChange,
  onSend,
  isLoading,
  thinkingMode,
  onSelectThinkingMode,
  webSearchEnabled = false,
  onToggleWebSearch,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Auto-resize textarea smoothly
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 144)}px`;
    }
  }, [input]);

  const processFiles = (files: FileList | File[]) => {
    setUploadError(null);
    const validImageFiles: File[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) {
        setUploadError('শুধুমাত্র ছবি ফাইল (PNG, JPG, WEBP) গ্রহণযোগ্য।');
        continue;
      }
      if (file.size > 15 * 1024 * 1024) {
        setUploadError('ছবির সাইজ ১৫ মেগাবাইটের কম হতে হবে।');
        continue;
      }
      validImageFiles.push(file);
    }

    if (validImageFiles.length === 0) return;

    if (attachedImages.length + validImageFiles.length > 5) {
      setUploadError('একসাথে সর্বোচ্চ ৫টি ছবি যুক্ত করা যাবে।');
      return;
    }

    const readers: Promise<AttachedImage>[] = validImageFiles.map((file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const resultStr = (e.target?.result as string) || '';
          const pureBase64 = resultStr.includes(',') ? resultStr.split(',')[1] : resultStr;
          resolve({
            id: `img-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            size: file.size,
            mimeType: file.type || 'image/jpeg',
            dataUrl: resultStr,
            data: pureBase64,
          });
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(readers).then((newImages) => {
      onImagesChange([...attachedImages, ...newImages]);
      if (fileInputRef.current) fileInputRef.current.value = '';
    });
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const handleRemoveImage = (id: string) => {
    onImagesChange(attachedImages.filter((img) => img.id !== id));
  };

  const handleClearAllImages = () => {
    onImagesChange([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && (input.trim() || attachedImages.length > 0)) {
        onSend();
      }
    }
  };

  // Clipboard paste support for screenshots
  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    const filesToProcess: File[] = [];
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.startsWith('image/')) {
        const file = items[i].getAsFile();
        if (file) filesToProcess.push(file);
      }
    }

    if (filesToProcess.length > 0) {
      processFiles(filesToProcess);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const canSubmit = !isLoading && (Boolean(input.trim()) || attachedImages.length > 0);

  const visualPresets = [
    { label: '📜 আরবি ক্যালিগ্রাফি ও আয়াত পাঠোদ্ধার', text: 'এই ক্যালিগ্রাফিতে লিখিত আরবী বাক্য পাঠোদ্ধার করুন, পূর্ণ তাশকীলসহ লিখুন এবং সূরার নাম, আয়াত নম্বর ও অর্থ ব্যাখ্যা করুন।' },
    { label: '🥩 উপাদান যাচাই (হালাল/হারাম)', text: 'এই খাদ্য বা পণ্যটির মোড়কের উপাদানসমূহ (Ingredients & E-Numbers) পুঙ্খানুপুঙ্খ পরীক্ষা করে ইসলামিক ফিকহ অনুসারে হালাল, হারাম বা সন্দেহজনক কিনা তা স্পষ্ট করুন।' },
    { label: '📖 তাফসীর ও শানে নুযূল', text: 'এই আয়াতে বর্ণিত পেক্ষাপট, ঐতিহাসিক শানে নুযূল এবং ক্লাসিক্যাল মুফাসসিরদের অভিমত প্রাঞ্জল ভাষায় বর্ণনা করুন।' },
    { label: '🔍 পাণ্ডুলিপি বা সনদ পরীক্ষা', text: 'এই প্রাচীন পাণ্ডুলিপি বা দলিলের লিপিশৈলী, লেখক ও ঐতিহাসিক প্রেক্ষাপট বিশ্লেষণ করুন।' },
  ];

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-full bg-[#FBF9F5]/95 backdrop-blur-sm border-t transition-colors pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] px-3 sm:px-6 relative ${
        isDraggingOver ? 'border-[#183B2B] bg-[#F3EFE6]' : 'border-[#E6DEC9]'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        multiple
        onChange={handleFileSelect}
        className="hidden"
        id="image-file-input"
      />

      <div className="max-w-6xl mx-auto space-y-2">
        {/* Thinking Power Mode Selector Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B6455]">
            <BrainCircuit className="w-3.5 h-3.5 text-[#183B2B] shrink-0" />
            <span className="font-serif font-semibold text-[#183B2B]">
              চিন্তন ক্ষমতা (Thinking Power):
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onToggleWebSearch && (
              <button
                type="button"
                id="web-search-toggle-btn"
                onClick={onToggleWebSearch}
                aria-pressed={webSearchEnabled}
                title="লাইভ ওয়েব সার্চ (DeepSeek-style Search): সাম্প্রতিক সংবাদ, বৈজ্ঞানিক গবেষণা ও বিশ্বস্ত তথ্যসূত্রসহ উত্তর পান"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer min-h-[34px] whitespace-nowrap border ${
                  webSearchEnabled
                    ? 'bg-[#14342B] text-[#FAF7F0] border-[#14342B] shadow-2xs'
                    : 'bg-[#EFE9DC] text-[#4E4739] border-[#DDD3BF] hover:bg-[#E7DFCE] hover:text-[#183B2B]'
                }`}
              >
                <Globe className={`w-3.5 h-3.5 shrink-0 ${webSearchEnabled ? 'text-[#A7E3C0]' : 'text-[#184D33]'}`} />
                <span>ওয়েব সার্চ</span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-sans font-bold leading-none ${
                    webSearchEnabled
                      ? 'bg-[#2C6B54] text-[#D8F5E3]'
                      : 'bg-[#E2D8C4] text-[#6B6251]'
                  }`}
                >
                  {webSearchEnabled ? 'ON' : 'Search'}
                </span>
              </button>
            )}

            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#EFE9DC] border border-[#DDD3BF]">
              <button
                type="button"
                onClick={() => onSelectThinkingMode('standard')}
                title="স্ট্যান্ডার্ড মোড: দ্রুত ও সুনির্দিষ্ট উত্তর"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer min-h-[32px] whitespace-nowrap ${
                  thinkingMode === 'standard'
                    ? 'bg-[#FFFFFF] text-[#14342B] shadow-2xs font-semibold'
                    : 'text-[#696150] hover:text-[#183B2B]'
                }`}
              >
                <Zap className="w-3 h-3 text-[#B08A37]" />
                <span>স্ট্যান্ডার্ড</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectThinkingMode('deep')}
                title="গভীর চিন্তন মোড: বহুমাত্রিক হিকমাহ, যৌক্তিক ভিত্তি ও মনস্তাত্ত্বিক মূল্যায়ন (প্রস্তাবিত)"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer min-h-[32px] whitespace-nowrap ${
                  thinkingMode === 'deep'
                    ? 'bg-[#183B2B] text-[#F3EFE6] shadow-2xs font-semibold'
                    : 'text-[#696150] hover:text-[#183B2B]'
                }`}
              >
                <BrainCircuit className={`w-3 h-3 ${thinkingMode === 'deep' ? 'text-[#E3D1B5]' : 'text-[#183B2B]'}`} />
                <span>গভীর চিন্তন</span>
                <span
                  className={`text-[9px] px-1 py-0.5 rounded font-sans font-bold leading-none ${
                    thinkingMode === 'deep'
                      ? 'bg-[#C79D4C]/30 text-[#F5EBD7]'
                      : 'bg-[#E3D8C3] text-[#6B4F1F]'
                  }`}
                >
                  PRO
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectThinkingMode('ultra')}
                title="সর্বোচ্চ শক্তি মোড: সর্বোচ্চ যৌক্তিক গভীরতা, দর্শন ও আকিদাগত অকাট্য প্রামাণিকতা"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer min-h-[32px] whitespace-nowrap ${
                  thinkingMode === 'ultra'
                    ? 'bg-[#7C2D12] text-[#FFF7ED] shadow-2xs font-semibold'
                    : 'text-[#696150] hover:text-[#7C2D12]'
                }`}
              >
                <Flame className="w-3 h-3 text-[#F97316]" />
                <span>সর্বোচ্চ শক্তি</span>
              </button>
            </div>
          </div>
        </div>

        {/* Upload Error Notice */}
        {uploadError && (
          <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[11px] text-[#B91C1C]">
            <span className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>{uploadError}</span>
            </span>
            <button
              type="button"
              onClick={() => setUploadError(null)}
              className="text-[#991B1B] hover:text-[#7F1D1D] font-bold p-1 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Attached Images Preview Tray */}
        {attachedImages.length > 0 && (
          <div className="p-2.5 rounded-xl bg-[#F4EFE6] border border-[#DDD2BE] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#524939] px-1">
              <span className="flex items-center gap-1.5 font-semibold">
                <FileImage className="w-3.5 h-3.5 text-[#183B2B]" />
                <span className="tabular-nums">{attachedImages.length}টি চিত্র সংযুক্ত (Image Understanding Active)</span>
              </span>
              <button
                type="button"
                onClick={handleClearAllImages}
                className="text-[11px] text-[#8C3A15] hover:text-[#7C2D12] hover:underline cursor-pointer"
              >
                সব মুছুন
              </button>
            </div>

            {/* Thumbnail Strip */}
            <div className="flex flex-wrap gap-2">
              {attachedImages.map((img) => (
                <div
                  key={img.id}
                  className="relative group bg-white border border-[#DACFBB] rounded-lg p-1 flex items-center gap-2 shadow-2xs pr-8"
                >
                  <img
                    src={img.dataUrl}
                    alt={img.name}
                    className="w-12 h-12 object-cover rounded-md border border-[#EBE3D3]"
                  />
                  <div className="text-[11px] max-w-[130px] truncate leading-tight">
                    <p className="font-medium text-[#272B24] truncate" title={img.name}>
                      {img.name}
                    </p>
                    <p className="text-[10px] text-[#7A7468] tabular-nums">
                      {(img.size / 1024).toFixed(0)} KB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(img.id)}
                    title="ছবি মুছে ফেলুন"
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 text-[#8C8270] hover:text-[#B91C1C] hover:bg-[#FCE8E6] rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Prompts for Image Understanding */}
            <div className="pt-1.5 border-t border-[#E8DFC9] flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-[#786F5E] font-medium mr-1">দ্রুত প্রশ্ন:</span>
              {visualPresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setInput(preset.text)}
                  className="px-2.5 py-1 rounded-md bg-[#FFFDF9] hover:bg-[#FAF4E6] text-[10px] font-medium text-[#183B2B] border border-[#DDD3BF] transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form with Image Attachment Button */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (canSubmit) {
              onSend();
            }
          }}
          className="relative bg-[#FFFFFF] border border-[#D8CEB9] rounded-2xl shadow-xs focus-within:border-[#183B2B] focus-within:ring-2 focus-within:ring-[#183B2B]/10 transition-all p-2 flex items-end gap-2"
        >
          {/* Attach Image Button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading || attachedImages.length >= 5}
            title="ছবি, ক্যালিগ্রাফি বা পাণ্ডুলিপি যুক্ত করুন (Attach Image, Quran Calligraphy, Halal Label)"
            className="min-w-[42px] min-h-[42px] rounded-xl bg-[#F5EFE3] hover:bg-[#ECE4D3] text-[#183B2B] transition-colors shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border border-[#DDD1BC] flex items-center justify-center"
          >
            <ImagePlus className="w-4 h-4 text-[#183B2B]" />
          </button>

          <textarea
            ref={textareaRef}
            id="seeker-inquiry-input"
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            disabled={isLoading}
            placeholder={
              attachedImages.length > 0
                ? 'সংযুক্ত ছবি বা ক্যালিগ্রাফি নিয়ে আপনার প্রশ্ন বা বিশ্লেষণ চান তা লিখুন... (ঐচ্ছিক)'
                : webSearchEnabled
                ? 'লাইভ ওয়েব সার্চ সক্রিয় — সাম্প্রতিক ঘটনা, গবেষণা বা যেকোনো প্রশ্ন লিখুন... / Ask with Live Web Search...'
                : thinkingMode === 'ultra'
                ? 'সর্বোচ্চ দার্শনিক ও আক্বীদাগত জটিল প্রশ্ন লিখুন... / Ask complex theological & philosophical questions...'
                : thinkingMode === 'deep'
                ? 'যেকোনো গভীর প্রশ্ন বা সংশয় লিখুন (গভীর চিন্তন সক্রিয়)... / Ask with deep Hikmah & reasoning...'
                : 'যেকোনো ইসলামিক প্রশ্ন বা জিজ্ঞাসা লিখুন... / Ask with Hikmah in Bangla or English...'
            }
            className="w-full bg-transparent resize-none outline-none text-sm sm:text-[15px] text-[#272B24] placeholder:text-[#888377] leading-relaxed max-h-36 py-2 px-1 sm:px-1.5 font-normal"
          />

          <button
            type="submit"
            id="send-inquiry-btn"
            disabled={!canSubmit}
            className="min-w-[42px] min-h-[42px] px-3 rounded-xl bg-[#183B2B] text-[#F3EFE7] hover:bg-[#122E22] disabled:opacity-40 disabled:hover:bg-[#183B2B] transition-colors shrink-0 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
            title="Send to The AI Da'ee"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#E1D1B7]" />
            ) : (
              <Send className="w-4 h-4 text-[#F3ECE0]" />
            )}
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[#7A7468]">
          <span className="inline-flex items-center gap-1.5">
            <span className="font-semibold text-[#183B2B]">
              {thinkingMode === 'ultra'
                ? 'Ultra Thinking: সর্বোচ্চ দার্শনিক ও আক্বীদাগত তাহকীক'
                : thinkingMode === 'deep'
                ? 'Deep Reasoning: ৫-স্তরের প্রজ্ঞাপূর্ণ মনস্তাত্ত্বিক ও যৌক্তিক চিন্তন'
                : 'Standard Hikmah: দ্রুত ও প্রাঞ্জল উপস্থাপনা'}
            </span>
            {webSearchEnabled && (
              <>
                <span className="text-[#8C8476]">·</span>
                <span className="text-[#184D33] font-semibold">
                  Live Web Search সক্রিয়
                </span>
              </>
            )}
            <span className="text-[#8C8476] hidden sm:inline">·</span>
            <span className="text-[#496556] font-medium hidden sm:inline">
              চিত্র ও ক্যালিগ্রাফি বিশ্লেষণ সক্রিয়
            </span>
          </span>
          <span className="text-[11px] text-[#8C8476] ml-auto hidden sm:inline">
            চিত্র ড্র্যাগ-এন্ড-ড্রপ বা পেস্ট (Ctrl+V) সমর্থিত
          </span>
        </div>
      </div>
    </div>
  );
});

InputBar.displayName = 'InputBar';
