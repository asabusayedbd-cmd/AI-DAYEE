import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { AppDivision, ChatMessage } from '../types';

export interface PdfProgressUpdate {
  percent: number;
  stage: string;
  currentPage?: number;
  totalPages?: number;
}

export interface GenerateQnAPdfOptions {
  question: string;
  answer: string;
  division: AppDivision;
  timestamp?: number;
  onProgress?: (progress: PdfProgressUpdate) => void;
}

export interface GenerateConversationPdfOptions {
  messages: ChatMessage[];
  division: AppDivision;
  sessionTitle?: string;
  timestamp?: number;
  onProgress?: (progress: PdfProgressUpdate) => void;
}

const PAGE_WIDTH_PX = 800;
const PAGE_HEIGHT_PX = 1131; // Exact A4 aspect ratio (800 * 297 / 210 = 1131.4)
const CONTENT_WIDTH_PX = 704; // 800 - 48*2 (padding)

// Printable height boundaries per page
const PAGE_USABLE_HEIGHT_FIRST = 820; // 1131 - Header (~180) - Footer (~70) - Margins (~60)
const PAGE_USABLE_HEIGHT_SUBSEQUENT = 930; // 1131 - Small Header (~70) - Footer (~60) - Margins (~60)

/**
 * Exports a single question and scholarly answer into a multi-page PDF document
 * with zero bottom cut-offs and academic formatting.
 */
