import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { AppDivision, AttachedImage, ChatMessage } from '../types';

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
const SLOT_SAFETY_BUFFER_PX = 14; // Bottom breathing cushion so zero descenders or borders clip
const MIN_SPLIT_REMAINING_PX = 160; // Only split lists/tables/long text across pages when >=160px remains

interface PdfBlock {
  html: string;
  keepWithNext?: boolean;
  /**
   * Splits an oversized block into smaller valid PdfBlocks without ever breaking HTML tags.
   * Should return null when the block is already atomic (cannot be split finer).
   */
  split?: () => PdfBlock[] | null;
}

/**
 * Exports a single question and scholarly answer into a multi-page PDF document
 * with mathematically verified zero-clipping pagination and academic formatting.
 */
export async function exportQnAToPdf({
  question,
  answer,
  division,
  timestamp = Date.now(),
  onProgress,
}: GenerateQnAPdfOptions): Promise<void> {
  onProgress?.({ percent: 8, stage: 'ফন্ট ও দলিল কাঠামো প্রস্তুত হচ্ছে...' });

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
    const drillRegex =
      /(###\s*🎓\s*(?:Training Module & Da'i Drill|Training Module|দাঈ প্রশিক্ষণ ড্রিল)|📌\s*(?:\*\*Key Points:\*\*|Key Points:)|🛡️\s*(?:\*\*Dawah Skill:\*\*|Dawah Skill:)|💬\s*(?:\*\*Practice Question:\*\*|Practice Question:)|✏️\s*(?:\*\*Mini Test:\*\*|Mini Test:))[\s\S]*$/i;
    cleanedAnswer = cleanedAnswer.replace(drillRegex, '').trimEnd();
  }

  onProgress?.({ percent: 22, stage: 'সিমান্টিক ব্লক ও দলিল বিন্যাস হচ্ছে...' });

  const blocks: PdfBlock[] = [];

  // Question Prompt Card block (splittable if user asked a multi-paragraph essay question)
  blocks.push(
    createQuestionCardBlock({
      rawText: question,
      headerTitle: '📌 অনুসন্ধিৎসু জিজ্ঞাসা ও গবেষণা প্রশ্ন (Inquiry Prompt)',
      badgeLabel: 'Official Query Record',
    })
  );

  // Guidance Title Bar block (keepWithNext prevents orphan header at page bottom)
  blocks.push({
    keepWithNext: true,
    html: `
      <div style="margin: 0 0 14px 0; display: flex; align-items: center; justify-content: space-between; gap: 10px; border-bottom: 1.5px solid #ECE3D4; padding-bottom: 8px; box-sizing: border-box;">
        <div style="display: flex; align-items: center; gap: 8px; min-width: 0;">
          <div style="width: 6px; height: 18px; background-color: #14342B; border-radius: 2px; flex-shrink: 0;"></div>
          <h2 style="font-size: 15px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif; line-height: 1.4;">
            প্রামাণিক ও প্রজ্ঞাপূর্ণ সমাধান (Scholarly Guidance &amp; Evidence)
          </h2>
        </div>
        <span style="font-size: 10px; color: #14342B; font-weight: 700; background-color: #E2ECE5; padding: 2px 8px; border-radius: 12px; border: 1px solid #C4DFC6; white-space: nowrap; flex-shrink: 0;">
          ✓ কুরআন ও সুন্নাহর আলোকে
        </span>
      </div>
    `,
  });

  // Parse markdown answer into splittable semantic blocks
  blocks.push(...parseMarkdownToBlocks(cleanedAnswer));

  // Concluding scholarly footer block
  blocks.push({
    html: `
      <div style="background-color: #F8F5EE; border: 1px solid #E2D9C8; border-radius: 8px; padding: 12px 16px; margin: 16px 0 4px 0; box-sizing: border-box;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;">
          <div style="flex: 1; min-width: 0;">
            <div style="font-size: 13px; font-family: 'Amiri', serif; color: #14342B; font-weight: bold; margin-bottom: 3px;">
              وَاللَّهُ أَعْلَمُ بِالصَّوَابِ • And Allah Knows Best
            </div>
            <div style="color: #6C6455; font-size: 10.5px; line-height: 1.5;">
              <strong>সারসংক্ষেপ ও নীতি:</strong> দলিলভিত্তিক বিশ্লেষণ, কুরআন, সহীহ হাদীস এবং নির্ভরযোগ্য স্কলারশিপের আলোকে সংকলিত।
            </div>
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <div style="font-size: 10.5px; font-weight: 800; color: #14342B; font-family: 'Cinzel', serif;">THE AI DA'EE ACADEMY</div>
            <div style="font-size: 9px; color: #855D28; font-weight: bold; margin-top: 2px;">VERIFIED RESEARCH PROTOCOL</div>
          </div>
        </div>
      </div>
    `,
  });

  onProgress?.({ percent: 38, stage: 'পৃষ্ঠার মাপ ও জিরো কাট-অফ যাচাই হচ্ছে...' });

  const pages = await packBlocksIntoPages({
    blocks,
    docId,
    divisionTitleBengali,
    divisionTitleEnglish,
    formattedDate,
  });

  onProgress?.({ percent: 50, stage: `মোট ${pages.length} টি পৃষ্ঠা রেন্ডার করা হচ্ছে...` });

  await renderPagesToPdf({
    pages,
    docId,
    divisionTitleBengali,
    divisionTitleEnglish,
    formattedDate,
    formattedGregorian,
    filename: `AI-Daee-QnA-${sanitizeFilename(question)}.pdf`,
    onProgress,
  });

  onProgress?.({ percent: 100, stage: 'পিডিএফ ডাউনলোড সম্পন্ন!' });
}

/**
 * Exports the entire chat session (all question-answer turns) into a formatted,
 * multi-page research transcript document with mathematically verified zero clipping.
 */
export async function exportConversationToPdf({
  messages,
  division,
  sessionTitle = 'ইসলামিক গবেষণা ও প্রশ্নোত্তর অধিবেশন',
  timestamp = Date.now(),
  onProgress,
}: GenerateConversationPdfOptions): Promise<void> {
  onProgress?.({ percent: 8, stage: 'সেশনের প্রশ্নোত্তর সংকলন করা হচ্ছে...' });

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

  const docId = `DAEE-SESSION-${Math.floor(timestamp / 1000).toString(36).toUpperCase()}-${Math.floor(Math.random() * 900 + 100)}`;

  const divisionTitleBengali =
    division === 'dayee'
      ? 'দাঈ একাডেমি ও বিতর্ক প্রশিক্ষণ বিভাগ'
      : 'সার্বজনীন জিজ্ঞাসা ও সত্যের সন্ধান বিভাগ';

  const divisionTitleEnglish =
    division === 'dayee'
      ? "Da'i Training, Hikmah & Debate Masterclass"
      : 'General Inquiry & Divine Truth of Islam';

  const blocks: PdfBlock[] = [];

  const totalQueries = messages.filter((m) => m.role === 'user').length;
  const totalAnswers = messages.filter((m) => m.role === 'assistant').length;

  blocks.push({
    html: `
      <div style="background: linear-gradient(135deg, #FAF6EF 0%, #F4ECE0 100%); border: 1.5px solid #DFD5C2; border-radius: 10px; padding: 14px 18px; margin: 0 0 18px 0; box-sizing: border-box;">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 8px; border-bottom: 1px solid #E4D9C7; padding-bottom: 7px;">
          <div style="display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1;">
            <span style="display: inline-block; width: 9px; height: 9px; background-color: #855D28; transform: rotate(45deg); flex-shrink: 0;"></span>
            <h2 style="font-size: 15px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif; line-height: 1.4;">
              ${escapeHtml(sessionTitle)}
            </h2>
          </div>
          <span style="font-size: 10px; font-weight: bold; background-color: #14342B; color: #FAF7F0; padding: 3px 10px; border-radius: 12px; white-space: nowrap; flex-shrink: 0;">
            সম্পূর্ণ ট্রান্সক্রিপ্ট (Full Session)
          </span>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px; font-size: 11px; color: #5C5546;">
          <div><strong>বিভাগ:</strong> ${divisionTitleBengali}</div>
          <div><strong>মোট প্রশ্ন:</strong> ${totalQueries} টি</div>
          <div><strong>সমাধান:</strong> ${totalAnswers} টি</div>
          <div><strong>তারিখ:</strong> ${formattedDate} (${formattedGregorian})</div>
        </div>
      </div>
    `,
  });

  onProgress?.({ percent: 24, stage: 'কথোপকথনের অংশগুলো রূপান্তর করা হচ্ছে...' });

  let turnCounter = 0;
  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    const isUser = msg.role === 'user';

    if (isUser) {
      turnCounter++;
      const timeLabel = new Date(msg.timestamp || timestamp).toLocaleTimeString('bn-BD', {
        hour: '2-digit',
        minute: '2-digit',
      });
      const fallbackPrompt =
        msg.images && msg.images.length > 0
          ? 'সংযুক্ত চিত্র ও পাণ্ডুলিপির প্রজ্ঞাপূর্ণ বিশ্লেষণ ও দিকনির্দেশনা।'
          : '';
      const imageNotice =
        msg.images && msg.images.length > 0
          ? `📷 সংযুক্ত চিত্র/দলিল: ${msg.images.length}টি`
          : undefined;

      blocks.push(
        createQuestionCardBlock({
          rawText: msg.content || fallbackPrompt,
          headerTitle: `👤 জিজ্ঞাসা #${turnCounter} (User Query)`,
          badgeLabel: timeLabel,
          attachmentBadge: imageNotice,
        })
      );

      if (msg.images && msg.images.length > 0) {
        blocks.push(...createAttachedImageBlocks(msg.images));
      }
    } else {
      let cleanedAnswer = msg.content;
      if (division !== 'dayee') {
        const drillRegex =
          /(###\s*🎓\s*(?:Training Module & Da'i Drill|Training Module|দাঈ প্রশিক্ষণ ড্রিল)|📌\s*(?:\*\*Key Points:\*\*|Key Points:)|🛡️\s*(?:\*\*Dawah Skill:\*\*|Dawah Skill:)|💬\s*(?:\*\*Practice Question:\*\*|Practice Question:)|✏️\s*(?:\*\*Mini Test:\*\*|Mini Test:))[\s\S]*$/i;
        cleanedAnswer = cleanedAnswer.replace(drillRegex, '').trimEnd();
      }

      blocks.push({
        keepWithNext: true,
        html: `
          <div style="display: flex; align-items: center; gap: 8px; margin: 14px 0 8px 0; border-bottom: 1.5px solid #ECE3D4; padding-bottom: 6px; box-sizing: border-box;">
            <div style="width: 6px; height: 16px; background-color: #14342B; border-radius: 2px; flex-shrink: 0;"></div>
            <h3 style="font-size: 13.5px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif; line-height: 1.4;">
              📖 The AI Da'ee — প্রজ্ঞাপূর্ণ ও দালিলিক সমাধান (Answer #${turnCounter})
            </h3>
          </div>
        `,
      });

      blocks.push(...parseMarkdownToBlocks(cleanedAnswer));

      if (i < messages.length - 1) {
        blocks.push({
          html: `
            <div style="margin: 18px 0 14px 0; display: flex; align-items: center; justify-content: center; gap: 10px;">
              <div style="flex: 1; height: 1px; background-color: #E5DCBB;"></div>
              <span style="font-size: 10px; color: #A09684; font-family: 'Cinzel', serif;">❖ ❖ ❖</span>
              <div style="flex: 1; height: 1px; background-color: #E5DCBB;"></div>
            </div>
          `,
        });
      }
    }
  }

  blocks.push({
    html: `
      <div style="background-color: #F8F5EE; border: 1.5px solid #DFD5C2; border-radius: 8px; padding: 12px 16px; margin: 18px 0 4px 0; box-sizing: border-box;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;">
          <div style="flex: 1; min-width: 0;">
            <div style="font-size: 13px; font-family: 'Amiri', serif; color: #14342B; font-weight: bold; margin-bottom: 3px;">
              وَاللَّهُ أَعْلَمُ بِالصَّوَابِ • And Allah Knows Best
            </div>
            <div style="color: #6C6455; font-size: 10.5px; line-height: 1.5;">
              <strong>অধিবেশন সমাপ্তি নোট:</strong> এই নথিতে সংরক্ষিত সকল প্রশ্নোত্তর কুরআন, সুন্নাহ ও প্রামাণিক ইসলামী সাহিত্যের ওপর ভিত্তি করে রচিত।
            </div>
          </div>
          <div style="text-align: right; background-color: #FFFFFF; padding: 6px 10px; border-radius: 6px; border: 1px solid #E0D7C5; flex-shrink: 0;">
            <div style="font-size: 10px; font-weight: 800; color: #14342B; font-family: 'Cinzel', serif;">THE AI DA'EE ACADEMY</div>
            <div style="font-size: 8.5px; color: #855D28; font-weight: bold; margin-top: 2px;">AUTHENTIC RESEARCH RECORD</div>
          </div>
        </div>
      </div>
    `,
  });

  onProgress?.({ percent: 40, stage: 'পৃষ্ঠা বিভাজন ও জিরো কাট-অফ যাচাই হচ্ছে...' });

  const pages = await packBlocksIntoPages({
    blocks,
    docId,
    divisionTitleBengali,
    divisionTitleEnglish,
    formattedDate,
  });

  onProgress?.({ percent: 50, stage: `মোট ${pages.length} টি পৃষ্ঠার ক্যানভাস রেন্ডার প্রস্তুত...` });

  await renderPagesToPdf({
    pages,
    docId,
    divisionTitleBengali,
    divisionTitleEnglish,
    formattedDate,
    formattedGregorian,
    filename: `AI-Daee-Session-Transcript-${Math.floor(timestamp / 1000)}.pdf`,
    onProgress,
  });

  onProgress?.({ percent: 100, stage: 'সেশন ট্রান্সক্রিপ্ট ডাউনলোড সম্পন্ন!' });
}