export async function exportQnAToPdf({
  question,
  answer,
  division,
  timestamp = Date.now(),
  onProgress,
}: GenerateQnAPdfOptions): Promise<void> {
  onProgress?.({ percent: 10, stage: 'দলিল ও বয়ান বিশ্লেষণ করা হচ্ছে...' });

  const formattedDate = new Date(timestamp).toLocaleDateString('bn-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedGregorian = new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = new Date(timestamp).toLocaleTimeString('bn-BD', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const docId = `DAEE-QA-${Math.floor(timestamp / 1000).toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;

  const divisionTitleBengali =
    division === 'dayee'
      ? 'দাঈ একাডেমি ও বিতর্ক প্রশিক্ষণ বিভাগ'
      : 'সার্বজনীন জিজ্ঞাসা ও সত্যের সন্ধান বিভাগ';

  const divisionTitleEnglish =
    division === 'dayee'
      ? "Da'i Training, Hikmah & Debate Masterclass"
      : 'General Inquiry & Divine Truth of Islam';

  // For common division, filter out training drills if present
  let cleanedAnswer = answer;
  if (division !== 'dayee') {
    const drillRegex = /(###\s*🎓\s*(?:Training Module & Da'i Drill|Training Module|দাঈ প্রশিক্ষণ ড্রিল)|📌\s*(?:\*\*Key Points:\*\*|Key Points:)|🛡️\s*(?:\*\*Dawah Skill:\*\*|Dawah Skill:)|💬\s*(?:\*\*Practice Question:\*\*|Practice Question:)|✏️\s*(?:\*\*Mini Test:\*\*|Mini Test:))[\s\S]*$/i;
    cleanedAnswer = cleanedAnswer.replace(drillRegex, '').trimEnd();
  }

  onProgress?.({ percent: 25, stage: 'সিমান্টিক ব্লক গঠন করা হচ্ছে...' });

  // 1. Build discrete semantic HTML blocks
  const blocks: string[] = [];

  // Question Prompt Card block
  blocks.push(`
    <div style="background-color: #FAF6EF; border: 1.5px solid #DFD5C2; border-left: 6px solid #855D28; border-radius: 10px; padding: 16px 20px; margin-bottom: 20px;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; border-bottom: 1px solid #EBE0CF; padding-bottom: 6px;">
        <span style="font-size: 11.5px; font-weight: 800; text-transform: uppercase; color: #855D28; letter-spacing: 0.8px; font-family: 'Cinzel', sans-serif;">
          📌 অনুসন্ধিৎসু জিজ্ঞাসা ও গবেষণা প্রশ্ন (Inquiry Prompt)
        </span>
        <span style="font-size: 10px; font-weight: bold; background-color: #EBE1D0; color: #5C4A28; padding: 2px 8px; border-radius: 4px;">
          Official Query Record
        </span>
      </div>
      <div style="font-size: 14px; font-weight: 600; color: #1F1C17; line-height: 1.65; white-space: pre-wrap; font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif;">
        ${escapeHtml(question)}
      </div>
    </div>
  `);

  // Guidance Title Bar block
  blocks.push(`
    <div style="margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1.5px solid #ECE3D4; padding-bottom: 8px;">
      <div style="display: flex; align-items: center; gap: 8px;">
        <div style="width: 6px; height: 18px; background-color: #14342B; border-radius: 2px;"></div>
        <h2 style="font-size: 15.5px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif;">
          প্রামাণিক ও প্রজ্ঞাপূর্ণ সমাধান (Scholarly Guidance &amp; Evidence)
        </h2>
      </div>
      <div style="display: flex; gap: 6px;">
        <span style="font-size: 10px; color: #14342B; font-weight: 700; background-color: #E2ECE5; padding: 2px 8px; border-radius: 12px; border: 1px solid #C4DFC6;">
          ✓ কুরআন ও সুন্নাহর আলোকে
        </span>
      </div>
    </div>
  `);

  // Parse markdown answer into semantic blocks
  const answerBlocks = parseMarkdownToBlocks(cleanedAnswer);
  blocks.push(...answerBlocks);

  // Concluding scholarly footer block
  blocks.push(`
    <div style="background-color: #F8F5EE; border: 1px solid #E2D9C8; border-radius: 8px; padding: 12px 18px; margin-top: 20px;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div style="max-width: 70%;">
          <div style="font-size: 13px; font-family: 'Amiri', serif; color: #14342B; font-weight: bold; margin-bottom: 2px;">
            وَاللَّهُ أَعْلَمُ بِالصَّوَابِ • And Allah Knows Best
          </div>
          <div style="color: #6C6455; font-size: 10.5px; line-height: 1.45;">
            <strong>সারসংক্ষেপ ও নীতি:</strong> দলিলভিত্তিক বিশ্লেষণ, কুরআন, সহীহ হাদীস এবং নির্ভরযোগ্য স্কলারশিপের আলোকে সংকলিত।
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 10.5px; font-weight: 800; color: #14342B; font-family: 'Cinzel', serif;">THE AI DA'EE ACADEMY</div>
          <div style="font-size: 9px; color: #855D28; font-weight: bold; margin-top: 1px;">VERIFIED RESEARCH PROTOCOL</div>
        </div>
      </div>
    </div>
  `);

  onProgress?.({ percent: 40, stage: 'পৃষ্ঠার উচ্চতা ও মার্জিন নির্ধারণ হচ্ছে...' });

  // 2. Distribute blocks across pages with zero cut-off
  const pages = await packBlocksIntoPages(blocks);

  onProgress?.({ percent: 50, stage: `মোট ${pages.length} টি পৃষ্ঠা বিন্যাস করা হচ্ছে...` });

  // 3. Render each page container to PDF
  await renderPagesToPdf({
    pages,
    docId,
    divisionTitleBengali,
    divisionTitleEnglish,
    formattedDate,
    formattedGregorian,
    formattedTime,
    filename: `AI-Daee-QnA-${sanitizeFilename(question)}.pdf`,
    onProgress,
  });

  onProgress?.({ percent: 100, stage: 'পিডিএফ ডাউনলোড সম্পন্ন!' });
}

/**
 * Exports the entire chat session (all question-answer turns) into a formatted,
 * multi-page research transcript document adhering to scholarly standards.
 */
export async function exportConversationToPdf({
  messages,
  division,
  sessionTitle = 'ইসলামিক গবেষণা ও প্রশ্নোত্তর অধিবেশন',
  timestamp = Date.now(),
  onProgress,
}: GenerateConversationPdfOptions): Promise<void> {
  onProgress?.({ percent: 10, stage: 'সেশনের প্রশ্নোত্তর সংকলন করা হচ্ছে...' });

  const formattedDate = new Date(timestamp).toLocaleDateString('bn-BD', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedGregorian = new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const formattedTime = new Date(timestamp).toLocaleTimeString('bn-BD', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const docId = `DAEE-SESSION-${Math.floor(timestamp / 1000).toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;

  const divisionTitleBengali =
    division === 'dayee'
      ? 'দাঈ একাডেমি ও বিতর্ক প্রশিক্ষণ বিভাগ'
      : 'সার্বজনীন জিজ্ঞাসা ও সত্যের সন্ধান বিভাগ';

  const divisionTitleEnglish =
    division === 'dayee'
      ? "Da'i Training, Hikmah & Debate Masterclass"
      : 'General Inquiry & Divine Truth of Islam';

  // 1. Build discrete semantic HTML blocks for the entire conversation
  const blocks: string[] = [];

  // Session Overview Banner
  const totalQueries = messages.filter((m) => m.role === 'user').length;
  const totalAnswers = messages.filter((m) => m.role === 'assistant').length;

  blocks.push(`
    <div style="background: linear-gradient(135deg, #FAF6EF 0%, #F4ECE0 100%); border: 1.5px solid #DFD5C2; border-radius: 12px; padding: 18px 24px; margin-bottom: 22px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid #E4D9C7; padding-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="display: inline-block; width: 10px; height: 10px; background-color: #855D28; transform: rotate(45deg);"></span>
          <h2 style="font-size: 16px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif;">
            ${escapeHtml(sessionTitle)}
          </h2>
        </div>
        <span style="font-size: 10.5px; font-weight: bold; background-color: #14342B; color: #FAF7F0; padding: 3px 10px; border-radius: 12px;">
          সম্পূর্ণ কথোপকথন ট্রান্সক্রিপ্ট (Full Session)
        </span>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 16px; font-size: 11.5px; color: #5C5546;">
        <div><strong>অধিবেশন বিভাগ:</strong> ${divisionTitleBengali}</div>
        <div><strong>মোট প্রশ্ন:</strong> ${totalQueries} টি</div>
        <div><strong>প্রদত্ত সমাধান:</strong> ${totalAnswers} টি</div>
        <div><strong>তারিখ:</strong> ${formattedDate} (${formattedGregorian})</div>
      </div>
    </div>
  `);

  onProgress?.({ percent: 25, stage: 'কথোপকথনের অংশগুলো রূপান্তর করা হচ্ছে...' });

  // Process message turns sequentially
  let turnCounter = 0;
  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    const isUser = msg.role === 'user';

    if (isUser) {
      turnCounter++;
      blocks.push(`
        <div style="background-color: #FAF7F2; border: 1.5px solid #E0D7C5; border-left: 5px solid #855D28; border-radius: 8px; padding: 14px 18px; margin: 20px 0 14px 0;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; border-bottom: 1px solid #EAE0CF; padding-bottom: 4px;">
            <div style="display: flex; align-items: center; gap: 6px;">
              <span style="font-size: 11px; font-weight: 800; color: #855D28; text-transform: uppercase;">
                👤 জিজ্ঞাসা #${turnCounter} (User Query)
              </span>
            </div>
            <span style="font-size: 9.5px; color: #7F7359; background: #EFE6D8; padding: 1px 6px; border-radius: 4px;">
              ${new Date(msg.timestamp || timestamp).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <div style="font-size: 13.5px; font-weight: 600; color: #22201D; line-height: 1.6; font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif; white-space: pre-wrap;">
            ${msg.images && msg.images.length > 0 ? `<div style="display: inline-block; font-size: 10.5px; color: #14342B; background: #E7EFEA; border: 1px solid #BFD5C6; padding: 2px 8px; border-radius: 4px; margin-bottom: 6px; font-weight: bold;">📷 সংযুক্ত চিত্র/দলিল: ${msg.images.length}টি</div><br/>` : ''}
            ${escapeHtml(msg.content || (msg.images && msg.images.length > 0 ? 'সংযুক্ত চিত্র ও পাণ্ডুলিপির প্রজ্ঞাপূর্ণ বিশ্লেষণ ও দিকনির্দেশনা।' : ''))}
          </div>
        </div>
      `);
    } else {
      // Assistant answer
      let cleanedAnswer = msg.content;
      if (division !== 'dayee') {
        const drillRegex = /(###\s*🎓\s*(?:Training Module & Da'i Drill|Training Module|দাঈ প্রশিক্ষণ ড্রিল)|📌\s*(?:\*\*Key Points:\*\*|Key Points:)|🛡️\s*(?:\*\*Dawah Skill:\*\*|Dawah Skill:)|💬\s*(?:\*\*Practice Question:\*\*|Practice Question:)|✏️\s*(?:\*\*Mini Test:\*\*|Mini Test:))[\s\S]*$/i;
        cleanedAnswer = cleanedAnswer.replace(drillRegex, '').trimEnd();
      }

      blocks.push(`
        <div style="display: flex; align-items: center; gap: 8px; margin: 16px 0 10px 0; border-bottom: 1.5px solid #ECE3D4; padding-bottom: 6px;">
          <div style="width: 6px; height: 16px; background-color: #14342B; border-radius: 2px;"></div>
          <h3 style="font-size: 14px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif;">
            📖 The AI Da'ee — প্রজ্ঞাপূর্ণ ও দালিলিক সমাধান (Answer #${turnCounter})
          </h3>
        </div>
      `);

      const answerBlocks = parseMarkdownToBlocks(cleanedAnswer);
      blocks.push(...answerBlocks);

      // Turn divider separator
      if (i < messages.length - 1) {
        blocks.push(`
          <div style="margin: 22px 0 16px 0; display: flex; align-items: center; justify-content: center; gap: 10px;">
            <div style="flex: 1; height: 1px; background-color: #E5DCBB;"></div>
            <span style="font-size: 10px; color: #A09684; font-family: 'Cinzel', serif;">❖ ❖ ❖</span>
            <div style="flex: 1; height: 1px; background-color: #E5DCBB;"></div>
          </div>
        `);
      }
    }
  }

  // Concluding scholarly verification block
  blocks.push(`
    <div style="background-color: #F8F5EE; border: 1.5px solid #DFD5C2; border-radius: 8px; padding: 14px 20px; margin-top: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start;">
        <div style="max-width: 68%;">
          <div style="font-size: 13.5px; font-family: 'Amiri', serif; color: #14342B; font-weight: bold; margin-bottom: 3px;">
            وَاللَّهُ أَعْلَمُ بِالصَّوَابِ • And Allah Knows Best
          </div>
          <div style="color: #6C6455; font-size: 10.5px; line-height: 1.5;">
            <strong>অধিবেশন সমাপ্তি নোট:</strong> এই নথিতে সংরক্ষিত সকল প্রশ্নোত্তর কুরআন, সুন্নাহ ও প্রামাণিক ইসলামী সাহিত্যের ওপর ভিত্তি করে রচিত।
          </div>
        </div>
        <div style="text-align: right; background-color: #FFFFFF; padding: 6px 12px; border-radius: 6px; border: 1px solid #E0D7C5;">
          <div style="font-size: 10.5px; font-weight: 800; color: #14342B; font-family: 'Cinzel', serif;">THE AI DA'EE ACADEMY</div>
          <div style="font-size: 9px; color: #855D28; font-weight: bold; margin-top: 1px;">AUTHENTIC RESEARCH RECORD</div>
        </div>
      </div>
    </div>
  `);

  onProgress?.({ percent: 42, stage: 'পৃষ্ঠা বিভাজন ও জিরো কাট-অফ বিন্যাস হচ্ছে...' });

  // 2. Distribute blocks across pages with zero cut-off
  const pages = await packBlocksIntoPages(blocks);

  onProgress?.({ percent: 50, stage: `মোট ${pages.length} টি পৃষ্ঠার ক্যানভাস রেন্ডার প্রস্তুত...` });

  // 3. Render each page container to PDF
  await renderPagesToPdf({
    pages,
    docId,
    divisionTitleBengali,
    divisionTitleEnglish,
    formattedDate,
    formattedGregorian,
    formattedTime,
    filename: `AI-Daee-Session-Transcript-${Math.floor(timestamp / 1000)}.pdf`,
    onProgress,
  });

  onProgress?.({ percent: 100, stage: 'সেশন ট্রান্সক্রিপ্ট ডাউনলোড সম্পন্ন!' });
}

/**
 * Packs semantic HTML blocks across discrete pages based on real DOM pixel measurements,
 * guaranteeing ZERO cut lines or sliced boxes at the bottom of any page.
 */
async function packBlocksIntoPages(blocks: string[]): Promise<string[][]> {
  // Scratchpad for measuring heights
  const scratchpad = document.createElement('div');
  scratchpad.style.position = 'fixed';
  scratchpad.style.left = '-99999px';
  scratchpad.style.top = '0';
  scratchpad.style.width = `${CONTENT_WIDTH_PX}px`;
  scratchpad.style.fontFamily = "'Hind Siliguri', 'Noto Serif Bengali', 'Plus Jakarta Sans', system-ui, sans-serif";
  scratchpad.style.lineHeight = '1.7';
  scratchpad.style.fontSize = '13.5px';
  scratchpad.style.boxSizing = 'border-box';
  document.body.appendChild(scratchpad);

  const pages: string[][] = [];
  let currentPageBlocks: string[] = [];
  let currentHeight = 0;
  let pageIndex = 0;

  try {
    for (const block of blocks) {
      if (!block.trim()) continue;

      // Measure block height
      scratchpad.innerHTML = block;
      const rect = scratchpad.firstElementChild?.getBoundingClientRect();
      const blockHeight = rect ? Math.ceil(rect.height) : 50;

      const maxAllowedHeight =
        pageIndex === 0 ? PAGE_USABLE_HEIGHT_FIRST : PAGE_USABLE_HEIGHT_SUBSEQUENT;

      // Check if adding this block exceeds page limit
      if (currentHeight + blockHeight > maxAllowedHeight && currentPageBlocks.length > 0) {
        // Push current page
        pages.push([...currentPageBlocks]);
        currentPageBlocks = [block];
        currentHeight = blockHeight + 12;
        pageIndex++;
      } else {
        currentPageBlocks.push(block);
        currentHeight += blockHeight + 12; // margin buffer
      }
    }

    if (currentPageBlocks.length > 0) {
      pages.push(currentPageBlocks);
    }
  } finally {
    document.body.removeChild(scratchpad);
  }

  return pages.length > 0 ? pages : [blocks];
}

interface RenderPdfParams {
  pages: string[][];
  docId: string;
  divisionTitleBengali: string;
  divisionTitleEnglish: string;
  formattedDate: string;
  formattedGregorian: string;
  formattedTime: string;
  filename: string;
  onProgress?: (progress: PdfProgressUpdate) => void;
}

/**
 * Renders each page separately using html2canvas and stitches them cleanly into jsPDF.
 */
async function renderPagesToPdf({
  pages,
  docId,
  divisionTitleBengali,
  divisionTitleEnglish,
  formattedDate,
  formattedGregorian,
  formattedTime,
  filename,
  onProgress,
}: RenderPdfParams): Promise<void> {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const totalPages = pages.length;

  for (let p = 0; p < totalPages; p++) {
    const isFirstPage = p === 0;
    const pageBlocks = pages[p];

    const currentPercent = Math.round(52 + ((p + 0.5) / totalPages) * 42);
    onProgress?.({
      percent: currentPercent,
      stage: `পৃষ্ঠা ${p + 1}/${totalPages} হাই-রেজোলিউশন রেন্ডার হচ্ছে...`,
      currentPage: p + 1,
      totalPages,
    });

    // Create container for this specific page
    const pageDiv = document.createElement('div');
    pageDiv.style.position = 'fixed';
    pageDiv.style.left = '-99999px';
    pageDiv.style.top = '0';
    pageDiv.style.width = `${PAGE_WIDTH_PX}px`;
    pageDiv.style.height = `${PAGE_HEIGHT_PX}px`;
    pageDiv.style.padding = '36px 44px';
    pageDiv.style.boxSizing = 'border-box';
    pageDiv.style.backgroundColor = '#FCFAF6';
    pageDiv.style.color = '#22201D';
    pageDiv.style.fontFamily = "'Hind Siliguri', 'Noto Serif Bengali', 'Plus Jakarta Sans', system-ui, sans-serif";
    pageDiv.style.display = 'flex';
    pageDiv.style.flexDirection = 'column';
    pageDiv.style.justifyContent = 'space-between';
    pageDiv.style.overflow = 'hidden';

    // Header HTML
    const headerHtml = isFirstPage
      ? `
        <!-- First Page Crest Header -->
        <div style="border-bottom: 2px solid #14342B; padding-bottom: 14px; margin-bottom: 18px; position: relative;">
          <!-- Arabic Basmalah Banner -->
          <div style="text-align: center; margin-bottom: 8px;">
            <div style="font-size: 21px; font-family: 'Amiri', 'Traditional Arabic', serif; color: #14342B; font-weight: bold; letter-spacing: 1px; line-height: 1.3;">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
            <div style="font-size: 10.5px; color: #855D28; font-family: 'Amiri', serif; margin-top: 2px; font-weight: 500;">
              ﴿ ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ﴾ — [النحل: ١٢٥]
            </div>
          </div>

          <!-- Official Academy Header -->
          <div style="display: flex; justify-content: space-between; align-items: flex-end; padding-top: 6px; border-top: 1px dashed #E2D9CA;">
            <div>
              <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">
                <span style="display: inline-block; width: 8px; height: 8px; background-color: #855D28; transform: rotate(45deg);"></span>
                <span style="font-size: 17px; font-weight: 800; color: #14342B; font-family: 'Cinzel', 'Noto Serif Bengali', serif; letter-spacing: 0.5px;">
                  THE AI DA'EE &bull; ইসলামিক প্রজ্ঞা একাডেমি
                </span>
              </div>
              <div style="font-size: 11px; font-weight: 600; color: #6A5B3D;">
                ${divisionTitleBengali} • <span style="font-style: italic; font-weight: normal; color: #7F7359;">${divisionTitleEnglish}</span>
              </div>
            </div>

            <div style="text-align: right; font-size: 10px; color: #5C5546; background: #F8F5EE; padding: 4px 10px; border-radius: 5px; border: 1px solid #E5DCBB;">
              <div><strong>তারিখ:</strong> ${formattedDate}</div>
              <div style="margin-top: 1px;"><strong>Doc ID:</strong> <span style="color: #14342B; font-weight: bold; font-family: monospace;">${docId}</span></div>
            </div>
          </div>
        </div>
      `
      : `
        <!-- Subsequent Page Running Header -->
        <div style="border-bottom: 1.5px solid #E2D9CA; padding-bottom: 8px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; font-size: 10.5px; color: #6A5F4C;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <span style="display: inline-block; width: 6px; height: 6px; background-color: #855D28; transform: rotate(45deg);"></span>
            <span style="font-weight: 700; color: #14342B; font-family: 'Cinzel', serif;">THE AI DA'EE</span>
            <span>&bull;</span>
            <span>${divisionTitleBengali}</span>
          </div>
          <div style="color: #8A816F; font-family: monospace; font-size: 9.5px;">
            Doc ID: ${docId}
          </div>
        </div>
      `;

    // Footer HTML
    const footerHtml = `
      <div style="border-top: 1.5px solid #E2D9CA; padding-top: 8px; margin-top: 14px; display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #7A705E;">
        <div>
          daee.ai &bull; প্রজ্ঞাপূর্ণ দাওয়াহ্ ও সত্যের সন্ধান প্ল্যাটফর্ম
        </div>
        <div style="font-weight: bold; color: #14342B; background-color: #F4EFE6; padding: 2px 8px; border-radius: 4px;">
          পৃষ্ঠা ${p + 1} / ${totalPages}
        </div>
      </div>
    `;

    // Inner Content HTML
    const contentHtml = `
      <div style="flex: 1; display: flex; flex-direction: column; justify-content: flex-start; overflow: hidden;">
        ${pageBlocks.join('\n')}
      </div>
    `;

    pageDiv.innerHTML = `
      <div style="border: 1.5px solid #D8CEBC; border-radius: 10px; padding: 20px 24px; background-color: #FFFFFF; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; position: relative;">
        <div>
          ${headerHtml}
          ${contentHtml}
        </div>
        ${footerHtml}
      </div>
    `;

    document.body.appendChild(pageDiv);

    try {
      const canvas = await html2canvas(pageDiv, {
        scale: 2.2, // Ultra crisp high-DPI output
        useCORS: true,
        logging: false,
        backgroundColor: '#FCFAF6',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.98);

      if (p > 0) {
        pdf.addPage();
      }

      // Add full A4 page image (210mm x 297mm)
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
    } finally {
      document.body.removeChild(pageDiv);
    }
  }

  pdf.save(filename);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function sanitizeFilename(str: string): string {
  return (
    str
      .slice(0, 35)
      .replace(/[^a-zA-Z0-9\u0980-\u09FF]/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_|_$/g, '') || 'Islamic-Guidance'
  );
}

/**
 * Splits raw markdown into discrete semantic HTML blocks:
 * 1. Headings (H1, H2, H3) with specialized badges
 * 2. Quranic Ayahs with Amiri calligraphy & ornamental border
 * 3. Hadith references & scholarly callout quotes
 * 4. Markdown tables with crisp alternating borders
 * 5. Paragraphs with inline citation pills
 */
function parseMarkdownToBlocks(markdown: string): string[] {
  const blocks: string[] = [];

  // Extract and replace tables first
  const { processedText, tableMap } = extractMarkdownTables(markdown);

  // Split by double newlines or major section indicators
  const rawSections = processedText.split(/\n\n+/);

  for (const rawSection of rawSections) {
    const trimmed = rawSection.trim();
    if (!trimmed) continue;

    // Check if it's a table placeholder
    if (trimmed.startsWith('___TABLE_PLACEHOLDER_') && trimmed.endsWith('___')) {
      const tableHtml = tableMap.get(trimmed);
      if (tableHtml) blocks.push(tableHtml);
      continue;
    }

    // Check if it's a Heading
    if (trimmed.startsWith('# ') || trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
      blocks.push(formatHeadingBlock(trimmed));
      continue;
    }

    // Check if it's a Blockquote
    if (trimmed.startsWith('>')) {
      blocks.push(formatBlockquoteBlock(trimmed));
      continue;
    }

    // Check if it contains an explicit Quran quote ﴿ ... ﴾
    if (trimmed.includes('﴿') && trimmed.includes('﴾')) {
      blocks.push(formatQuranAyahBlock(trimmed));
      continue;
    }

    // Check if it's a bullet or numbered list
    if (/^(\s*[-*]|\s*\d+\.)/m.test(trimmed)) {
      blocks.push(formatListBlock(trimmed));
      continue;
    }

    // Default: Formatted paragraph block
    blocks.push(formatParagraphBlock(trimmed));
  }

  return blocks;
}

function formatHeadingBlock(raw: string): string {
  if (raw.startsWith('# ')) {
    const title = formatInlineContent(raw.slice(2));
    return `
      <div style="margin: 18px 0 10px 0; border-bottom: 2px solid #14342B; padding-bottom: 6px;">
        <h1 style="font-size: 16.5px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif;">
          ${title}
        </h1>
      </div>
    `;
  }

  if (raw.startsWith('## ')) {
    const title = formatInlineContent(raw.slice(3));
    const isEvidence = /কুরআন|হাদীস|দলিল|প্রমাণ|রেফারেন্স|যুক্তি|বিজ্ঞান|Evidence|Quran|Hadith/i.test(title);
    const borderColor = isEvidence ? '#855D28' : '#14342B';
    const bgColor = isEvidence ? '#FAF6EF' : '#F8F6F0';

    return `
      <div style="background-color: ${bgColor}; border-left: 4.5px solid ${borderColor}; padding: 7px 14px; margin: 14px 0 8px 0; border-radius: 0 6px 6px 0;">
        <h2 style="font-size: 14.5px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif; display: flex; align-items: center; gap: 6px;">
          <span style="color: ${borderColor}; font-size: 12px;">◆</span> ${title}
        </h2>
      </div>
    `;
  }

  if (raw.startsWith('### ')) {
    const title = formatInlineContent(raw.slice(4));
    const isQuran = /কুরআন|আয়াত|Quran|Surah/i.test(title);
    const isHadith = /হাদীস|সুন্নাহ|Hadith|Sunnah|বুখারী|মুসলিম/i.test(title);
    const isLogic = /যুক্তি|বিজ্ঞান|দর্শন|বিজ্ঞানসম্মত|Logic|Science|Reason/i.test(title);

    let accentColor = '#14342B';
    let icon = '📖';
    let badgeText = 'শরিয়াহ দলিল';

    if (isQuran) {
      accentColor = '#184D3B';
      icon = '📖';
      badgeText = 'আল-কুরআনুল কারীম';
    } else if (isHadith) {
      accentColor = '#8A602B';
      icon = '📜';
      badgeText = 'সহীহ হাদীস শরীফ';
    } else if (isLogic) {
      accentColor = '#24526B';
      icon = '🔬';
      badgeText = 'যৌক্তিক ও বৈজ্ঞানিক বিশ্লেষণ';
    }

    return `
      <div style="display: flex; align-items: center; justify-content: space-between; margin: 12px 0 6px 0; border-bottom: 1.5px solid #EBE3D3; padding-bottom: 4px;">
        <h3 style="font-size: 13.5px; font-weight: 800; color: ${accentColor}; margin: 0; font-family: 'Noto Serif Bengali', serif; display: flex; align-items: center; gap: 6px;">
          <span>${icon}</span> ${title}
        </h3>
        <span style="font-size: 9.5px; font-weight: bold; color: ${accentColor}; background-color: #FAF4EA; border: 1px solid #E5DAC6; padding: 1px 6px; border-radius: 4px;">
          ${badgeText}
        </span>
      </div>
    `;
  }

  return formatParagraphBlock(raw);
}

function formatBlockquoteBlock(raw: string): string {
  const quoteLines = raw
    .split('\n')
    .map((line) => line.replace(/^>\s?/, ''))
    .join(' ');
  const formattedQuote = formatInlineContent(quoteLines);
  const hasArabic = /[\u0600-\u06FF]/.test(quoteLines);

  return `
    <blockquote style="border-left: 4.5px solid #855D28; border-right: 1px solid #E7DEC8; background-color: #FAF6EE; padding: 10px 16px; margin: 10px 0; color: #2D271D; border-radius: 0 8px 8px 0; font-size: 13px; box-shadow: inset 2px 0 6px rgba(133, 93, 40, 0.03);">
      <div style="font-style: italic; ${hasArabic ? "font-family: 'Amiri', 'Noto Serif Bengali', serif;" : "font-family: 'Noto Serif Bengali', serif;"} line-height: 1.7;">
        ${formattedQuote}
      </div>
    </blockquote>
  `;
}

function formatQuranAyahBlock(raw: string): string {
  const formatted = formatInlineContent(raw);
  return `
    <div style="background-color: #F7FAF8; border: 1.5px solid #C4DFC6; border-left: 5px solid #14342B; border-radius: 8px; padding: 12px 18px; margin: 10px 0;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
        <span style="font-size: 11px; font-weight: bold; color: #14342B; text-transform: uppercase; letter-spacing: 0.5px;">📖 কালামুল্লাহ • আল-কুরআনের বাণী:</span>
        <span style="font-size: 9.5px; color: #14342B; background: #E2ECE5; padding: 2px 6px; border-radius: 4px; font-weight: 600;">পবিত্র কুরআনুল কারীম</span>
      </div>
      <div style="font-size: 13.5px; color: #183B2B; line-height: 1.75;">
        ${formatted}
      </div>
    </div>
  `;
}

function formatListBlock(raw: string): string {
  const lines = raw.split('\n');
  const isOrdered = /^\s*\d+\./.test(lines[0]);
  const listItems = lines
    .filter((l) => l.trim().length > 0)
    .map((line) => {
      const cleaned = line.replace(/^(\s*[-*]|\s*\d+\.)\s*/, '');
      const formatted = formatInlineContent(cleaned);
      if (isOrdered) {
        return `<li style="margin-bottom: 5px; padding-left: 2px;"><span style="color: #855D28; font-weight: bold; margin-right: 6px;">&bull;</span>${formatted}</li>`;
      }
      return `<li style="margin-bottom: 5px; padding-left: 2px;"><span style="color: #14342B; font-weight: bold; margin-right: 6px;">&bull;</span>${formatted}</li>`;
    })
    .join('');

  return `<ul style="list-style: none; padding-left: 6px; margin: 8px 0; color: #26231E; font-size: 13px; line-height: 1.65;">${listItems}</ul>`;
}

function formatParagraphBlock(raw: string): string {
  const formatted = formatInlineContent(raw);
  return `<p style="margin-bottom: 8px; line-height: 1.7; text-align: justify; font-size: 13px; color: #24221E;">${formatted.replace(/\n/g, '<br/>')}</p>`;
}

/**
 * Handles inline styles: Quran glyphs, Arabic text, citation pills, bold, italics, math.
 */
function formatInlineContent(text: string): string {
  const mathTokens: string[] = [];
  let res = text;

  // Preserve LaTeX math display $$...$$ before escaping HTML
  res = res.replace(/\$\$([\s\S]*?)\$\$/g, (_m, math) => {
    const token = `___MATH_TOKEN_${mathTokens.length}___`;
    mathTokens.push(
      `<div style="text-align: center; font-family: 'Amiri', serif; font-size: 15px; color: #14342B; background: #FAF7F0; padding: 8px 14px; margin: 10px 0; border-radius: 6px; border: 1.5px solid #E2D9C8; font-weight: bold;">${escapeHtml(math.trim())}</div>`
    );
    return token;
  });

  // Preserve LaTeX inline math $...$ before escaping HTML
  res = res.replace(/\$([^\$\n]+)\$/g, (_m, math) => {
    const token = `___MATH_TOKEN_${mathTokens.length}___`;
    mathTokens.push(
      `<span style="font-family: 'Amiri', serif; font-weight: bold; color: #14342B; background: #F8F5EE; padding: 1px 4px; border-radius: 3px;">${escapeHtml(math)}</span>`
    );
    return token;
  });

  // Escape raw HTML to prevent injection when rendering via innerHTML
  res = escapeHtml(res);

  // Quran quote markers ﴿ ... ﴾
  res = res.replace(/﴿([\s\S]*?)﴾/g, (_m, ayah) => {
    return `<span style="font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 16.5px; color: #0F281E; line-height: 1.8; direction: rtl; font-weight: bold; display: block; text-align: right; padding: 4px 0;">﴿ ${ayah.trim()} ﴾</span>`;
  });

  // Arabic texts (5+ characters)
  res = res.replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]{5,}(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]{1,})*/g, (arabic) => {
    return `<span style="font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 15.5px; color: #14342B; font-weight: bold; direction: rtl; display: inline-block; padding: 0 2px;">${arabic}</span>`;
  });

  // Citation pills: [সূরা ...], [সহীহ বুখারী ...], etc.
  res = res.replace(/\[((?:সূরা|সহীহ|সুনান|মুসনাদ|তাফসীর|আল-কুরআন|হাদীস|কিতাব|বুখারী|মুসলিম|ইবনে|Al-Quran|Sahih|Surah)[^\]]+)\]/gi, (_m, citation) => {
    return `<span style="display: inline-block; font-size: 10.5px; font-weight: 700; color: #6A5025; background-color: #FAF1E2; border: 1px solid #E8D8BF; padding: 1px 6px; border-radius: 4px; margin: 0 2px; font-family: 'Noto Serif Bengali', serif;">📌 ${citation}</span>`;
  });

  // Bold & Italic
  res = res.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
  res = res.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #14342B; font-weight: 700;">$1</strong>');
  res = res.replace(/\*(.*?)\*/g, '<em style="color: #4A4234;">$1</em>');

  // Key takeaways & Dawah skills
  res = res.replace(/📌\s*(?:\*\*Key Points:\*\*|Key Points:)/gi, '<span style="font-weight: 800; color: #14342B;">📌 প্রধান শিক্ষণীয় বিষয়:</span>');
  res = res.replace(/🛡️\s*(?:\*\*Dawah Skill:\*\*|Dawah Skill:)/gi, '<span style="font-weight: 800; color: #14342B;">🛡️ দাঈদের হিকমাহ ও কৌশল:</span>');

  // Restore math blocks
  res = res.replace(/___MATH_TOKEN_(\d+)___/g, (_m, idx) => mathTokens[Number(idx)] || '');

  return res;
}

function extractMarkdownTables(text: string): { processedText: string; tableMap: Map<string, string> } {
  const tableMap = new Map<string, string>();
  const lines = text.split('\n');
  const resultLines: string[] = [];
  let tableLines: string[] = [];
  let inTable = false;
  let tableCount = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('|') && line.endsWith('|')) {
      inTable = true;
      tableLines.push(line);
    } else {
      if (inTable) {
        tableCount++;
        const placeholder = `___TABLE_PLACEHOLDER_${tableCount}___`;
        tableMap.set(placeholder, renderHtmlTable(tableLines));
        resultLines.push(placeholder);
        tableLines = [];
        inTable = false;
      }
      resultLines.push(lines[i]);
    }
  }

  if (inTable && tableLines.length > 0) {
    tableCount++;
    const placeholder = `___TABLE_PLACEHOLDER_${tableCount}___`;
    tableMap.set(placeholder, renderHtmlTable(tableLines));
    resultLines.push(placeholder);
  }

  return { processedText: resultLines.join('\n'), tableMap };
}

function renderHtmlTable(rows: string[]): string {
  if (rows.length < 2) return formatParagraphBlock(rows.join('\n'));

  const headerCells = rows[0]
    .split('|')
    .slice(1, -1)
    .map((c) => c.trim());

  const hasDelimiter = rows.length > 1 && rows[1].includes('---');
  const bodyRows = rows.slice(hasDelimiter ? 2 : 1);

  let html = '<div style="margin: 12px 0; border: 1.5px solid #DCD3C0; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 6px rgba(0,0,0,0.02);">';
  html += '<table style="width: 100%; border-collapse: collapse; font-size: 11.5px; font-family: \'Noto Serif Bengali\', sans-serif;">';

  html += '<thead><tr style="background-color: #14342B; color: #FAF7F0; font-weight: bold;">';
  for (const h of headerCells) {
    html += `<th style="padding: 8px 10px; border: 1px solid #DCD3C0; text-align: left; font-size: 12px;">${formatInlineContent(h)}</th>`;
  }
  html += '</tr></thead><tbody>';

  bodyRows.forEach((r, idx) => {
    const cells = r
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
    const bg = idx % 2 === 0 ? '#FFFFFF' : '#FAF6EE';
    html += `<tr style="background-color: ${bg};">`;
    for (const c of cells) {
      html += `<td style="padding: 7px 10px; border: 1px solid #DCD3C0; color: #2B251B; vertical-align: top; line-height: 1.45;">${formatInlineContent(c)}</td>`;
    }
    html += '</tr>';
  });

  html += '</tbody></table></div>';
  return html;
}