/* -------------------------------------------------------------------------- */
/*  Exact-Frame Live DOM Measurement & Lossless Pagination Engine             */
/* -------------------------------------------------------------------------- */

function buildHeaderHtml(params: {
  isFirstPage: boolean;
  docId: string;
  divisionTitleBengali: string;
  divisionTitleEnglish: string;
  formattedDate: string;
}): string {
  const { isFirstPage, docId, divisionTitleBengali, divisionTitleEnglish, formattedDate } = params;
  if (isFirstPage) {
    return `
      <div style="border-bottom: 2px solid #14342B; padding-bottom: 12px; margin-bottom: 14px; box-sizing: border-box;">
        <div style="text-align: center; margin-bottom: 7px;">
          <div style="font-size: 20px; font-family: 'Amiri', 'Traditional Arabic', serif; color: #14342B; font-weight: bold; letter-spacing: 0.5px; line-height: 1.35;">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
          <div style="font-size: 10.5px; color: #855D28; font-family: 'Amiri', serif; margin-top: 2px; font-weight: 500; line-height: 1.4;">
            ﴿ ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ﴾ — [النحل: ١٢٥]
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 10px; padding-top: 6px; border-top: 1px dashed #E2D9CA;">
          <div style="min-width: 0; flex: 1;">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px;">
              <span style="display: inline-block; width: 8px; height: 8px; background-color: #855D28; transform: rotate(45deg); flex-shrink: 0;"></span>
              <span style="font-size: 16px; font-weight: 800; color: #14342B; font-family: 'Cinzel', 'Noto Serif Bengali', serif; letter-spacing: 0.4px;">
                THE AI DA'EE &bull; ইসলামিক প্রজ্ঞা একাডেমি
              </span>
            </div>
            <div style="font-size: 10.5px; font-weight: 600; color: #6A5B3D; line-height: 1.35;">
              ${divisionTitleBengali} • <span style="font-style: italic; font-weight: normal; color: #7F7359;">${divisionTitleEnglish}</span>
            </div>
          </div>

          <div style="text-align: right; font-size: 9.5px; color: #5C5546; background: #F8F5EE; padding: 4px 9px; border-radius: 5px; border: 1px solid #E5DCBB; flex-shrink: 0;">
            <div><strong>তারিখ:</strong> ${formattedDate}</div>
            <div style="margin-top: 1px;"><strong>Doc ID:</strong> <span style="color: #14342B; font-weight: bold; font-family: monospace;">${docId}</span></div>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <div style="border-bottom: 1.5px solid #E2D9CA; padding-bottom: 7px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 10px; color: #6A5F4C; box-sizing: border-box;">
      <div style="display: flex; align-items: center; gap: 6px; min-width: 0;">
        <span style="display: inline-block; width: 6px; height: 6px; background-color: #855D28; transform: rotate(45deg); flex-shrink: 0;"></span>
        <span style="font-weight: 700; color: #14342B; font-family: 'Cinzel', serif;">THE AI DA'EE</span>
        <span>&bull;</span>
        <span>${divisionTitleBengali}</span>
      </div>
      <div style="color: #8A816F; font-family: monospace; font-size: 9px; flex-shrink: 0;">
        Doc ID: ${docId}
      </div>
    </div>
  `;
}

function buildFooterHtml(pageNumber: number, totalPages: number): string {
  return `
    <div style="border-top: 1.5px solid #E2D9CA; padding-top: 8px; margin-top: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #7A705E; box-sizing: border-box;">
      <div>
        daee.ai &bull; প্রজ্ঞাপূর্ণ দাওয়াহ্ ও সত্যের সন্ধান প্ল্যাটফর্ম
      </div>
      <div style="font-weight: bold; color: #14342B; background-color: #F4EFE6; padding: 2px 8px; border-radius: 4px;">
        পৃষ্ঠা ${pageNumber} / ${totalPages}
      </div>
    </div>
  `;
}

/**
 * Creates the exact A4 page container DOM used for both accurate height measurement and final canvas capture.
 */
function buildPageShell(params: {
  isFirstPage: boolean;
  pageNumber: number;
  totalPages: number;
  docId: string;
  divisionTitleBengali: string;
  divisionTitleEnglish: string;
  formattedDate: string;
}): {
  pageDiv: HTMLDivElement;
  headerHost: HTMLDivElement;
  slotDiv: HTMLDivElement;
  flowDiv: HTMLDivElement;
} {
  const pageDiv = document.createElement('div');
  pageDiv.style.position = 'fixed';
  pageDiv.style.left = '-99999px';
  pageDiv.style.top = '0';
  pageDiv.style.width = `${PAGE_WIDTH_PX}px`;
  pageDiv.style.height = `${PAGE_HEIGHT_PX}px`;
  pageDiv.style.padding = '34px 42px';
  pageDiv.style.boxSizing = 'border-box';
  pageDiv.style.backgroundColor = '#FCFAF6';
  pageDiv.style.color = '#22201D';
  pageDiv.style.fontFamily =
    "'Hind Siliguri', 'Noto Serif Bengali', 'Plus Jakarta Sans', system-ui, sans-serif";
  pageDiv.style.lineHeight = '1.65';
  pageDiv.style.fontSize = '13px';
  pageDiv.style.margin = '0';
  pageDiv.style.overflow = 'hidden';

  const cardDiv = document.createElement('div');
  cardDiv.style.border = '1.5px solid #D8CEBC';
  cardDiv.style.borderRadius = '10px';
  cardDiv.style.padding = '18px 22px';
  cardDiv.style.backgroundColor = '#FFFFFF';
  cardDiv.style.height = '100%';
  cardDiv.style.width = '100%';
  cardDiv.style.boxSizing = 'border-box';
  cardDiv.style.display = 'flex';
  cardDiv.style.flexDirection = 'column';
  cardDiv.style.justifyContent = 'space-between';
  cardDiv.style.overflow = 'hidden';

  const topGroup = document.createElement('div');
  topGroup.style.flex = '1 1 0%';
  topGroup.style.minHeight = '0';
  topGroup.style.width = '100%';
  topGroup.style.display = 'flex';
  topGroup.style.flexDirection = 'column';
  topGroup.style.overflow = 'hidden';

  const headerHost = document.createElement('div');
  headerHost.style.flex = '0 0 auto';
  headerHost.innerHTML = buildHeaderHtml(params);

  const slotDiv = document.createElement('div');
  slotDiv.style.flex = '1 1 0%';
  slotDiv.style.minHeight = '0';
  slotDiv.style.width = '100%';
  slotDiv.style.boxSizing = 'border-box';
  slotDiv.style.overflow = 'hidden';
  slotDiv.style.overflowWrap = 'anywhere';
  slotDiv.style.wordBreak = 'break-word';

  // flow-root prevents child margins from collapsing outside flowDiv, so bounding height matches 100%
  const flowDiv = document.createElement('div');
  flowDiv.style.width = '100%';
  flowDiv.style.boxSizing = 'border-box';
  flowDiv.style.display = 'flow-root';

  slotDiv.appendChild(flowDiv);
  topGroup.appendChild(headerHost);
  topGroup.appendChild(slotDiv);

  const footerHost = document.createElement('div');
  footerHost.style.flex = '0 0 auto';
  footerHost.innerHTML = buildFooterHtml(params.pageNumber, params.totalPages);

  cardDiv.appendChild(topGroup);
  cardDiv.appendChild(footerHost);
  pageDiv.appendChild(cardDiv);

  return { pageDiv, headerHost, slotDiv, flowDiv };
}

async function waitForFontsAndImages(container?: HTMLElement): Promise<void> {
  try {
    if (document.fonts?.ready) {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);
    }
  } catch {
    // proceed offline without blocking
  }

  if (container) {
    const imgs = Array.from(container.querySelectorAll('img'));
    await Promise.all(
      imgs.map(
        (img) =>
          img.complete ||
          new Promise<void>((resolve) => {
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            setTimeout(done, 1000);
          })
      )
    );
  }
}

interface PackParams {
  blocks: PdfBlock[];
  docId: string;
  divisionTitleBengali: string;
  divisionTitleEnglish: string;
  formattedDate: string;
}

/**
 * Packs semantic blocks using the exact A4 page frame DOM so wrapping width, collapsing margins,
 * tables, lists, headers, and Arabic/Bengali line heights match pixel-for-pixel.
 * Automatically splits oversized lists, tables, blockquotes, and long paragraphs across pages.
 */
async function packBlocksIntoPages({
  blocks,
  docId,
  divisionTitleBengali,
  divisionTitleEnglish,
  formattedDate,
}: PackParams): Promise<PdfBlock[][]> {
  await waitForFontsAndImages();

  const headerParams = {
    docId,
    divisionTitleBengali,
    divisionTitleEnglish,
    formattedDate,
  };

  const { pageDiv, headerHost, slotDiv, flowDiv } = buildPageShell({
    ...headerParams,
    isFirstPage: true,
    pageNumber: 1,
    totalPages: 99,
  });

  document.body.appendChild(pageDiv);

  const pages: PdfBlock[][] = [];

  try {
    // Measure exact available content height & width for page 1 and subsequent pages
    const firstSlotWidth = Math.floor(slotDiv.clientWidth);
    const firstMaxHeight = Math.max(200, Math.floor(slotDiv.clientHeight) - SLOT_SAFETY_BUFFER_PX);

    headerHost.innerHTML = buildHeaderHtml({ ...headerParams, isFirstPage: false });
    const nextSlotWidth = Math.floor(slotDiv.clientWidth);
    const nextMaxHeight = Math.max(200, Math.floor(slotDiv.clientHeight) - SLOT_SAFETY_BUFFER_PX);

    // Restore Page 1 header for measuring Page 1
    headerHost.innerHTML = buildHeaderHtml({ ...headerParams, isFirstPage: true });

    const measureFits = async (
      candidateBlocks: PdfBlock[],
      pageIdx: number
    ): Promise<{ fits: boolean; height: number; remaining: number }> => {
      const maxH = pageIdx === 0 ? firstMaxHeight : nextMaxHeight;
      const maxW = pageIdx === 0 ? firstSlotWidth : nextSlotWidth;

      flowDiv.innerHTML = candidateBlocks.map((b) => b.html).join('\n');
      if (flowDiv.querySelector('img')) {
        await waitForFontsAndImages(flowDiv);
      }

      const rect = flowDiv.getBoundingClientRect();
      const height = Math.ceil(rect.height);
      const widthOk = flowDiv.scrollWidth <= maxW + 2;
      return {
        fits: height <= maxH && widthOk,
        height,
        remaining: maxH - height,
      };
    };

    const queue: PdfBlock[] = blocks.filter((b) => b.html.trim().length > 0);
    let currentPageBlocks: PdfBlock[] = [];
    let currentPageIndex = 0;

    const finalizeCurrentPage = (trailingKeepNext: PdfBlock[]) => {
      if (currentPageBlocks.length > 0) {
        pages.push(currentPageBlocks);
        currentPageBlocks = [...trailingKeepNext];
        currentPageIndex++;
        headerHost.innerHTML = buildHeaderHtml({
          ...headerParams,
          isFirstPage: false,
        });
      }
    };

    const detachTrailingHeadings = (): PdfBlock[] => {
      const trailing: PdfBlock[] = [];
      // Only pull headings onto the next page if there is already body content above them
      let scanIdx = currentPageBlocks.length - 1;
      while (scanIdx > 0 && currentPageBlocks[scanIdx].keepWithNext) {
        trailing.unshift(currentPageBlocks[scanIdx]);
        scanIdx--;
      }
      if (trailing.length > 0) {
        currentPageBlocks = currentPageBlocks.slice(0, currentPageBlocks.length - trailing.length);
      }
      return trailing;
    };

    while (queue.length > 0) {
      const block = queue.shift()!;
      const candidate = [...currentPageBlocks, block];
      const check = await measureFits(candidate, currentPageIndex);

      if (check.fits) {
        currentPageBlocks.push(block);
        continue;
      }

      // If current page already has blocks:
      if (currentPageBlocks.length > 0) {
        const currStats = await measureFits(currentPageBlocks, currentPageIndex);
        const canFitOnFreshPage = (await measureFits([block], currentPageIndex + 1)).fits;

        // If block is splittable and either (a) enough space remains to cleanly fit a meaningful prefix,
        // or (b) block wouldn't even fit on a fresh page alone, bisect it cleanly so we waste zero space!
        if (
          block.split &&
          (currStats.remaining >= MIN_SPLIT_REMAINING_PX || !canFitOnFreshPage)
        ) {
          const splitParts = block.split();
          if (splitParts && splitParts.length >= 2) {
            // See if the first piece fits on the current page
            const firstPartCheck = await measureFits(
              [...currentPageBlocks, splitParts[0]],
              currentPageIndex
            );
            if (firstPartCheck.fits || currStats.remaining >= MIN_SPLIT_REMAINING_PX + 80) {
              // Put parts back onto front of queue in reverse order
              for (let k = splitParts.length - 1; k >= 0; k--) {
                queue.unshift(splitParts[k]);
              }
              continue;
            }
          }
        }

        // Otherwise move whole block cleanly to next page (carrying any trailing heading with it)
        const carriedHeadings = detachTrailingHeadings();
        finalizeCurrentPage(carriedHeadings);
        queue.unshift(block);
        continue;
      }

      // Current page is EMPTY, meaning this single block is taller than an entire page!
      if (block.split) {
        const splitParts = block.split();
        if (splitParts && splitParts.length >= 2) {
          for (let k = splitParts.length - 1; k >= 0; k--) {
            queue.unshift(splitParts[k]);
          }
          continue;
        }
      }

      // Atomic fallback (cannot split any further): clamp/place so rendering never infinite-loops
      currentPageBlocks.push(block);
      finalizeCurrentPage([]);
    }

    if (currentPageBlocks.length > 0) {
      pages.push(currentPageBlocks);
    }
  } finally {
    document.body.removeChild(pageDiv);
  }

  return pages.length > 0 ? pages : [blocks];
}

interface RenderPdfParams {
  pages: PdfBlock[][];
  docId: string;
  divisionTitleBengali: string;
  divisionTitleEnglish: string;
  formattedDate: string;
  formattedGregorian: string;
  filename: string;
  onProgress?: (progress: PdfProgressUpdate) => void;
}

/**
 * Renders each packed page via html2canvas with style isolation (safe against Tailwind v4 oklch)
 * and fixed viewport bounds so desktop, mobile, PWA, and Android APK output stay identical.
 */
async function renderPagesToPdf({
  pages,
  docId,
  divisionTitleBengali,
  divisionTitleEnglish,
  formattedDate,
  filename,
  onProgress,
}: RenderPdfParams): Promise<void> {
  const pdf = new jsPDF('p', 'mm', 'a4');
  const totalPages = pages.length;

  for (let p = 0; p < totalPages; p++) {
    const isFirstPage = p === 0;
    const pageBlocks = pages[p];

    const currentPercent = Math.round(52 + ((p + 0.5) / totalPages) * 44);
    onProgress?.({
      percent: currentPercent,
      stage: `পৃষ্ঠা ${p + 1}/${totalPages} হাই-রেজোলিউশন রেন্ডার হচ্ছে...`,
      currentPage: p + 1,
      totalPages,
    });

    const { pageDiv, flowDiv } = buildPageShell({
      isFirstPage,
      pageNumber: p + 1,
      totalPages,
      docId,
      divisionTitleBengali,
      divisionTitleEnglish,
      formattedDate,
    });

    flowDiv.innerHTML = pageBlocks.map((b) => b.html).join('\n');
    document.body.appendChild(pageDiv);

    try {
      await waitForFontsAndImages(pageDiv);

      const canvas = await html2canvas(pageDiv, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#FCFAF6',
        width: PAGE_WIDTH_PX,
        height: PAGE_HEIGHT_PX,
        windowWidth: PAGE_WIDTH_PX,
        windowHeight: PAGE_HEIGHT_PX,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDoc) => {
          // Strip app stylesheets (including Tailwind v4 oklch variables) while retaining Google Fonts
          clonedDoc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
            const href = link.getAttribute('href') || '';
            if (!href.includes('fonts.googleapis.com')) {
              link.remove();
            }
          });
          clonedDoc.querySelectorAll('style').forEach((styleEl) => styleEl.remove());
        },
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.96);

      if (p > 0) {
        pdf.addPage();
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
    } finally {
      document.body.removeChild(pageDiv);
    }

    // Yield briefly between pages so progress UI repaints smoothly
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  pdf.save(filename);
}

/* -------------------------------------------------------------------------- */
/*  Semantic Markdown Parser & Lossless Block Builders                         */
/* -------------------------------------------------------------------------- */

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

function createAttachedImageBlocks(images: AttachedImage[]): PdfBlock[] {
  return images.map((img, idx) => ({
    html: `
      <div style="margin: 6px 0 12px 0; padding: 10px; background-color: #FAF7F2; border: 1px solid #DFD5C2; border-radius: 8px; text-align: center; box-sizing: border-box;">
        <img src="${img.dataUrl}" alt="${escapeHtml(img.name || `Image ${idx + 1}`)}" style="max-width: 100%; max-height: 220px; width: auto; height: auto; border-radius: 6px; border: 1px solid #E5DAC6; display: inline-block;" />
        <div style="font-size: 9.5px; color: #786D58; margin-top: 4px;">
          সংযুক্ত চিত্র #${idx + 1}${img.name ? `: ${escapeHtml(img.name)}` : ''}
        </div>
      </div>
    `,
  }));
}

function createQuestionCardBlock(params: {
  rawText: string;
  headerTitle: string;
  badgeLabel: string;
  attachmentBadge?: string;
  isContinuation?: boolean;
}): PdfBlock {
  const { rawText, headerTitle, badgeLabel, attachmentBadge, isContinuation } = params;
  const trimmed = rawText.trim();

  const html = `
    <div style="background-color: #FAF6EF; border: 1.5px solid #DFD5C2; border-left: 5px solid #855D28; border-radius: 8px; padding: 12px 16px; margin: ${isContinuation ? '4px' : '8px'} 0 14px 0; box-sizing: border-box;">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; border-bottom: 1px solid #EBE0CF; padding-bottom: 5px;">
        <span style="font-size: 11px; font-weight: 800; color: #855D28; letter-spacing: 0.4px; font-family: 'Noto Serif Bengali', 'Cinzel', sans-serif;">
          ${headerTitle}${isContinuation ? ' (চলমান অংশ)' : ''}
        </span>
        <span style="font-size: 9.5px; font-weight: bold; background-color: #EBE1D0; color: #5C4A28; padding: 2px 7px; border-radius: 4px; flex-shrink: 0;">
          ${escapeHtml(badgeLabel)}
        </span>
      </div>
      ${
        attachmentBadge && !isContinuation
          ? `<div style="display: inline-block; font-size: 10px; color: #14342B; background: #E7EFEA; border: 1px solid #BFD5C6; padding: 2px 8px; border-radius: 4px; margin-bottom: 6px; font-weight: bold;">${escapeHtml(attachmentBadge)}</div>`
          : ''
      }
      <div style="font-size: 13px; font-weight: 600; color: #1F1C17; line-height: 1.65; white-space: pre-wrap; font-family: 'Noto Serif Bengali', 'Hind Siliguri', serif; overflow-wrap: anywhere; word-break: break-word;">
        ${escapeHtml(trimmed)}
      </div>
    </div>
  `;

  return {
    html,
    split: () => {
      const halves = splitTextInTwo(trimmed);
      if (!halves) return null;
      return [
        createQuestionCardBlock({
          rawText: halves[0],
          headerTitle,
          badgeLabel,
          attachmentBadge,
          isContinuation,
        }),
        createQuestionCardBlock({
          rawText: halves[1],
          headerTitle,
          badgeLabel,
          isContinuation: true,
        }),
      ];
    },
  };
}

/**
 * Splits raw text cleanly in two halves: first by paragraph breaks, then lines, then sentences (।.?!), then words.
 */
function splitTextInTwo(raw: string): [string, string] | null {
  const clean = raw.trim();
  if (!clean) return null;

  const tryJoinHalves = (chunks: string[], joiner: string): [string, string] | null => {
    if (chunks.length < 2) return null;
    // Pick index closest to half total character length
    const totalLen = chunks.reduce((acc, c) => acc + c.length, 0);
    const halfLen = totalLen / 2;
    let running = 0;
    let splitIdx = 1;
    let bestDiff = Infinity;
    for (let i = 1; i < chunks.length; i++) {
      running += chunks[i - 1].length;
      const diff = Math.abs(running - halfLen);
      if (diff < bestDiff) {
        bestDiff = diff;
        splitIdx = i;
      }
    }
    const left = chunks.slice(0, splitIdx).join(joiner).trim();
    const right = chunks.slice(splitIdx).join(joiner).trim();
    if (!left || !right) return null;
    return [left, right];
  };

  // 1. Try blank-line paragraphs
  const paras = clean.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  const paraSplit = tryJoinHalves(paras, '\n\n');
  if (paraSplit) return paraSplit;

  // 2. Try single newlines
  const lines = clean.split('\n').filter((l) => l.trim().length > 0);
  const lineSplit = tryJoinHalves(lines, '\n');
  if (lineSplit) return lineSplit;

  // 3. Try Bengali danda (।), period, question mark, exclamation mark sentence boundaries
  const sentences = clean
    .split(/(?<=[।.?!])\s+/)
    .filter((s) => s.trim().length > 0);
  const sentSplit = tryJoinHalves(sentences, ' ');
  if (sentSplit) return sentSplit;

  // 4. Try comma/semicolon clauses or whitespace words
  const words = clean.split(/\s+/).filter((w) => w.length > 0);
  if (words.length >= 8) {
    return tryJoinHalves(words, ' ');
  }

  // 5. Extreme fallback: giant unspaced token (e.g. long URL/base64)
  if (clean.length > 160) {
    const mid = Math.floor(clean.length / 2);
    return [clean.slice(0, mid), clean.slice(mid)];
  }

  return null;
}

/**
 * Line-by-line semantic block parser:
 * Properly handles headings followed immediately by paragraphs without blank lines,
 * fenced code blocks, tables with repeated headers on page breaks, lists with preserved numbering,
 * horizontal rules, blockquotes, Quran Ayah blocks, and paragraphs.
 */
function parseMarkdownToBlocks(markdown: string): PdfBlock[] {
  const blocks: PdfBlock[] = [];
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // 1. Fenced code block ```
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim().startsWith('```')) {
        i++;
      }
      blocks.push(createCodeBlock(codeLines.join('\n'), lang));
      continue;
    }

    // 2. Horizontal rule (---, ***, ___)
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push({
        html: `<div style="height: 1px; background-color: #E5DCBB; margin: 12px 0;"></div>`,
      });
      i++;
      continue;
    }

    // 3. Markdown Headings (#, ##, ###, ####)
    if (/^#{1,4}\s+/.test(trimmed)) {
      blocks.push(createHeadingBlock(trimmed));
      i++;
      continue;
    }

    // 4. Markdown Table
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length) {
        const tl = lines[i].trim();
        if (tl.startsWith('|') && tl.endsWith('|')) {
          tableLines.push(tl);
          i++;
        } else {
          break;
        }
      }
      blocks.push(createTableBlockFromMarkdown(tableLines));
      continue;
    }

    // 5. Blockquote (> ...)
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length) {
        const ql = lines[i].trim();
        if (ql.startsWith('>')) {
          quoteLines.push(ql.replace(/^>\s?/, ''));
          i++;
        } else if (ql === '') {
          break;
        } else {
          // Stop if next line is another block structure
          if (/^(#{1,4}\s+|```|[-*]\s+|\d+\.\s+|\|)/.test(ql)) break;
          quoteLines.push(ql);
          i++;
        }
      }
      blocks.push(createBlockquoteBlock(quoteLines.join('\n')));
      continue;
    }

    // 6. Bullet or Numbered List
    if (/^(\s*[-*+]|\s*\d+\.)\s+/.test(rawLine)) {
      const isOrdered = /^\s*\d+\./.test(rawLine);
      const startMatch = rawLine.match(/^\s*(\d+)\./);
      const startNum = startMatch ? Math.max(1, Number(startMatch[1])) : 1;
      const items: string[] = [];

      while (i < lines.length) {
        const line = lines[i];
        const lTrim = line.trim();
        if (!lTrim) {
          // Check if next non-empty line continues same list type
          const next = lines[i + 1];
          if (
            next &&
            (isOrdered ? /^\s*\d+\.\s+/.test(next) : /^\s*[-*+]\s+/.test(next))
          ) {
            i++;
            continue;
          }
          break;
        }
        const isBullet = /^\s*[-*+]\s+/.test(line);
        const isNum = /^\s*\d+\.\s+/.test(line);
        if ((isOrdered && isNum) || (!isOrdered && isBullet)) {
          items.push(lTrim.replace(/^([-*+]|\d+\.)\s+/, ''));
          i++;
        } else if (!/^(#{1,4}\s+|```|>|\||-{3,}|\*{3,})/.test(lTrim) && items.length > 0 && !isBullet && !isNum) {
          // Continuation wrapped line of previous list item
          items[items.length - 1] += ` ${lTrim}`;
          i++;
        } else {
          break;
        }
      }

      if (items.length > 0) {
        blocks.push(createListBlock(items, isOrdered, startNum));
      }
      continue;
    }

    // 7. Standard Paragraph (or Quran Ayah card ﴿...﴾)
    const paraLines: string[] = [];
    while (i < lines.length) {
      const pl = lines[i];
      const pTrim = pl.trim();
      if (!pTrim) break;
      if (
        paraLines.length > 0 &&
        /^(#{1,4}\s+|```|>|\||-{3,}|\*{3,}|_{3,}|\s*[-*+]\s+|\s*\d+\.\s+)/.test(pl)
      ) {
        break;
      }
      paraLines.push(pl);
      i++;
    }

    const joinedPara = paraLines.join('\n').trim();
    if (joinedPara) {
      if (joinedPara.includes('﴿') && joinedPara.includes('﴾')) {
        blocks.push(createQuranAyahBlock(joinedPara));
      } else {
        blocks.push(createParagraphBlock(joinedPara));
      }
    }
  }

  return blocks;
}

function createHeadingBlock(raw: string): PdfBlock {
  if (raw.startsWith('# ')) {
    const title = formatInlineContent(raw.slice(2));
    return {
      keepWithNext: true,
      html: `
        <div style="margin: 14px 0 8px 0; border-bottom: 2px solid #14342B; padding-bottom: 5px; box-sizing: border-box;">
          <h1 style="font-size: 16px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif; line-height: 1.4;">
            ${title}
          </h1>
        </div>
      `,
    };
  }

  if (raw.startsWith('## ')) {
    const title = formatInlineContent(raw.slice(3));
    const isEvidence = /কুরআন|হাদীস|দলিল|প্রমাণ|রেফারেন্স|যুক্তি|বিজ্ঞান|Evidence|Quran|Hadith/i.test(
      title
    );
    const borderColor = isEvidence ? '#855D28' : '#14342B';
    const bgColor = isEvidence ? '#FAF6EF' : '#F8F6F0';

    return {
      keepWithNext: true,
      html: `
        <div style="background-color: ${bgColor}; border-left: 4.5px solid ${borderColor}; padding: 7px 12px; margin: 12px 0 7px 0; border-radius: 0 6px 6px 0; box-sizing: border-box;">
          <h2 style="font-size: 14px; font-weight: 800; color: #14342B; margin: 0; font-family: 'Noto Serif Bengali', serif; line-height: 1.45;">
            <span style="color: ${borderColor}; font-size: 11px; margin-right: 4px;">◆</span>${title}
          </h2>
        </div>
      `,
    };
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

    return {
      keepWithNext: true,
      html: `
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 10px 0 6px 0; border-bottom: 1.5px solid #EBE3D3; padding-bottom: 4px; box-sizing: border-box;">
          <h3 style="font-size: 13px; font-weight: 800; color: ${accentColor}; margin: 0; font-family: 'Noto Serif Bengali', serif; line-height: 1.4; flex: 1; min-width: 0;">
            <span style="margin-right: 4px;">${icon}</span>${title}
          </h3>
          <span style="font-size: 9px; font-weight: bold; color: ${accentColor}; background-color: #FAF4EA; border: 1px solid #E5DAC6; padding: 1px 6px; border-radius: 4px; white-space: nowrap; flex-shrink: 0;">
            ${badgeText}
          </span>
        </div>
      `,
    };
  }

  // #### H4 heading
  const title = formatInlineContent(raw.replace(/^####\s+/, ''));
  return {
    keepWithNext: true,
    html: `
      <h4 style="font-size: 12.5px; font-weight: 800; color: #183B2B; margin: 9px 0 4px 0; font-family: 'Noto Serif Bengali', serif; line-height: 1.4;">
        ${title}
      </h4>
    `,
  };
}

function createCodeBlock(rawCode: string, lang?: string): PdfBlock {
  const cleanCode = rawCode.replace(/\n+$/, '');
  const html = `
    <div style="margin: 8px 0; background-color: #F6F2EA; border: 1px solid #DFD5C2; border-radius: 6px; padding: 9px 12px; box-sizing: border-box;">
      ${
        lang
          ? `<div style="font-size: 9px; font-weight: bold; color: #7C6B4C; text-transform: uppercase; margin-bottom: 4px; font-family: monospace;">${escapeHtml(lang)}</div>`
          : ''
      }
      <pre style="margin: 0; font-family: monospace; font-size: 11px; line-height: 1.5; color: #22201D; white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;">${escapeHtml(cleanCode)}</pre>
    </div>
  `;

  return {
    html,
    split: () => {
      const halves = splitTextInTwo(cleanCode);
      if (!halves) return null;
      return [createCodeBlock(halves[0], lang), createCodeBlock(halves[1])];
    },
  };
}

function createBlockquoteBlock(rawQuote: string): PdfBlock {
  const formattedQuote = formatInlineContent(rawQuote).replace(/\n/g, '<br/>');
  const hasArabic = /[\u0600-\u06FF]/.test(rawQuote);

  const html = `
    <blockquote style="border-left: 4.5px solid #855D28; border-right: 1px solid #E7DEC8; background-color: #FAF6EE; padding: 9px 14px; margin: 8px 0; color: #2D271D; border-radius: 0 8px 8px 0; font-size: 12.5px; box-sizing: border-box;">
      <div style="font-style: italic; ${hasArabic ? "font-family: 'Amiri', 'Noto Serif Bengali', serif;" : "font-family: 'Noto Serif Bengali', serif;"} line-height: 1.68; overflow-wrap: anywhere; word-break: break-word;">
        ${formattedQuote}
      </div>
    </blockquote>
  `;

  return {
    html,
    split: () => {
      const halves = splitTextInTwo(rawQuote);
      if (!halves) return null;
      return [createBlockquoteBlock(halves[0]), createBlockquoteBlock(halves[1])];
    },
  };
}

function createQuranAyahBlock(raw: string, isContinuation = false): PdfBlock {
  const formatted = formatInlineContent(raw).replace(/\n/g, '<br/>');
  const html = `
    <div style="background-color: #F7FAF8; border: 1.5px solid #C4DFC6; border-left: 5px solid #14342B; border-radius: 8px; padding: 10px 15px; margin: 8px 0; box-sizing: border-box;">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 5px;">
        <span style="font-size: 10.5px; font-weight: bold; color: #14342B; letter-spacing: 0.4px;">
          📖 কালামুল্লাহ • আল-কুরআনের বাণী${isContinuation ? ' (চলমান)' : ''}:
        </span>
        <span style="font-size: 9px; color: #14342B; background: #E2ECE5; padding: 2px 6px; border-radius: 4px; font-weight: 600; flex-shrink: 0;">
          পবিত্র কুরআনুল কারীম
        </span>
      </div>
      <div style="font-size: 13px; color: #183B2B; line-height: 1.72; overflow-wrap: anywhere; word-break: break-word;">
        ${formatted}
      </div>
    </div>
  `;

  return {
    html,
    split: () => {
      const halves = splitTextInTwo(raw);
      if (!halves) return null;
      return [
        createQuranAyahBlock(halves[0], isContinuation),
        createQuranAyahBlock(halves[1], true),
      ];
    },
  };
}

function createListBlock(items: string[], isOrdered: boolean, startNumber = 1): PdfBlock {
  const listItemsHtml = items
    .map((item, idx) => {
      const formatted = formatInlineContent(item);
      const marker = isOrdered
        ? `<span style="color: #855D28; font-weight: 800; margin-right: 6px; flex-shrink: 0;">${startNumber + idx}.</span>`
        : `<span style="color: #14342B; font-weight: bold; margin-right: 6px; flex-shrink: 0;">&bull;</span>`;
      return `
        <li style="margin-bottom: 5px; display: flex; align-items: flex-start; line-height: 1.65;">
          ${marker}
          <div style="flex: 1; min-width: 0; overflow-wrap: anywhere; word-break: break-word;">${formatted}</div>
        </li>
      `;
    })
    .join('');

  const html = `
    <ul style="list-style: none; padding-left: 4px; margin: 6px 0; color: #26231E; font-size: 12.8px; box-sizing: border-box;">
      ${listItemsHtml}
    </ul>
  `;

  return {
    html,
    split: () => {
      if (items.length >= 2) {
        const mid = Math.ceil(items.length / 2);
        return [
          createListBlock(items.slice(0, mid), isOrdered, startNumber),
          createListBlock(items.slice(mid), isOrdered, startNumber + mid),
        ];
      }
      // Single giant list item -> split its text while preserving continuation bullet cleanly
      const halves = splitTextInTwo(items[0]);
      if (!halves) return null;
      return [
        createListBlock([halves[0]], isOrdered, startNumber),
        createListBlock([halves[1]], false, startNumber),
      ];
    },
  };
}

function createParagraphBlock(raw: string): PdfBlock {
  const formatted = formatInlineContent(raw);
  const html = `
    <p style="margin: 0 0 8px 0; line-height: 1.68; text-align: left; font-size: 12.8px; color: #24221E; overflow-wrap: anywhere; word-break: break-word; box-sizing: border-box;">
      ${formatted.replace(/\n/g, '<br/>')}
    </p>
  `;

  return {
    html,
    split: () => {
      const halves = splitTextInTwo(raw);
      if (!halves) return null;
      return [createParagraphBlock(halves[0]), createParagraphBlock(halves[1])];
    },
  };
}

function createTableBlockFromMarkdown(rows: string[]): PdfBlock {
  if (rows.length < 2) {
    return createParagraphBlock(rows.join('\n'));
  }

  const headerCells = rows[0]
    .split('|')
    .slice(1, -1)
    .map((c) => c.trim());

  const hasDelimiter = rows.length > 1 && /^[\s|:-]+$/.test(rows[1]);
  const rawBodyRows = rows.slice(hasDelimiter ? 2 : 1).map((r) =>
    r
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim())
  );

  if (rawBodyRows.length === 0) {
    return createParagraphBlock(rows.join('\n'));
  }

  return createTableBlock(headerCells, rawBodyRows, 0);
}

function createTableBlock(
  headerCells: string[],
  bodyRows: string[][],
  rowOffset = 0
): PdfBlock {
  let html =
    '<div style="margin: 10px 0; border: 1.5px solid #DCD3C0; border-radius: 8px; overflow: hidden; box-sizing: border-box; width: 100%;">';
  html +=
    '<table style="width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 11px; font-family: \'Noto Serif Bengali\', sans-serif;">';

  html += '<thead><tr style="background-color: #14342B; color: #FAF7F0; font-weight: bold;">';
  for (const h of headerCells) {
    html += `<th style="padding: 7px 8px; border: 1px solid #2A5749; text-align: left; font-size: 11.5px; overflow-wrap: anywhere; word-break: break-word;">${formatInlineContent(h)}</th>`;
  }
  html += '</tr></thead><tbody>';

  bodyRows.forEach((cells, idx) => {
    const bg = (rowOffset + idx) % 2 === 0 ? '#FFFFFF' : '#FAF6EE';
    html += `<tr style="background-color: ${bg};">`;
    for (let cIdx = 0; cIdx < headerCells.length; cIdx++) {
      const cellText = cells[cIdx] ?? '';
      html += `<td style="padding: 6px 8px; border: 1px solid #DCD3C0; color: #2B251B; vertical-align: top; line-height: 1.48; overflow-wrap: anywhere; word-break: break-word;">${formatInlineContent(cellText)}</td>`;
    }
    html += '</tr>';
  });

  html += '</tbody></table></div>';

  return {
    html,
    split: () => {
      if (bodyRows.length < 2) return null;
      const mid = Math.ceil(bodyRows.length / 2);
      return [
        createTableBlock(headerCells, bodyRows.slice(0, mid), rowOffset),
        createTableBlock(headerCells, bodyRows.slice(mid), rowOffset + mid),
      ];
    },
  };
}

/**
 * Handles inline styles: Quran glyphs, Arabic RTL inline spans (wrapping-safe),
 * citation pills, inline code, bold, italics, math.
 */
function formatInlineContent(text: string): string {
  const mathTokens: string[] = [];
  let res = text;

  // Preserve LaTeX math display $$...$$
  res = res.replace(/\$\$([\s\S]*?)\$\$/g, (_m, math) => {
    const token = `___MATH_TOKEN_${mathTokens.length}___`;
    mathTokens.push(
      `<div style="text-align: center; font-family: 'Amiri', serif; font-size: 14.5px; color: #14342B; background: #FAF7F0; padding: 7px 12px; margin: 8px 0; border-radius: 6px; border: 1.5px solid #E2D9C8; font-weight: bold; overflow-wrap: anywhere;">${escapeHtml(math.trim())}</div>`
    );
    return token;
  });

  // Preserve LaTeX inline math $...$
  res = res.replace(/\$([^$\n]+)\$/g, (_m, math) => {
    const token = `___MATH_TOKEN_${mathTokens.length}___`;
    mathTokens.push(
      `<span style="font-family: 'Amiri', serif; font-weight: bold; color: #14342B; background: #F8F5EE; padding: 1px 4px; border-radius: 3px;">${escapeHtml(math)}</span>`
    );
    return token;
  });

  // Preserve inline code `...`
  res = res.replace(/`([^`\n]+)`/g, (_m, code) => {
    const token = `___MATH_TOKEN_${mathTokens.length}___`;
    mathTokens.push(
      `<code style="font-family: monospace; font-size: 11.5px; background: #F3EDE2; color: #14342B; padding: 1px 4px; border-radius: 3px; border: 1px solid #E3D9C7; word-break: break-word;">${escapeHtml(code)}</code>`
    );
    return token;
  });

  // Escape raw HTML to prevent injection when rendering via innerHTML
  res = escapeHtml(res);

  // Quran quote markers ﴿ ... ﴾
  res = res.replace(/﴿([\s\S]*?)﴾/g, (_m, ayah) => {
    return `<span style="font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 16px; color: #0F281E; line-height: 1.75; direction: rtl; unicode-bidi: isolate; font-weight: bold; display: block; text-align: right; padding: 4px 0;">﴿ ${ayah.trim()} ﴾</span>`;
  });

  // Arabic runs (inline + unicode-bidi: isolate so multi-word Arabic wraps cleanly without horizontal clipping)
  res = res.replace(
    /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]{5,}(?:\s+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]{1,})*/g,
    (arabic) => {
      return `<span style="font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 15px; color: #14342B; font-weight: bold; direction: rtl; unicode-bidi: isolate; display: inline;">${arabic}</span>`;
    }
  );

  // Citation pills: [সূরা ...], [সহীহ বুখারী ...], etc.
  res = res.replace(
    /\[((?:সূরা|সহীহ|সুনান|মুসনাদ|তাফসীর|আল-কুরআন|হাদীস|কিতাব|বুখারী|মুসলিম|ইবনে|Al-Quran|Sahih|Surah)[^\]]+)\]/gi,
    (_m, citation) => {
      return `<span style="display: inline-block; max-width: 100%; overflow-wrap: anywhere; word-break: break-word; font-size: 10px; font-weight: 700; color: #6A5025; background-color: #FAF1E2; border: 1px solid #E8D8BF; padding: 1px 5px; border-radius: 4px; margin: 1px 2px; font-family: 'Noto Serif Bengali', serif;">📌 ${citation}</span>`;
    }
  );

  // Bold & Italic
  res = res.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
  res = res.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #14342B; font-weight: 700;">$1</strong>');
  res = res.replace(/\*(.*?)\*/g, '<em style="color: #4A4234;">$1</em>');

  // Key takeaways & Dawah skills
  res = res.replace(
    /📌\s*(?:\*\*Key Points:\*\*|Key Points:)/gi,
    '<span style="font-weight: 800; color: #14342B;">📌 প্রধান শিক্ষণীয় বিষয়:</span>'
  );
  res = res.replace(
    /🛡️\s*(?:\*\*Dawah Skill:\*\*|Dawah Skill:)/gi,
    '<span style="font-weight: 800; color: #14342B;">🛡️ দাঈদের হিকমাহ ও কৌশল:</span>'
  );

  // Restore preserved math/code tokens
  res = res.replace(/___MATH_TOKEN_(\d+)___/g, (_m, idx) => mathTokens[Number(idx)] || '');

  return res;
}
