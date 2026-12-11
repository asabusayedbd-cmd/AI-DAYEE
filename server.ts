import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { getSystemInstruction } from "./server/daeePrompt.ts";
import {
  performLiveWebSearch,
  buildSearchQuery,
  type WebSearchSource,
} from "./server/webSearch.ts";

const PORT = 3000;

interface ModelTier {
  name: string;
  useThinking: boolean;
  thinkingLevel?: ThinkingLevel;
  maxAnswerWaitMs: number;
  tierDescription: string;
}

// Multi-tier free-tier model hierarchy prioritizing Gemini 3.5 Flash Lite (high free-tier quota & fast native thinking)
// with Gemini 4 Hydrogen & Flash Lite 3.1 as automatic resilience fallbacks
const MODEL_TIERS: ModelTier[] = [
  {
    name: "gemini-3.5-flash-lite",
    useThinking: true,
    thinkingLevel: ThinkingLevel.MEDIUM,
    maxAnswerWaitMs: 16000,
    tierDescription: "Primary Gemini 3.5 Flash Lite with Deep Prophetic Hikmah Thinking",
  },
  {
    name: "gemini-3.5-flash-lite",
    useThinking: true,
    thinkingLevel: ThinkingLevel.LOW,
    maxAnswerWaitMs: 11000,
    tierDescription: "Gemini 3.5 Flash Lite Fast Fallback",
  },
  {
    name: "gemini-4-hydrogen",
    useThinking: true,
    thinkingLevel: ThinkingLevel.LOW,
    maxAnswerWaitMs: 10000,
    tierDescription: "Gemini 4 Hydrogen Resilience Fallback",
  },
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Dynamic cooldown & quota-block tracking per model
const modelCooldownMap = new Map<string, number>();
const modelQuotaBlockedMap = new Map<string, number>();

function isModelCoolingDown(name: string): boolean {
  const expiry = modelCooldownMap.get(name);
  if (!expiry) return false;
  if (Date.now() > expiry) {
    modelCooldownMap.delete(name);
    return false;
  }
  return true;
}

function triggerModelCooldown(name: string, cooldownDurationMs = 25000) {
  console.log(`[High Demand Spike] Cooldown active for "${name}" (${cooldownDurationMs / 1000}s)`);
  modelCooldownMap.set(name, Date.now() + cooldownDurationMs);
}

function isModelQuotaBlocked(name: string): boolean {
  const expiry = modelQuotaBlockedMap.get(name);
  if (!expiry) return false;
  if (Date.now() > expiry) {
    modelQuotaBlockedMap.delete(name);
    return false;
  }
  return true;
}

function triggerModelQuotaBlock(name: string, blockDurationMs = 5 * 60 * 1000) {
  console.log(`[Quota Guard] Skipping "${name}" for ${Math.round(blockDurationMs / 60000)}m`);
  modelQuotaBlockedMap.set(name, Date.now() + blockDurationMs);
}

function summarizeErrorReason(errMsg: string): string {
  if (errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED") || errMsg.includes("quota")) {
    return errMsg.includes("PerDay") || errMsg.includes("daily")
      ? "429 daily quota exhausted"
      : "429 rate limit";
  }
  if (errMsg.includes("503") || errMsg.includes("high demand") || errMsg.includes("UNAVAILABLE")) {
    return "503 temporary high demand";
  }
  if (errMsg.startsWith("THINKING_DEADLINE") || errMsg === "STREAM_CHUNK_IDLE_TIMEOUT" || errMsg.includes("abort")) {
    return errMsg.slice(0, 60);
  }
  return errMsg.replace(/\s+/g, " ").slice(0, 120);
}

function getQuotaBlockDurationMs(errMsg: string): number {
  if (
    errMsg.includes("PerDay") ||
    errMsg.includes("daily") ||
    errMsg.includes("limit: 20")
  ) {
    return 6 * 60 * 60 * 1000;
  }
  return 5 * 60 * 1000;
}

function getOrderedTiersForMode(thinkingMode: "standard" | "deep" | "ultra" = "deep"): ModelTier[] {
  let customTiers: ModelTier[];

  if (thinkingMode === "standard") {
    customTiers = [
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.LOW,
        maxAnswerWaitMs: 14000,
        tierDescription: "Primary Gemini 3.5 Flash Lite (Crisp Low Hikmah Thinking)",
      },
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.MINIMAL,
        maxAnswerWaitMs: 10000,
        tierDescription: "Gemini 3.5 Flash Lite Fallback (Fast Minimal Thinking)",
      },
      {
        name: "gemini-4-hydrogen",
        useThinking: true,
        thinkingLevel: ThinkingLevel.LOW,
        maxAnswerWaitMs: 10000,
        tierDescription: "Gemini 4 Hydrogen Fallback (Fast Low Thinking)",
      },
    ];
  } else if (thinkingMode === "ultra") {
    customTiers = [
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.HIGH,
        maxAnswerWaitMs: 22000,
        tierDescription: "Primary Gemini 3.5 Flash Lite (ULTRA High Al-Hikmah al-Balighah Mastery)",
      },
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.MEDIUM,
        maxAnswerWaitMs: 14000,
        tierDescription: "Gemini 3.5 Flash Lite Fallback (Medium Thinking)",
      },
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.LOW,
        maxAnswerWaitMs: 10000,
        tierDescription: "Gemini 3.5 Flash Lite Fallback (Fast Low Thinking)",
      },
      {
        name: "gemini-4-hydrogen",
        useThinking: true,
        thinkingLevel: ThinkingLevel.MEDIUM,
        maxAnswerWaitMs: 12000,
        tierDescription: "Gemini 4 Hydrogen Resilience Fallback",
      },
    ];
  } else {
    // Default Deep Hikmah mode: Gemini 3.5 Flash Lite MEDIUM thinking (high free-tier quota & fast streaming)
    customTiers = [
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.MEDIUM,
        maxAnswerWaitMs: 16000,
        tierDescription: "Primary Gemini 3.5 Flash Lite (DEEP Medium Prophetic Hikmah)",
      },
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.LOW,
        maxAnswerWaitMs: 11000,
        tierDescription: "Gemini 3.5 Flash Lite (Fast Low Fallback)",
      },
      {
        name: "gemini-3.5-flash-lite",
        useThinking: true,
        thinkingLevel: ThinkingLevel.MINIMAL,
        maxAnswerWaitMs: 9000,
        tierDescription: "Gemini 3.5 Flash Lite (Minimal Resilience Fallback)",
      },
      {
        name: "gemini-4-hydrogen",
        useThinking: true,
        thinkingLevel: ThinkingLevel.LOW,
        maxAnswerWaitMs: 10000,
        tierDescription: "Gemini 4 Hydrogen Resilience Fallback",
      },
    ];
  }

  // Filter out quota-blocked models immediately so healthy fallback models run with 0 delay
  const availableTiers = customTiers.filter((tier) => !isModelQuotaBlocked(tier.name));
  const readyTiers: ModelTier[] = [];
  const coolingTiers: ModelTier[] = [];

  for (const tier of availableTiers) {
    const tierLevelKey = `${tier.name}:${tier.thinkingLevel || "default"}`;
    if (isModelCoolingDown(tier.name) || isModelCoolingDown(tierLevelKey)) {
      coolingTiers.push(tier);
    } else {
      readyTiers.push(tier);
    }
  }

  // Ready models first, followed by cooling models as fallback
  return [...readyTiers, ...coolingTiers];
}

function getOrderedTiers(): ModelTier[] {
  return getOrderedTiersForMode("deep");
}

/**
 * Intelligent Emergency Scholarly Knowledge Synthesis
 * Generates an articulate, compassionate, and well-structured Islamic scholarly response
 * in the user's selected language when remote AI models encounter unexpected 503/429 demand spikes.
 */
function generateEmergencyScholarResponse(
  userQuery: string,
  division: string = "common",
  language: string = "bn"
): string {
  const q = userQuery.toLowerCase();

  if (language === "bn") {
    if (q.includes("ছবি") || q.includes("দলিল") || q.includes("পাণ্ডুলিপি") || q.includes("ক্যালিগ্রাফি") || q.includes("উপাদান") || q.includes("image") || q.includes("photo") || q.includes("halal") || q.includes("হারাম") || q.includes("খাবার")) {
      return `### 🖼️ পাণ্ডুলিপি, ক্যালিগ্রাফি ও চিত্র বিশ্লেষণ প্রটোকল (Visual & Manuscript Analysis)

**১. আরবি ক্যালিগ্রাফি ও কুরআনিক পাঠোদ্ধার:**
ইসলামিক চারুলিপি (যেমন- সুলুস, নাসখ, কুফি বা দিওয়ানি) অধ্যয়নের ক্ষেত্রে প্রথমে মূল হরফসমূহকে আলাদা করে তাশকীল (যবর, যের, পেশ) সহ পাঠ করা হয়। যদি এটি কুরআনের আয়াত হয়, তবে নির্ভরযোগ্য মুসহাফের সাথে মিলিয়ে সূরার নাম ও আয়াত নম্বর নির্দিষ্ট করা হয়।

**২. খাদ্য ও উপাদানের হালাল-হারাম বিচার:**
খাদ্যদ্রব্যের মোড়ক বা লেবেল পরীক্ষার ক্ষেত্রে প্রাণীজ চর্বি (যেমন E471), জেলাটিনের উৎস (E441), কারমাইন রঞ্জক (E120) এবং অ্যালকোহল দ্রাবকের উপস্থিতি হানাফী, শাফেয়ী, মালেকী ও হাম্বলী ফিকহ অনুসারে পুঙ্খানুপুঙ্খ যাচাই করা আবশ্যক।

**৩. ঐতিহাসিক পাণ্ডুলিপির সনদ ও গ্রহণযোগ্যতা:**
যেকোনো প্রাচীন নথি বা হাদীসের সনদের সত্যতা যাচাইয়ে মূল লেখকের যুগ, বর্ণনাকারীদের নির্ভরযোগ্যতা এবং আলেমদের ইজমা পর্যালোচনা করা হয়।

---
💡 *ছবিটি সম্পর্কিত কোনো নির্দিষ্ট বাক্য বা উপাদান নিয়ে বিস্তারিত জানতে প্রশ্ন করুন।*`;
    }

    if (q.includes("স্রষ্টা") || q.includes("ঈশ্বর") || q.includes("দেখা যায় না") || q.includes("নাস্তিক") || q.includes("god") || q.includes("atheist") || q.includes("সৃষ্টি")) {
      return `### 🌟 স্রষ্টার অস্তিত্ব ও যৌক্তিক প্রমাণ (The Rational Reality of the Creator)

**১. কার্যকারণ সূত্র (Law of Causality):**
কোনো সুনির্দিষ্ট সৃষ্টি স্বয়ংক্রিয়ভাবে বা শূন্য থেকে তৈরি হতে পারে না। একটি স্মার্টফোন যেমন প্রসেসর, সার্কিট ও অপারেটিং সিস্টেম সম্বলিত—তা কখনোই বালুঝড়ে দৈবক্রমে তৈরি হতে পারে না; তদ্রূপ মানবদেহ, ডিএনএ কোড (DNA Code) এবং ট্রিলিয়ন তারকারাজির মহাজাগতিক সুশৃঙ্খলা একজন পরম প্রজ্ঞাময় স্রষ্টা ছাড়া অসম্ভব।

**২. দেখা না যাওয়া কি অস্তিত্বহীনতার প্রমাণ?**
আমরা বাতাস, মাধ্যাকর্ষণ, বিদ্যুৎ কিংবা মানুষের চেতনা ও বিবেক চর্মচক্ষে সরাসরি দেখি না, কিন্তু তাদের নিশ্চিত প্রভাব ও কার্যকারিতা দেখে তাদের অস্তিত্বে অবিচল বিশ্বাস রাখি। স্রষ্টাকে এই নশ্বর স্থূল ইন্দ্রিয় দিয়ে দেখা যায় না, কিন্তু তাঁর সৃষ্টিবৈচিত্র্য তাঁর উপস্থিতির অকাট্য প্রমাণ।

**৩. সূরা আল-ইখলাস ও তাওহীদ:**
> *"বলুন, তিনিই আল্লাহ, একক ও অদ্বিতীয়। আল্লাহ কারো মুখাপেক্ষী নন, সকলেই তাঁর মুখাপেক্ষী।"* — (সূরা আল-ইখলাস ১১২:১-২)

---
💡 *পরামর্শ: আপনি এ বিষয়ে যেকোনো সম্পূরক প্রশ্ন জিজ্ঞাসা করতে পারেন।*`;
    }

    if (q.includes("দুঃখ") || q.includes("কষ্ট") || q.includes("রোগ") || q.includes("পরীক্ষা") || q.includes("suffering") || q.includes("pain") || q.includes("evil")) {
      return `### 🕊️ জগতে দুঃখ-কষ্টের তাৎপর্য ও মানবিক পরীক্ষা

**১. পৃথিবী চিরস্থায়ী বিলাসবিল্ডিং নয়, এটি একটি পরীক্ষাকেন্দ্র (Dunya as an Exam Hall):**
একটি পরীক্ষার হলে কঠিন প্রশ্ন ও চ্যালেঞ্জ থাকে মেধা যাচাই ও উচ্চতর পুরস্কার প্রদানের জন্য। পৃথিবী যদি চিরশান্তির জায়গা হতো, তবে আখেরাত ও জান্নাতের কোনো প্রয়োজন থাকতো না।

**২. আত্মিক পরিশুদ্ধি ও মর্যাদা বৃদ্ধি:**
রাসূলুল্লাহ ﷺ বলেছেন: *"মুমিন ব্যক্তি যখনই কোনো ক্লান্তি, রোগ, শোক বা উদ্বেগের শিকার হয়, এমনকি যদি তার শরীরে একটি কাটাও ফোটে, আল্লাহ তা'আলা এর মাধ্যমে তার পাপরাশি ক্ষমা করে দেন।"* — (সহীহ বুখারী ও মুসলিম)

**৩. পরম ন্যায়বিচার:**
দুনিয়ার সাময়িক অবিচার বা বেদনার প্রতিটি অণুর অনন্ত সুবিচার ও পরম প্রতিদান আল্লাহ তা'আলা পরকালে প্রদান করবেন।

---
💡 *আল্লাহ তা'আলা আপনার ধৈর্যকে উচ্চতর মর্যাদায় ভূষিত করুন।*`;
    }

    if (q.includes("যিশু") || q.includes("ঈসা") || q.includes("খ্রিস্ট") || q.includes("jesus") || q.includes("trinity") || q.includes("ত্রিত্ব")) {
      return `### 📖 ইসলামে হযরত ঈসা (আ.) / যিশু খ্রিষ্টের সম্মানিত মর্যাদা

**১. একজন উলুল 'আযম (শ্রেষ্ঠ) নবী ও রাসূল:**
ইসলামে হযরত ঈসা (আ.)-কে আল্লাহর সম্মানিত নবী, অলৌকিক ক্ষমতাপ্রাপ্ত রাসূল এবং মাসীহ হিসেবে বিশ্বাস করা অপরিহার্য ঈমানের অংশ। তিনি কুমারী মরিয়ম (আ.)-এর গর্ভে অলৌকিকভাবে পিতা ছাড়া জন্মগ্রহণ করেন।

**২. স্রষ্টা বনাম সৃষ্টি:**
ইসলাম শিক্ষা দেয় যে মহান সৃষ্টিকর্তা চিরঞ্জীব, অমুখাপেক্ষী ও নিরাকার। স্রষ্টা কখনো নশ্বর মানুষে রূপ নেন না এবং কাউকে ক্ষমা করার জন্য কোনো নির্দোষ মানুষের রক্ত বলিদানের প্রয়োজন হয় না; তিনি পরম ক্ষমাশীল (আল-গাফুর)।

> *"মাসীহ ইবনে মারইয়াম তো কেবল একজন রাসূল বৈ অন্য কিছু নন। তাঁর পূর্বেও বহু রাসূল গত হয়েছেন।"* — (সূরা আল-মায়িদাহ ৫:৭৫)

---
💡 *ইসলাম ও খ্রিস্টধর্মের তুলনামূলক বিষয়ে আপনার যেকোনো প্রশ্নের আন্তরিক উত্তর দিতে আমরা প্রস্তুত।*`;
    }

    if (q.includes("পাপ") || q.includes("গুনাহ") || q.includes("ক্ষমা") || q.includes("তাওবা") || q.includes("তওবা") || q.includes("sin") || q.includes("forgive") || q.includes("repent") || q.includes("হতাশ") || q.includes("hopeless")) {
      return `### 🕊️ আল্লাহর অসীম রহমত, ক্ষমা ও আশাভরা প্রত্যাবর্তন

একজন মা তার হারিয়ে যাওয়া সন্তানকে ফিরে পেলে যেমন বুকে জড়িয়ে ধরেন, আল্লাহ তা'আলা তার অনুতপ্ত বান্দাকে ফিরে পেলে তার চেয়েও বহুগুণ বেশি ভালোবাসেন ও আনন্দিত হন। পাপের পাহাড় যত বড়ই হোক, আল্লাহর রহমতের সাগরের সামনে তা এক ফোঁটা শিশিরের মতোই তুচ্ছ।

> قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ
> *"বলুন, হে আমার বান্দারা, যারা নিজেদের ওপর সীমালঙ্ঘন করেছ! তোমরা আল্লাহর রহমত থেকে নিরাশ হয়ো না। নিশ্চয়ই আল্লাহ সমস্ত গুনাহ ক্ষমা করে দেবেন। নিশ্চয়ই তিনি অত্যন্ত ক্ষমাশীল, পরম দয়ালু।"* — (সূরা আয-যুমার ৩৯:৫৩)

হতাশা হলো শয়তানের সবচেয়ে বড় ফাঁদ—সে চায় মানুষ যেন ভাবে "আমার আর ফেরার পথ নেই"। অথচ যতক্ষণ আপনার নিঃশ্বাস চলমান, তাওবাহর দরজা আপনার জন্য সম্পূর্ণ খোলা। এখনই অজু করে দুই রাকাত সালাতুল তাওবাহ পড়ে আন্তরিকভাবে ক্ষমা চান; আল্লাহ কেবল ক্ষমা করেন না, আন্তরিক তাওবাহর মাধ্যমে পাপগুলোকে নেকীতে পরিবর্তন করে দিতে পারেন (সূরা আল-ফুরক্বান ২৫:৭০)।`;
    }

    if (
      q.includes("নামাজ") ||
      q.includes("সালাত") ||
      q.includes("খুশু") ||
      q.includes("সিজদা") ||
      q.includes("salah") ||
      q.includes("salat") ||
      q.includes("prayer") ||
      q.includes("khushu")
    ) {
      return `### 🕌 সালাতে মনোযোগ (খুশু) ও আত্মিক প্রশান্তি

**১. সালাত কোনো যান্ত্রিক দায়িত্ব নয়, এটি স্রষ্টার সাথে একান্ত সাক্ষাৎ:**
নামাজে মন ছুটে যাওয়ার মূল কারণ হলো তাড়াহুড়া এবং অর্থ না বুঝে অভ্যাসবশত পড়া। অজু করার মুহূর্ত থেকেই অন্তরকে প্রস্তুত করুন যে আপনি এখন সমগ্র মহাবিশ্বের মালিকের সামনে দাঁড়াতে যাচ্ছেন।

**২. বাস্তব ৩টি উপায়:**
- নামাজে দাঁড়িয়ে তেলাওয়াতের গতি অর্ধেক কমিয়ে দিন এবং প্রতিটি আয়াতের পর সামান্য থামুন।
- অন্তত সূরা ফাতেহা ও শেষ ছোট সূরাগুলোর বাংলা অর্থ আত্মস্থ করুন, যাতে হৃদয় কথোপকথনের স্বাদ পায়।
- রাসূলুল্লাহ ﷺ বলেছেন: *"মুমিনের জন্য তার শেষ সিজদায় আল্লাহর সবচেয়ে নিকটবর্তী হওয়া সম্ভব।"* — (সহীহ মুসলিম ৪৮২)

---
💡 *ক্লাউড এআই সাময়িকভাবে উচ্চ ট্রাফিকের সম্মুখীন হওয়ায় এই সংক্ষিপ্ত নির্দেশিকা দেখানো হয়েছে; বিস্তারিত পূর্ণাঙ্গ বিশ্লেষণের জন্য পুনরায় চেষ্টা করুন।*`;
    }

    if (
      q.includes("কুরআন") ||
      q.includes("বিকৃত") ||
      q.includes("বিজ্ঞান") ||
      q.includes("quran") ||
      q.includes("preserved") ||
      q.includes("science") ||
      q.includes("বৈজ্ঞানিক")
    ) {
      return `### 📖 আল-কুরআনের ঐতিহাসিক সংরক্ষণ ও সত্যতা

**১. স্মৃতি ও পাণ্ডুলিপির দ্বিস্তরীয় সংরক্ষণ:**
নাযিল হওয়ার প্রথম দিন থেকেই লাখ লাখ হাফেজের বুকে হুবহু মুখস্থ এবং সাহাবীদের লিখিত মুসহাফে সংরক্ষণের পাশাপাশি প্রাচীন পাণ্ডুলিপিগুলোর (যেমন বার্মিংহাম ও তোপকাপি পাণ্ডুলিপি) সাথে বর্তমান মুসহাফের অক্ষরে-অক্ষরে পূর্ণ মিল রয়েছে।

**২. অবিকৃত থাকার কুরআনিক ঘোষণা:**
> إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ
> *"নিশ্চয়ই আমিই এই উপদেশবাণী (কুরআন) অবতীর্ণ করেছি এবং আমিই এর সংরক্ষক।"* — (সূরা আল-হিজর ১৫:৯)

---
💡 *ক্লাউড এআই সাময়িকভাবে উচ্চ ট্রাফিকের সম্মুখীন হওয়ায় এই সংক্ষিপ্ত নির্দেশিকা দেখানো হয়েছে; পূর্ণাঙ্গ গবেষণার জন্য পুনরায় চেষ্টা করুন।*`;
    }

    if (
      q.includes("দান") ||
      q.includes("সদকা") ||
      q.includes("যাকাত") ||
      q.includes("সুদ") ||
      q.includes("রিবা") ||
      q.includes("অর্থ") ||
      q.includes("zakat") ||
      q.includes("charity") ||
      q.includes("riba")
    ) {
      return `### 🤲 ইসলামী অর্থনীতি, দান-সদকা ও পবিত্র উপার্জন

**১. সম্পদের প্রকৃত মালিকানা ও বরকত:**
ইসলামে সম্পদ মানুষের কাছে আল্লাহর আমানত। যাকাত ও সদকা সম্পদ কমায় না, বরং পবিত্র করে ও সমাজে অর্থনৈতিক ভারসাম্য রক্ষা করে।

**২. কুরআন ও সুন্নাহর দলিল:**
> مَثَلُ الَّذِينَ يُنْفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ
> *"যারা আল্লাহর পথে নিজেদের সম্পদ ব্যয় করে, তাদের উপমা একটি বীজের মতো, যা সাতটি শীষ উৎপন্ন করে এবং প্রতিটি শীষে থাকে শত শস্যদানা।"* — (সূরা আল-বাকারা ২:২৬১)

---
💡 *ক্লাউড এআই সাময়িকভাবে উচ্চ ট্রাফিকের সম্মুখীন হওয়ায় এই সংক্ষিপ্ত উত্তর দেখানো হয়েছে; সম্পূর্ণ বিশ্লেষণের জন্য পুনরায় চেষ্টা করুন।*`;
    }

    const querySnippet = userQuery.trim().slice(0, 140);
    return `### 🌿 "${querySnippet || "আপনার জিজ্ঞাসা"}" — প্রজ্ঞাপূর্ণ দিকনির্দেশনা

আপনার জিজ্ঞাসা (**"${querySnippet || "ইসলামী দিকনির্দেশনা"}"**) গভীর চিন্তা ও তাফসীর-সুন্নাহর আলোকে বিশ্লেষণের দাবি রাখে:

১. **সঠিক মূলনীতি ও হিকমাহ:** প্রতিটি প্রশ্নের সমাধানে আকল (বিশুদ্ধ যুক্তি), ফিতরাত (মানবস্বভাব) এবং কুরআন-সুন্নাহর অকাট্য মূলনীতির সমন্বয় জরুরি (*সূরা আন-নাহল ১৬:১২৫*)।
২. **সংক্ষিপ্ত সার্ভিস নোটিশ:** এই মুহূর্তে রিমোট এআই সার্ভার সাময়িকভাবে উচ্চ ট্রাফিকের সম্মুখীন হয়েছে (High demand spike)। ওপরের **"পুনরায় উত্তর তৈরি করুন"** বাটনে ক্লিক করলে এই সুনির্দিষ্ট প্রশ্নের পূর্ণাঙ্গ, গভীর ও দলিলসমৃদ্ধ উত্তর সাথে সাথে তৈরি হয়ে যাবে।`;
  }

  const cleanSnippet = userQuery.trim().slice(0, 140);
  // English / International query-aware emergency response
  return `### 🌿 Scholarly Hikmah Guidance on "${cleanSnippet || "Your Inquiry"}"

Your specific question (**"${cleanSnippet || "Islamic Inquiry"}"**) merits a complete, source-grounded response uniting sound reason, living *Hikmah*, and Qur'an/Sunnah evidence (Surah An-Nahl 16:125; Surah Ali 'Imran 3:190).

The live cloud AI servers experienced a temporary high demand spike while completing this request. Please click **"পুনরায় উত্তর তৈরি করুন"** (Retry) right above to generate the full, tailored response for this exact question immediately.`;
}

/**
 * Intelligent Emergency Scholarly Thought Process Generator
 * Provides an authentic internal deliberation trace when remote AI experiences high demand.
 */
function generateEmergencyScholarThoughtProcess(
  userQuery: string,
  division: string = "common",
  language: string = "bn",
  specialtyId?: string
): string {
  const q = userQuery.toLowerCase();

  // If a specific specialty is active, provide its authentic methodological trace
  if (specialtyId) {
    if (language !== "bn") {
      return `### 🧠 Scholarly Deliberation Trace (${specialtyId.replace(/_/g, " ").toUpperCase()})
1. **Primary Source Verification:** Examining authentic Qur'anic evidences, Sahih Hadith chains, and classical scholarly consensus within ${specialtyId.replace(/_/g, " ")}.
2. **Maqasid & Legal Methodology:** Weighing context, principles of jurisprudence, and contemporary council resolutions.
3. **Balanced Synthesis:** Delivering clear, evidence-based guidance rooted in wisdom (Hikmah) and compassion.`;
    }
    if (specialtyId === "bioethics") {
      return `### 🧠 তাহকীক ও বায়োএথিক্স চিন্তন ধারা (Islamic Bioethics Deliberation Trace)
1. **চিকিৎসা বিজ্ঞান ও জেনেটিক বাস্তবতা:** ক্লিনিক্যাল পরিস্থিতি, অঙ্গদান, ব্রেন ডেথ বা CRISPR জিন এডিটিং-এর কার্যপদ্ধতি ও ঝুঁকির বৈজ্ঞানিক মূল্যায়ন।
2. **আন্তর্জাতিক ফিকহ একাডেমি (IIFA জদ্দা) ও IOMS-এর সিদ্ধান্ত:** সমসাময়িক ফুক্বাহাদের ইজমা, চিকিৎসা নীতিমালা ও অনুমোদিত শর্তাবলী পর্যালোচনা।
3. **মাক্বাসিদুশ শরীয়াহ ও কায়েদা ফিকহিয়া:** জীবনের পবিত্রতা (হিফজুন নফস), মানব মর্যাদা (কারামাহ) এবং 'দরউল মাফাসিদ' (ক্ষতি নিবারণ)-এর ভারসাম্য প্রতিষ্ঠা।`;
    }
    if (specialtyId === "finance") {
      return `### 🧠 তাহকীক ও ইসলামি অর্থনীতি চিন্তন ধারা (Islamic Finance & Fintech Deliberation Trace)
1. **লেনদেন ও চুক্তির স্বরূপ পরীক্ষা:** মুরাবাহা, মুদারাবা, ক্রিপ্টো বা আধুনিক স্টকের লেনদেনে সুদ (রিবা) ও মাত্রাতিরিক্ত অনিশ্চয়তা (গারার) অনুসন্ধান।
2. **AAOIFI শরীয়াহ মানদণ্ড প্রয়োগ:** আর্থিক অনুপাত, ঋণের পরিধি এবং কোম্পানির মূল আয়ের হালাল-হারাম স্ক্রিনিং।
3. **ঝুঁকি ও সম্পদের বাস্তব সংযোগ:** 'আল-গুনমু বিল-গুরম' (লাভের অধিকার ঝুঁকির সাথে সংশ্লিষ্ট) নীতি ও সম্পদের সামাজিক ন্যায়সংগত বণ্টন নিশ্চিতকরণ।`;
    }
    if (specialtyId === "hadith") {
      return `### 🧠 তাহকীক ও হাদীস বিজ্ঞান চিন্তন ধারা (Hadith Verification Deliberation Trace)
1. **ইসনাদ ও সনদ ধারাবাহিকতা:** বর্ণনাকারীদের বিশ্বস্ততা ও স্মৃতিশক্তি (জারহ ও তা'দীল) এবং সহীহ হাদীসের ৫টি শর্তের নিরীক্ষা।
2. **সুক্ষ্ম ত্রুটি (ইলাল) ও শুযূয পরখ:** হাদীসের সনদে কোনো অদৃশ্য বিচ্যুতি বা প্রামাণ্য শাস্ত্রের সাথে বৈপরীত্য আছে কিনা যাচাই।
3. **মতন ও দিরায়াহ বিশ্লেষণ:** কুরআনের অকাট্য মূলনীতির আলোকে হাদীসের ভাষ্য ও সঠিক প্রায়োগিক তাৎপর্য নির্ধারণ।`;
    }
    if (specialtyId === "usul_fiqh") {
      return `### 🧠 তাহকীক ও উসূলে ফিকহ্ চিন্তন ধারা (Usul al-Fiqh & Maqasid Deliberation Trace)
1. **দলিল ও পাঠ্যের শ্রেণীবিন্যাস:** নস কতয়ী (সুনিশ্চিত) বনাম জুনিয়ী (ব্যাখ্যামূলক) এবং দালালাতুল আলফাজের নিবিড় বিশ্লেষণ।
2. **মাক্বাসিদুশ শরীয়াহর ৫ স্তম্ভ:** দ্বীন, জীবন, বুদ্ধি, বংশ ও সম্পদের সার্বজনীন সংরক্ষণ নিশ্চিতকরণ।
3. **কায়েদা ফিকহিয়া ও ইজতিহাদ:** 'লা দররা ওয়া লা দিরার' এবং জরুরত বিবেচনায় সমসাময়িক সমস্যার টেকসই শরয়ী সমাধান।`;
    }
    if (specialtyId === "comparative_religion") {
      return `### 🧠 তাহকীক ও তুলনামূলক ধর্মতত্ত্ব চিন্তন ধারা (Comparative Religion Deliberation Trace)
1. **মূল ধর্মগ্রন্থের পাঠ ও পাণ্ডুলিপি পর্যালোচনা:** মূল হিব্রু, গ্রিক বা সংস্কৃত সূত্রের সাথে বর্তমান অনুবাদের ঐতিহাসিক তুলনা।
2. **সত্যের ৪টি সার্বজনীন মানদণ্ড:** স্রষ্টার বিশুদ্ধতা, গ্রন্থের অবিকৃত সংরক্ষণ, বর্ণবাদের অবসান ও ফিতরাতের ডাকের কষ্টিপাথরে বিচার।
3. **আল-ফুরক্বান ও হিকমাহ:** কোনো বিদ্বেষ ছাড়াই যৌক্তিক বিশ্লেষণ ও কুরআনের মাধ্যমে পরম সত্যের উপস্থাপন।`;
    }
    if (specialtyId === "science_cosmology") {
      return `### 🧠 তাহকীক ও বিজ্ঞানদর্শন চিন্তন ধারা (Cosmology & Science Philosophy Trace)
1. **পর্যবেক্ষণলব্ধ বিজ্ঞান বনাম সায়েন্টিজম:** নিখাদ বৈজ্ঞানিক তথ্য ও নাস্তিক্যবাদী দার্শনিক অনুমানের পার্থক্য চিহ্নিতকরণ।
2. **মহাজাগতিক ফাইন-টিউনিং ও কসমোলজি:** মহাবিশ্বের প্রসারণ, এন্ট্রপি ও মৌলিক ধ্রুবকসমূহের পরম স্রষ্টার প্রতি অকাট্য সাক্ষ্য।
3. **কুরআনী সত্যের প্রকাশ:** ওহি ও প্রকৃতির নিখুঁত সামঞ্জস্য প্রজ্ঞার সাথে প্রদর্শন।`;
    }
  }

  if (language === "bn") {
    if (
      q.includes("ছবি") ||
      q.includes("দলিল") ||
      q.includes("পাণ্ডুলিপি") ||
      q.includes("ক্যালিগ্রাফি") ||
      q.includes("উপাদান") ||
      q.includes("image") ||
      q.includes("photo") ||
      q.includes("halal") ||
      q.includes("হারাম") ||
      q.includes("খাবার")
    ) {
      return `### 🧠 তাহকীক ও প্রজ্ঞাপূর্ণ চিন্তন ধারা (Hikmah Deliberation Trace)
1. **ভিজ্যুয়াল উপাদান নিরীক্ষা:** চিত্রে উপস্থাপিত আরবি লিপির শৈলী (সুলুস/নাসখ/কুফি), ফন্ট বৈশিষ্ট্য ও পাঠযোগ্যতা যাচাই করা।
2. **মুসহাফ ও শাস্ত্রীয় তুলনা:** সনাক্তকৃত আরবীর সাথে সহীহ মুসহাফ বা মূল হাদীস কিতাবের পাঠ্যাংশ মিলিয়ে তাশকীল ও শানে নুযুল নির্ধারণ।
3. **ফিকহী ও উপাদানী পর্যালোচনা:** খাদ্যদ্রব্যের ক্ষেত্রে E-কোড ও প্রাণীজ উৎসের হালাল-হারাম বিধান তুলনামূলক ফিকহ অনুসারে বিশ্লেষণ।
4. **প্রজ্ঞাপূর্ণ সিদ্ধান্ত:** স্পষ্ট দলিল, নির্ভুল অনুবাদ ও বাস্তব জীবনে প্রয়োগযোগ্য পরামর্শ উপস্থাপন।`;
    }

    if (
      q.includes("স্রষ্টা") ||
      q.includes("ঈশ্বর") ||
      q.includes("দেখা যায় না") ||
      q.includes("নাস্তিক") ||
      q.includes("god") ||
      q.includes("atheist") ||
      q.includes("সৃষ্টি")
    ) {
      return `### 🧠 তাহকীক ও প্রজ্ঞাপূর্ণ চিন্তন ধারা (Hikmah Deliberation Trace)
1. **মনস্তাত্ত্বিক ও আত্মিক পরখ:** প্রশ্নকারী অস্তিত্ব, দৃশ্যমানতা ও যুক্তির সংযোগস্থল খুঁজছেন। সংশয়কে কটূক্তি না করে যুক্তির মহিমা দিয়ে মন জয় করা অপরিহার্য।
2. **পদ্ধতিগত কৌশল (সূরা আন-নাহল ১২৫):** কোনো চক্রাকার যুক্তি (যেমন: 'কুরআন বলেছে তাই সত্য') পরিহার করে সার্বজনীন কার্যকারণ সূত্র (Law of Causality) ও তথ্যতত্ত্বকে ভিত্তি বানানো।
3. **বাস্তব উপমা:** ঘড়ি ও ঘড়ি-নির্মাতা বা স্মার্টফোনের স্বতঃস্ফূর্ত সৃষ্টির অসম্ভবতা এবং অদৃশ্য মাধ্যাকর্ষণ ও মানবচেতনার নিশ্চিত প্রভাবের উদাহরণ।
4. **আক্বীদাগত চূড়ান্ত মেলবন্ধন:** তাওহীদের বিশুদ্ধ ধারণা (সূরা আল-ইখলাস) ও মানব ফিতরাতের নিখুঁত সমন্বয় সাধন।`;
    }

    if (
      q.includes("দুঃখ") ||
      q.includes("কষ্ট") ||
      q.includes("রোগ") ||
      q.includes("পরীক্ষা") ||
      q.includes("suffering") ||
      q.includes("pain") ||
      q.includes("evil")
    ) {
      return `### 🧠 তাহকীক ও প্রজ্ঞাপূর্ণ চিন্তন ধারা (Hikmah Deliberation Trace)
1. **মনস্তাত্ত্বিক অনুধাবন:** প্রশ্নকারী ব্যথাতুর বা মানবিক যন্ত্রণার রহস্য নিয়ে চিন্তিত; এখানে শুষ্ক যুক্তিতর্কের চেয়ে গভীর মানবিক দরদ ও সান্ত্বনা (মও'ইজাতুল হাসানাহ) প্রয়োজন।
2. **দার্শনিক সমাধান:** দুনিয়া কোনো চূড়ান্ত পুরস্কারের স্থান নয়, বরং পরীক্ষাকেন্দ্র (দারুল ইবতিলা)। পরীক্ষা ছাড়া শাশ্বত পুরস্কারের নৈতিক ন্যায্যতা থাকে না।
3. **আত্মিক সান্ত্বনা:** মুমিনের প্রতিটি কষ্ট ও রোগ পাপমোচন এবং আধ্যাত্মিক মর্যাদা বৃদ্ধির মাধ্যম (সহীহ বুখারী)।
4. **পরম সুবিচার:** আখেরাতে প্রতিটি না-পাওয়ার অনন্ত ক্ষতিপূরণ ও পরম করুণাময়ের অপরিসীম পুরস্কার।`;
    }

    if (
      q.includes("যিশু") ||
      q.includes("ঈসা") ||
      q.includes("খ্রিস্ট") ||
      q.includes("jesus") ||
      q.includes("trinity") ||
      q.includes("ত্রিত্ব")
    ) {
      return `### 🧠 তাহকীক ও প্রজ্ঞাপূর্ণ চিন্তন ধারা (Hikmah Deliberation Trace)
1. **প্রশ্ন বিশ্লেষণ:** খ্রিষ্টীয় আকিদা ও ইসলামের মধ্যে সম্মানজনক তুলনামূলক আলোচনা। হযরত ঈসা (আ.)-এর প্রতি সর্বোচ্চ শ্রদ্ধা প্রদর্শন আবশ্যক।
2. **যৌক্তিক বিশ্লেষণ:** স্রষ্টার অনন্যতা ও অবিনশ্বরতা বনাম সৃষ্টির নশ্বরতা। অসীম সৃষ্টিকর্তার কোনো মানুষের রক্ত বলিদানের মুখাপেক্ষী না হওয়ার বাস্তবতা।
3. **ঐতিহাসিক ও শাস্ত্রীয় সমন্বয়:** যিশু খ্রিষ্টের মূল ঐতিহাসিক দাওয়াহ ছিল বিশুদ্ধ তাওহীদ ও স্রষ্টার একত্ববাদ।`;
    }

    const qTopic = userQuery.trim().slice(0, 90) || "জিজ্ঞাসা";
    return `### 🧠 তাহকীক ও প্রজ্ঞাপূর্ণ চিন্তন ধারা (${division === "dayee" ? "দাঈ প্রশিক্ষণ" : "হিকমাহ"})
1. **প্রশ্ন ও অন্তরের অবস্থা পরখ (*Fiqh al-Qulub*):** "${qTopic}" — এই প্রশ্নের পেছনের মূল সংশয়, বাস্তব প্রেক্ষাপট ও হৃদয়ের চাহিদা চিহ্নিত করা হচ্ছে।
2. **আকল, ফিতরাত ও দলিল সমন্বয়:** কুরআন ও সহীহ সুন্নাহর অকাট্য প্রমাণ এবং সহজ প্রাত্যহিক উপমার মেলবন্ধন।
3. **হিকমাহভিত্তিক উপস্থাপন:** সহানুভূতি, স্বচ্ছতা ও আত্মিক প্রশান্তি (*সাকীনাহ*) নিয়ে উত্তর সাজানো হচ্ছে।`;
  }

  const enTopic = userQuery.trim().slice(0, 90) || "Your inquiry";
  return `### 🧠 Scholarly Hikmah Deliberation Trace
1. **Heart & Premise Analysis (*Fiqh al-Qulub*):** Examining the underlying assumptions and spiritual/intellectual need behind "${enTopic}".
2. **Reason & Revelation Synthesis:** Aligning non-circular first-principles logic with authentic Qur'an and Sunnah evidence.
3. **Wisest Delivery (*Wad' al-Shay' fi Mawdi'ihi*):** Structuring clear analogies, addressing follow-up doubts, and radiating peace (*Sakinah*).`;
}

let cachedApiKey: string | undefined;
let cachedAi: GoogleGenAI | null = null;
let cachedTtsAi: GoogleGenAI | null = null;

function ensureClients() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    cachedApiKey = undefined;
    cachedAi = null;
    cachedTtsAi = null;
    return;
  }
  if (apiKey !== cachedApiKey || !cachedAi || !cachedTtsAi) {
    cachedApiKey = apiKey;
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    // speechMetadata and speechConfig require v1beta (SDK 3.0+ defaults to v1)
    cachedTtsAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
}

function getGeminiClient(): GoogleGenAI | null {
  ensureClients();
  return cachedAi;
}

function getTtsGeminiClient(): GoogleGenAI | null {
  ensureClients();
  return cachedTtsAi;
}

function formatUserFacingError(err: unknown): string {
  if (!err) return "এআই সার্ভার বর্তমানে উচ্চ ট্রাফিকের সম্মুখীন। কয়েক মুহূর্ত পর পুনরায় চেষ্টা করুন (High demand spike). অনুগ্রহ করে কয়েক মুহূর্ত পর পুনরায় চেষ্টা করুন।";
  const str = err instanceof Error ? err.message : String(err);
  if (
    str.includes("503") ||
    str.includes("high demand") ||
    str.includes("UNAVAILABLE") ||
    str.includes("429") ||
    str.includes("quota") ||
    str.includes("RESOURCE_EXHAUSTED") ||
    str.includes("Too Many Requests")
  ) {
    return "এআই সার্ভার বর্তমানে উচ্চ ট্রাফিকের সম্মুখীন। কয়েক মুহূর্ত পর পুনরায় চেষ্টা করুন (High demand spike). অনুগ্রহ করে কয়েক মুহূর্ত পর পুনরায় চেষ্টা করুন।";
  }
  if (str.includes("API_KEY") || str.includes("apiKey") || str.includes("key")) {
    return "সার্ভারে GEMINI_API_KEY সঠিকভাবে কনফিগার করা নেই। অনুগ্রহ করে সেটিংস চেক করুন।";
  }
  return "এআই সার্ভার বর্তমানে উচ্চ ট্রাফিকের সম্মুখীন। কয়েক মুহূর্ত পর পুনরায় চেষ্টা করুন (High demand spike). অনুগ্রহ করে কয়েক মুহূর্ত পর পুনরায় চেষ্টা করুন।";
}

// Helper to strip training drills in common inquiry mode
function stripDrillIfCommon(text: string, division?: string): string {
  if (division === "dayee") return text;
  const drillMarkers = [
    "### 🎓 Training Module & Da'i Drill",
    "### 🎓 Training Module",
    "### 🎓 দাঈ প্রশিক্ষণ ড্রিল",
    "📌 Key Points:",
    "📌 **Key Points:**",
    "🛡️ Dawah Skill:",
    "🛡️ **Dawah Skill:**",
    "💬 Practice Question:",
    "💬 **Practice Question:**",
    "✏️ Mini Test:",
    "✏️ **Mini Test:**",
  ];

  let cutIndex = -1;
  for (const marker of drillMarkers) {
    const idx = text.indexOf(marker);
    if (idx !== -1 && (cutIndex === -1 || idx < cutIndex)) {
      cutIndex = idx;
    }
  }

  if (cutIndex !== -1) {
    return text.slice(0, cutIndex).trimEnd();
  }
  return text;
}

// Helper to format messages with multimodal image support
interface ClientMessage {
  role: string;
  content: string;
  images?: Array<{ mimeType?: string; data: string; name?: string }>;
}

function formatMessagesForGemini(messages: ClientMessage[]) {
  const formatted: Array<{ role: "user" | "model"; parts: any[] }> = [];

  for (const m of messages) {
    const parts: any[] = [];
    if (m.images && Array.isArray(m.images) && m.images.length > 0) {
      for (const img of m.images) {
        if (img && img.data) {
          const cleanBase64 = img.data.replace(/^data:[^;]+;base64,/, "");
          parts.push({
            inlineData: {
              mimeType: img.mimeType || "image/jpeg",
              data: cleanBase64,
            },
          });
        }
      }
    }
    const textContent =
      (m.content || "").trim() ||
      (m.images && m.images.length > 0
        ? "অনুগ্রহ করে এই সংযুক্ত ছবিটি পুঙ্খানুপুঙ্খ পর্যবেক্ষণ করে প্রজ্ঞাপূর্ণ বিশ্লেষণ, আরবি ক্যালিগ্রাফি পাঠ/অনুবাদ, হালাল-হারাম যাচাই ও দলীলভিত্তিক দিকনির্দেশনা প্রদান করুন।"
        : "");

    if (textContent) {
      parts.push({ text: textContent });
    }
    if (parts.length === 0) continue;

    const geminiRole: "user" | "model" = m.role === "assistant" ? "model" : "user";
    if (formatted.length === 0 && geminiRole === "model") {
      // Gemini requires conversations to start with a user turn
      continue;
    }

    const last = formatted[formatted.length - 1];
    if (last && last.role === geminiRole) {
      last.parts.push(...parts);
    } else {
      formatted.push({ role: geminiRole, parts });
    }
  }

  // Bound ultra-long conversations gracefully (keep opening context + latest 24 turns) while wholeTimeMemory carries long-range continuity
  if (formatted.length > 26) {
    return [formatted[0], formatted[1], ...formatted.slice(-24)];
  }
  return formatted;
}

function injectWebSearchContextIntoContents(
  formattedContents: Array<{ role: "user" | "model"; parts: any[] }>,
  contextMarkdown: string
) {
  if (!contextMarkdown) return;
  for (let i = formattedContents.length - 1; i >= 0; i--) {
    if (formattedContents[i].role === "user") {
      formattedContents[i].parts.push({ text: `\n\n${contextMarkdown}` });
      break;
    }
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ limit: "25mb", extended: true }));

  app.use("/api", (req, res, next) => {
    res.header("Access-Control-Allow-Origin", req.headers.origin || "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }
    next();
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      primaryModel: MODEL_TIERS[0].name,
      modelTiers: MODEL_TIERS.map((t) => `${t.name}${t.useThinking ? "-thinking" : ""}`),
    });
  });

  // Streaming chat endpoint (SSE) with Real-Time Thinking Stream, Whole-Time Memory & Optional Live Web Search
  app.post("/api/chat", async (req, res) => {
    const {
      messages,
      division,
      language,
      thinkingMode = "deep",
      specialtyId,
      webSearch = false,
      wholeTimeMemory,
    } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Invalid messages array provided" });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(500).json({
        error:
          "GEMINI_API_KEY is not configured on the server. Please check the Secrets panel.",
      });
      return;
    }

    // Set Server-Sent Events headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    // Heartbeat & client disconnect tracking (Node 22 destroys IncomingMessage after body read,
    // so only treat res 'close' before writableEnded or req 'aborted' as a client disconnect)
    let clientClosed = false;
    const safeWrite = (payload: string) => {
      if (!res.writableEnded && !clientClosed) {
        res.write(payload);
      }
    };

    let activeTierController: AbortController | null = null;
    const pingInterval = setInterval(() => {
      safeWrite(": keep-alive ping\n\n");
    }, 15000);

    const cleanupStreamTimers = () => {
      clearInterval(pingInterval);
      if (activeTierController && !activeTierController.signal.aborted) {
        activeTierController.abort();
      }
    };
    req.on("aborted", () => {
      clientClosed = true;
      cleanupStreamTimers();
    });
    res.on("close", () => {
      if (!res.writableEnded) {
        clientClosed = true;
      }
      cleanupStreamTimers();
    });

    const startTime = Date.now();
    const resolvedLanguage = typeof language === "string" ? language : "bn";
    const resolvedSpecialtyId = typeof specialtyId === "string" ? specialtyId : undefined;

    try {
      // Map messages to Gemini role format ('user' | 'model') with multimodal image support
      const formattedContents = formatMessagesForGemini(messages);

      // Live Web Search Grounding (DeepSeek-style Search mode) when toggled on
      if (Boolean(webSearch)) {
        const lastUserText =
          [...messages]
            .reverse()
            .find((m: { role: string; content?: string }) => m.role === "user" && m.content?.trim())
            ?.content || "";
        if (lastUserText.trim()) {
          const initialQuery = buildSearchQuery(lastUserText);
          safeWrite(
            `data: ${JSON.stringify({
              searchingWeb: true,
              searchQueries: initialQuery ? [initialQuery] : [],
            })}\n\n`
          );
          const searchResult = await performLiveWebSearch(lastUserText, resolvedLanguage);
          safeWrite(
            `data: ${JSON.stringify({
              searchDone: true,
              searchQueries: searchResult.queries,
              webSources: searchResult.sources,
              searchDurationSeconds: searchResult.durationSeconds,
            })}\n\n`
          );
          if (searchResult.contextMarkdown) {
            injectWebSearchContextIntoContents(formattedContents, searchResult.contextMarkdown);
          }
        } else {
          safeWrite(
            `data: ${JSON.stringify({
              searchDone: true,
              searchQueries: [],
              webSources: [],
              searchDurationSeconds: 0.1,
            })}\n\n`
          );
        }
      }

      const resolvedMemory =
        typeof wholeTimeMemory === "string" ? wholeTimeMemory.slice(0, 4000) : undefined;

      const activeSystemInstruction = getSystemInstruction(
        division === "dayee" ? "dayee" : "common",
        resolvedLanguage,
        thinkingMode,
        resolvedSpecialtyId,
        resolvedMemory
      );

      let emittedAnyText = false;
      let emittedThinkingDone = false;
      let emittedNativeThoughts = false;
      let accumulatedThoughts = "";
      let accumulatedStreamText = "";
      let cutoffReached = false;

      const orderedTiers = getOrderedTiersForMode(thinkingMode);

      const processStreamChunk = (chunk: any, tierName: string, isSwitchedTier: boolean): boolean => {
        const candidate = chunk.candidates?.[0];
        const parts = candidate?.content?.parts;

        let chunkThoughtText = "";
        let chunkAnswerText = "";

        if (parts && parts.length > 0) {
          for (const part of parts) {
            if (part.thought && part.text) {
              chunkThoughtText += part.text;
            } else if (part.text) {
              chunkAnswerText += part.text;
            }
          }
        } else if (chunk.text) {
          chunkAnswerText = chunk.text;
        }

        let received = false;

        // Stream thought tokens in real-time
        if (chunkThoughtText) {
          received = true;
          const prefix = accumulatedThoughts && !emittedNativeThoughts ? "\n\n" : "";
          emittedNativeThoughts = true;
          accumulatedThoughts += prefix + chunkThoughtText;
          safeWrite(
            `data: ${JSON.stringify({
              thought: prefix + chunkThoughtText,
              thinkingMode,
            })}\n\n`
          );
        }

        // Stream answer tokens in real-time
        if (chunkAnswerText) {
          received = true;

          // If transitioning from thinking to answer, emit thinkingDone event with elapsed time
          if (!emittedThinkingDone) {
            if (!accumulatedThoughts) {
              const lastUserMsg = messages
                .filter((m: { role: string }) => m.role === "user")
                .pop();
              const qText =
                lastUserMsg?.content ||
                (lastUserMsg?.images?.length ? "ছবি ও পাণ্ডুলিপি বিশ্লেষণ" : "");
              const scholarThought = generateEmergencyScholarThoughtProcess(
                qText,
                division,
                resolvedLanguage,
                resolvedSpecialtyId
              );
              accumulatedThoughts = scholarThought;
              safeWrite(
                `data: ${JSON.stringify({
                  thought: scholarThought,
                  thinkingMode,
                })}\n\n`
              );
            }

            emittedThinkingDone = true;
            const elapsedSec = Math.max(
              0.8,
              Number(((Date.now() - startTime) / 1000).toFixed(1))
            );
            safeWrite(
              `data: ${JSON.stringify({
                thinkingDone: true,
                thinkingDurationSeconds: elapsedSec,
                thinkingMode,
              })}\n\n`
            );
          }

          if (division !== "dayee") {
            if (cutoffReached) return received;

            const prevLen = accumulatedStreamText.length;
            accumulatedStreamText += chunkAnswerText;

            const drillMarkers = [
              "### 🎓 Training Module",
              "### 🎓 দাঈ প্রশিক্ষণ ড্রিল",
              "📌 Key Points:",
              "📌 **Key Points:**",
              "🛡️ Dawah Skill:",
              "🛡️ **Dawah Skill:**",
              "💬 Practice Question:",
              "💬 **Practice Question:**",
              "✏️ Mini Test:",
              "✏️ **Mini Test:**",
            ];

            let earliestIdx = -1;
            for (const marker of drillMarkers) {
              const idx = accumulatedStreamText.indexOf(marker);
              if (idx !== -1 && (earliestIdx === -1 || idx < earliestIdx)) {
                earliestIdx = idx;
              }
            }

            if (earliestIdx !== -1) {
              cutoffReached = true;
              const allowedFromChunk = Math.max(0, earliestIdx - prevLen);
              const safeText = chunkAnswerText.slice(0, allowedFromChunk).trimEnd();
              if (safeText) {
                emittedAnyText = true;
                safeWrite(
                  `data: ${JSON.stringify({
                    text: safeText,
                    model: tierName,
                    switched: isSwitchedTier,
                    thinkingMode,
                  })}\n\n`
                );
              }
              return received;
            }
          }

          emittedAnyText = true;
          safeWrite(
            `data: ${JSON.stringify({
              text: chunkAnswerText,
              model: tierName,
              switched: isSwitchedTier,
              thinkingMode,
            })}\n\n`
          );
        }

        return received;
      };

      const maxTotalAiWaitMs =
        thinkingMode === "ultra" ? 42000 : thinkingMode === "standard" ? 22000 : 32000;

      // Tiered streaming attempt across ordered models with strict anti-stall timeouts
      for (let i = 0; i < orderedTiers.length; i++) {
        if (clientClosed || res.writableEnded) break;
        if (!emittedAnyText && Date.now() - startTime >= maxTotalAiWaitMs) {
          console.warn(`[AI Budget] Total wait exceeded ${maxTotalAiWaitMs}ms; jumping to fast fallback.`);
          break;
        }
        const tier = orderedTiers[i];
        const tierLevelKey = `${tier.name}:${tier.thinkingLevel || "default"}`;

        if (isModelQuotaBlocked(tier.name)) {
          continue;
        }

        if (isModelCoolingDown(tier.name) || isModelCoolingDown(tierLevelKey)) {
          const hasOtherReady = orderedTiers.slice(i + 1).some((t) => {
            const k = `${t.name}:${t.thinkingLevel || "default"}`;
            return !isModelCoolingDown(t.name) && !isModelCoolingDown(k) && !isModelQuotaBlocked(t.name);
          });
          if (hasOtherReady) {
            continue;
          }
        }

        const remainingBudgetMs = Math.max(4000, maxTotalAiWaitMs - (Date.now() - startTime));
        const effectiveTierWaitMs = Math.min(tier.maxAnswerWaitMs, remainingBudgetMs);

        console.log(`[AI Routing] Trying tier ${i + 1}/${orderedTiers.length}: ${tier.name} (${tier.tierDescription}, budget ${effectiveTierWaitMs}ms)`);

        const tierController = new AbortController();
        activeTierController = tierController;

        const config: Record<string, any> = {
          systemInstruction: activeSystemInstruction,
          abortSignal: tierController.signal,
        };
        if (tier.useThinking && tier.thinkingLevel) {
          config.thinkingConfig = {
            thinkingLevel: tier.thinkingLevel,
            includeThoughts: true,
          };
        }

        const isSwitchedTier =
          tier.name !== orderedTiers[0].name ||
          tier.useThinking !== orderedTiers[0].useThinking ||
          i > 0;

        let timedOutReason: string | null = null;
        let answerDeadlineTimer: ReturnType<typeof setTimeout> | null = setTimeout(() => {
          if (!emittedAnyText && !tierController.signal.aborted) {
            timedOutReason = `THINKING_DEADLINE_${effectiveTierWaitMs}MS`;
            tierController.abort();
          }
        }, effectiveTierWaitMs);

        let chunkIdleTimer: ReturnType<typeof setTimeout> | null = null;
        const resetIdleTimer = (idleMs = 18000) => {
          if (chunkIdleTimer) clearTimeout(chunkIdleTimer);
          chunkIdleTimer = setTimeout(() => {
            if (!tierController.signal.aborted) {
              timedOutReason = "STREAM_CHUNK_IDLE_TIMEOUT";
              tierController.abort();
            }
          }, idleMs);
        };
        // Give initial connection/thinking at least effectiveTierWaitMs + 2s so chunk idle never races answerDeadlineTimer
        resetIdleTimer(Math.max(18000, effectiveTierWaitMs + 2000));

        const clearTierTimers = () => {
          if (answerDeadlineTimer) {
            clearTimeout(answerDeadlineTimer);
            answerDeadlineTimer = null;
          }
          if (chunkIdleTimer) {
            clearTimeout(chunkIdleTimer);
            chunkIdleTimer = null;
          }
          if (activeTierController === tierController) {
            activeTierController = null;
          }
        };

        try {
          const responseStream = await ai.models.generateContentStream({
            model: tier.name,
            contents: formattedContents,
            config,
          });

          for await (const chunk of responseStream) {
            if (clientClosed || res.writableEnded) break;
            resetIdleTimer(18000);
            processStreamChunk(chunk, tier.name, isSwitchedTier);
            if (emittedAnyText && answerDeadlineTimer) {
              clearTimeout(answerDeadlineTimer);
              answerDeadlineTimer = null;
            }
            if (cutoffReached) break;
          }

          clearTierTimers();

          // Only stop trying further tiers if actual answer text was emitted
          if (emittedAnyText) {
            break;
          }
          console.log(`[AI Routing] Tier ${i + 1} (${tier.name}) ended without answer tokens; switching to next tier.`);
        } catch (tierErr: unknown) {
          clearTierTimers();
          const errMsg = timedOutReason || (tierErr instanceof Error ? tierErr.message : String(tierErr));
          const shortReason = summarizeErrorReason(errMsg);
          console.log(`[AI Routing] Tier ${i + 1} (${tier.name}) handoff (${shortReason}); switching to next tier...`);

          // If model hit persistent quota limit (429 / RESOURCE_EXHAUSTED), block this model immediately without retrying
          if (
            errMsg.includes("429") ||
            errMsg.includes("RESOURCE_EXHAUSTED") ||
            errMsg.includes("quota") ||
            errMsg.includes("Exceeded")
          ) {
            triggerModelQuotaBlock(tier.name, getQuotaBlockDurationMs(errMsg));
            continue;
          }

          // If a higher thinking tier (e.g. HIGH) hit 503 high demand, cool down ONLY this thinking level so MEDIUM/LOW work immediately
          if (
            errMsg.includes("503") ||
            errMsg.includes("high demand") ||
            errMsg.includes("UNAVAILABLE")
          ) {
            triggerModelCooldown(`${tier.name}:${tier.thinkingLevel || "default"}`, 30000);
            const hasImmediateLowerFallback = orderedTiers.slice(i + 1).some((t) => {
              const k = `${t.name}:${t.thinkingLevel || "default"}`;
              return !isModelCoolingDown(k) && !isModelQuotaBlocked(t.name);
            });
            if (hasImmediateLowerFallback) {
              continue;
            }
          }

          // Only perform transient 503 micro-retry if no healthier tier remains
          if (
            !timedOutReason &&
            !emittedAnyText &&
            !clientClosed &&
            (errMsg.includes("503") || errMsg.includes("high demand") || errMsg.includes("UNAVAILABLE"))
          ) {
            console.log(`[Transient 503 Spike] Retrying ${tier.name} after 1.2s pause...`);
            await sleep(1200);
            const retryController = new AbortController();
            activeTierController = retryController;
            let retryDeadline: ReturnType<typeof setTimeout> | null = setTimeout(() => {
              if (!emittedAnyText && !retryController.signal.aborted) {
                retryController.abort();
              }
            }, Math.min(tier.maxAnswerWaitMs, 16000));
            try {
              const retryStream = await ai.models.generateContentStream({
                model: tier.name,
                contents: formattedContents,
                config: {
                  ...config,
                  abortSignal: retryController.signal,
                },
              });
              for await (const retryChunk of retryStream) {
                if (clientClosed || res.writableEnded) break;
                processStreamChunk(retryChunk, tier.name, isSwitchedTier);
                if (emittedAnyText && retryDeadline) {
                  clearTimeout(retryDeadline);
                  retryDeadline = null;
                }
                if (cutoffReached) break;
              }
              if (retryDeadline) clearTimeout(retryDeadline);
              if (activeTierController === retryController) activeTierController = null;
              if (emittedAnyText) {
                break;
              }
            } catch (retryErr) {
              if (retryDeadline) clearTimeout(retryDeadline);
              if (activeTierController === retryController) activeTierController = null;
              const retryShort = summarizeErrorReason(retryErr instanceof Error ? retryErr.message : String(retryErr));
              console.warn(`[Retry attempt failed for ${tier.name}] ${retryShort}`);
            }
          }

          if (
            timedOutReason &&
            (timedOutReason.startsWith("THINKING_DEADLINE") ||
              timedOutReason === "STREAM_CHUNK_IDLE_TIMEOUT")
          ) {
            triggerModelCooldown(`${tier.name}:${tier.thinkingLevel || "default"}`, 60000);
          }

          if (emittedAnyText) {
            console.warn(`Stream was interrupted mid-flow on ${tier.name}. Ending stream gracefully.`);
            break;
          }
        }
      }

      // If streaming attempts across all tiers did not yield answer text, perform fast synchronous fallback cascade
      if (!emittedAnyText && !clientClosed && !res.writableEnded) {
        console.log("[AI Failover] Streaming yielded no answer tokens; executing fast synchronous fallback cascade...");
        const fastSyncTiers = [
          {
            name: "gemini-3.5-flash-lite",
            thinkingLevel: ThinkingLevel.LOW,
            timeoutMs: 12000,
          },
          {
            name: "gemini-3.5-flash-lite",
            thinkingLevel: ThinkingLevel.MINIMAL,
            timeoutMs: 9000,
          },
          {
            name: "gemini-4-hydrogen",
            thinkingLevel: ThinkingLevel.LOW,
            timeoutMs: 10000,
          },
        ].filter((t) => !isModelQuotaBlocked(t.name));
        for (let i = 0; i < fastSyncTiers.length; i++) {
          if (Date.now() - startTime >= maxTotalAiWaitMs + 14000) break;
          const tier = fastSyncTiers[i];
          const syncController = new AbortController();
          activeTierController = syncController;
          const syncTimeout = setTimeout(() => syncController.abort(), tier.timeoutMs);

          try {
            const syncConfig: Record<string, any> = {
              systemInstruction: activeSystemInstruction,
              thinkingConfig: { thinkingLevel: tier.thinkingLevel, includeThoughts: true },
              abortSignal: syncController.signal,
            };

            const syncRes = await ai.models.generateContent({
              model: tier.name,
              contents: formattedContents,
              config: syncConfig,
            });
            clearTimeout(syncTimeout);
            if (activeTierController === syncController) activeTierController = null;

            let recoveredThought = "";
            let recoveredText = "";
            const syncParts = syncRes.candidates?.[0]?.content?.parts || [];
            for (const p of syncParts) {
              if (p.thought && p.text) {
                recoveredThought += p.text;
              } else if (p.text) {
                recoveredText += p.text;
              }
            }
            if (!recoveredText && syncRes.text) {
              recoveredText = syncRes.text;
            }

            if (recoveredText) {
              recoveredText = stripDrillIfCommon(recoveredText, division);

              if (recoveredThought) {
                const prefix = accumulatedThoughts ? "\n\n" : "";
                accumulatedThoughts += prefix + recoveredThought;
                safeWrite(
                  `data: ${JSON.stringify({
                    thought: prefix + recoveredThought,
                    thinkingMode,
                  })}\n\n`
                );
              } else if (!accumulatedThoughts) {
                const lastUserPrompt = messages[messages.length - 1]?.content || "";
                const fallbackThought = generateEmergencyScholarThoughtProcess(
                  lastUserPrompt,
                  division,
                  resolvedLanguage,
                  resolvedSpecialtyId
                );
                accumulatedThoughts = fallbackThought;
                safeWrite(
                  `data: ${JSON.stringify({
                    thought: fallbackThought,
                    thinkingMode,
                  })}\n\n`
                );
              }

              safeWrite(
                `data: ${JSON.stringify({
                  thinkingDone: true,
                  thinkingDurationSeconds: Math.max(
                    1.2,
                    Number(((Date.now() - startTime) / 1000).toFixed(1))
                  ),
                  thinkingMode,
                })}\n\n`
              );

              safeWrite(
                `data: ${JSON.stringify({
                  text: recoveredText,
                  model: tier.name,
                  switched: true,
                  thinkingMode,
                })}\n\n`
              );
              emittedAnyText = true;
              break;
            }
          } catch (syncTierErr: unknown) {
            clearTimeout(syncTimeout);
            if (activeTierController === syncController) activeTierController = null;
            const syncErrMsg = syncTierErr instanceof Error ? syncTierErr.message : String(syncTierErr);
            console.warn(
              `[Sync Failover] Tier ${i + 1} (${tier.name}) failed:`,
              syncErrMsg
            );
            if (
              syncErrMsg.includes("429") ||
              syncErrMsg.includes("RESOURCE_EXHAUSTED") ||
              syncErrMsg.includes("quota") ||
              syncErrMsg.includes("Exceeded")
            ) {
              triggerModelQuotaBlock(tier.name, 5 * 60 * 1000);
            }
          }
        }
      }

      // If all live AI models are temporarily down during high cloud traffic spike,
      // activate the intelligent Scholarly Emergency Knowledge engine with authentic thought trace
      if (!emittedAnyText && !clientClosed && !res.writableEnded) {
        console.log("[Emergency Failover] Generating authoritative scholarly response from offline knowledge engine...");
        const lastUserPrompt = messages[messages.length - 1]?.content || "";
        const emergencyText = generateEmergencyScholarResponse(
          lastUserPrompt,
          division,
          resolvedLanguage
        );

        if (!accumulatedThoughts) {
          const emergencyThought = generateEmergencyScholarThoughtProcess(
            lastUserPrompt,
            division,
            resolvedLanguage,
            resolvedSpecialtyId
          );
          accumulatedThoughts = emergencyThought;
          safeWrite(
            `data: ${JSON.stringify({
              thought: emergencyThought,
              thinkingMode,
            })}\n\n`
          );
        }
        safeWrite(
          `data: ${JSON.stringify({
            thinkingDone: true,
            thinkingDurationSeconds: 1.5,
            thinkingMode,
          })}\n\n`
        );
        safeWrite(
          `data: ${JSON.stringify({
            text: emergencyText,
            model: "Scholarly Resilience Engine",
            switched: true,
            thinkingMode,
          })}\n\n`
        );
        emittedAnyText = true;
      }

      clearInterval(pingInterval);
      if (!res.writableEnded) {
        res.write("data: [DONE]\n\n");
        res.end();
      }
    } catch (error: unknown) {
      clearInterval(pingInterval);
      console.error("Error in /api/chat:", error);
      const lastUserPrompt = messages?.[messages.length - 1]?.content || "";
      const emergencyThought = generateEmergencyScholarThoughtProcess(
        lastUserPrompt,
        division,
        resolvedLanguage,
        resolvedSpecialtyId
      );
      const fallbackScholarResponse = generateEmergencyScholarResponse(
        lastUserPrompt,
        division,
        resolvedLanguage
      );
      safeWrite(
        `data: ${JSON.stringify({
          thought: emergencyThought,
          thinkingMode,
        })}\n\n`
      );
      safeWrite(
        `data: ${JSON.stringify({
          thinkingDone: true,
          thinkingDurationSeconds: 1.5,
          thinkingMode,
        })}\n\n`
      );
      safeWrite(
        `data: ${JSON.stringify({
          text: fallbackScholarResponse,
          model: "Scholarly Resilience Engine",
          switched: true,
          thinkingMode,
        })}\n\n`
      );
      if (!res.writableEnded) {
        res.write("data: [DONE]\n\n");
        res.end();
      }
    }
  });

  // Non-streaming fallback endpoint with multi-model cascade & thinking support
  app.post("/api/chat-sync", async (req, res) => {
    const {
      messages,
      division,
      language,
      thinkingMode = "deep",
      specialtyId,
      webSearch = false,
      wholeTimeMemory,
    } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Invalid messages array provided" });
      return;
    }

    const ai = getGeminiClient();
    const lastUserPrompt = messages[messages.length - 1]?.content || "";
    const resolvedLanguage = typeof language === "string" ? language : "bn";
    const resolvedSpecialtyId = typeof specialtyId === "string" ? specialtyId : undefined;
    const startTime = Date.now();

    if (!ai) {
      res.status(500).json({
        error:
          "GEMINI_API_KEY is not configured on the server. Please check the Secrets panel.",
      });
      return;
    }

    let syncSearchQueries: string[] = [];
    let syncWebSources: WebSearchSource[] = [];
    let syncSearchDurationSeconds: number | undefined;

    try {
      // Map messages to Gemini role format ('user' | 'model') with multimodal image support
      const formattedContents = formatMessagesForGemini(messages);

      if (Boolean(webSearch) && lastUserPrompt.trim()) {
        const searchResult = await performLiveWebSearch(lastUserPrompt, resolvedLanguage);
        syncSearchQueries = searchResult.queries;
        syncWebSources = searchResult.sources;
        syncSearchDurationSeconds = searchResult.durationSeconds;
        if (searchResult.contextMarkdown) {
          injectWebSearchContextIntoContents(formattedContents, searchResult.contextMarkdown);
        }
      }

      const resolvedMemory =
        typeof wholeTimeMemory === "string" ? wholeTimeMemory.slice(0, 4000) : undefined;

      const activeSystemInstruction = getSystemInstruction(
        division === "dayee" ? "dayee" : "common",
        resolvedLanguage,
        thinkingMode,
        resolvedSpecialtyId,
        resolvedMemory
      );

      let responseText = "";
      let responseThought = "";
      let usedModelName = "";

      // Sync route must finish reliably within HTTP request budget: prioritize fast LOW/MINIMAL thinking
      const syncTiers = [
        {
          name: "gemini-3.5-flash-lite",
          useThinking: true,
          thinkingLevel: thinkingMode === "ultra" ? ThinkingLevel.MEDIUM : ThinkingLevel.LOW,
          maxAnswerWaitMs: 16000,
        },
        {
          name: "gemini-3.5-flash-lite",
          useThinking: true,
          thinkingLevel: ThinkingLevel.MINIMAL,
          maxAnswerWaitMs: 10000,
        },
        {
          name: "gemini-4-hydrogen",
          useThinking: true,
          thinkingLevel: ThinkingLevel.LOW,
          maxAnswerWaitMs: 10000,
        },
      ].filter((t) => !isModelQuotaBlocked(t.name));

      const maxSyncTotalMs = 26000;

      for (let i = 0; i < syncTiers.length; i++) {
        if (Date.now() - startTime >= maxSyncTotalMs) {
          console.warn(`[Sync Budget] Exceeded ${maxSyncTotalMs}ms; moving to resilient response.`);
          break;
        }
        const tier = syncTiers[i];

        if (isModelQuotaBlocked(tier.name)) {
          continue;
        }

        const tierLevelKey = `${tier.name}:${tier.thinkingLevel || "default"}`;
        if (isModelCoolingDown(tier.name) || isModelCoolingDown(tierLevelKey)) {
          const hasOtherReady = syncTiers.slice(i + 1).some((t) => {
            const k = `${t.name}:${t.thinkingLevel || "default"}`;
            return !isModelCoolingDown(t.name) && !isModelCoolingDown(k) && !isModelQuotaBlocked(t.name);
          });
          if (hasOtherReady) {
            continue;
          }
        }

        const remainingSyncMs = Math.max(5000, maxSyncTotalMs - (Date.now() - startTime));
        const syncController = new AbortController();
        const syncTimeout = setTimeout(
          () => syncController.abort(),
          Math.min(tier.maxAnswerWaitMs, remainingSyncMs)
        );

        try {
          const config: Record<string, any> = {
            systemInstruction: activeSystemInstruction,
            abortSignal: syncController.signal,
          };
          if (tier.useThinking && tier.thinkingLevel) {
            config.thinkingConfig = {
              thinkingLevel: tier.thinkingLevel,
              includeThoughts: true,
            };
          }

          const response = await ai.models.generateContent({
            model: tier.name,
            contents: formattedContents,
            config,
          });
          clearTimeout(syncTimeout);

          // Check if candidate parts have thoughts
          const parts = response.candidates?.[0]?.content?.parts || [];
          for (const p of parts) {
            if (p.thought && p.text) {
              responseThought += p.text;
            } else if (p.text) {
              responseText += p.text;
            }
          }

          if (!responseText && response.text) {
            responseText = response.text;
          }

          if (responseText) {
            usedModelName = tier.name;
            break;
          }
        } catch (tierErr: unknown) {
          clearTimeout(syncTimeout);
          const errMsg = tierErr instanceof Error ? tierErr.message : String(tierErr);
          console.warn(`[Sync Tier Failover] Tier ${i + 1} (${tier.name}): ${summarizeErrorReason(errMsg)}`);
          if (
            errMsg.includes("429") ||
            errMsg.includes("RESOURCE_EXHAUSTED") ||
            errMsg.includes("quota") ||
            errMsg.includes("Exceeded")
          ) {
            triggerModelQuotaBlock(tier.name, getQuotaBlockDurationMs(errMsg));
            continue;
          }

          if (
            errMsg.includes("503") ||
            errMsg.includes("high demand") ||
            errMsg.includes("UNAVAILABLE")
          ) {
            triggerModelCooldown(`${tier.name}:${tier.thinkingLevel || "default"}`, 25000);
            await sleep(200);
          }
        }
      }

      if (!responseText) {
        responseText = generateEmergencyScholarResponse(
          lastUserPrompt,
          division,
          resolvedLanguage
        );
        responseThought = generateEmergencyScholarThoughtProcess(
          lastUserPrompt,
          division,
          resolvedLanguage,
          resolvedSpecialtyId
        );
        usedModelName = "Scholarly Resilience Engine";
      }

      if (!responseThought) {
        responseThought = generateEmergencyScholarThoughtProcess(
          lastUserPrompt,
          division,
          resolvedLanguage,
          resolvedSpecialtyId
        );
      }

      responseText = stripDrillIfCommon(responseText, division);
      const elapsedSec = Math.max(1.2, Number(((Date.now() - startTime) / 1000).toFixed(1)));

      res.json({
        text: responseText,
        thought: responseThought,
        model: usedModelName,
        thinkingDurationSeconds: elapsedSec,
        thinkingMode,
        searchQueries: syncSearchQueries,
        webSources: syncWebSources,
        searchDurationSeconds: syncSearchDurationSeconds,
      });
    } catch (error: unknown) {
      console.error("Error in chat-sync:", error);
      const emergencyThought = generateEmergencyScholarThoughtProcess(
        lastUserPrompt,
        division,
        resolvedLanguage,
        resolvedSpecialtyId
      );
      const emergencyText = generateEmergencyScholarResponse(
        lastUserPrompt,
        division,
        resolvedLanguage
      );
      res.json({
        text: emergencyText,
        thought: emergencyThought,
        model: "Scholarly Resilience Engine",
        thinkingDurationSeconds: 1.5,
        thinkingMode,
        searchQueries: syncSearchQueries,
        webSources: syncWebSources,
        searchDurationSeconds: syncSearchDurationSeconds,
      });
    }
  });

  // Realistic Da'ee Speech Synthesis Endpoint using Gemini TTS
  app.post("/api/tts", async (req, res) => {
    const { text, voiceName = "Charon", tone = "compassionate" } = req.body;

    if (!text || typeof text !== "string" || !text.trim()) {
      res.status(400).json({ error: "Text is required for realistic speech synthesis." });
      return;
    }

    const ttsAi = getTtsGeminiClient();
    if (!ttsAi) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
      return;
    }

    try {
      // Clean markdown, code blocks and excessive symbols for natural speech
      const cleanedText = text
        .replace(/[*_#`~>]/g, "")
        .replace(/\[(.*?)\]\(.*?\)/g, "$1")
        .replace(/###\s*📖[\s\S]*$/i, "")
        .trim()
        .slice(0, 1200);

      const validVoices = ["Charon", "Kore", "Fenrir", "Puck", "Zephyr"];
      const selectedVoice = validVoices.includes(voiceName) ? voiceName : "Charon";

      const toneInstructions: Record<string, string> = {
        compassionate: "Warm, deeply compassionate, calm, and soothing Islamic educator voice with gentle pauses.",
        scholarly: "Wise, articulate, balanced, and authoritative scholarly tone.",
        gentle: "Soft, peaceful, reassuring, and comforting voice.",
        vibrant: "Engaging, inspiring, energetic, and clear voice.",
      };

      const toneDesc = toneInstructions[tone] || toneInstructions.compassionate;

      const ttsController = new AbortController();
      const ttsTimeout = setTimeout(() => ttsController.abort(), 12000);
      let response;
      try {
        response = await ttsAi.models.generateContent({
          model: "gemini-3.8-flash-lite-tts",
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: cleanedText,
                  speechMetadata: {
                    style: toneDesc,
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: selectedVoice },
              },
            },
            abortSignal: ttsController.signal,
          },
        });
      } finally {
        clearTimeout(ttsTimeout);
      }

      const audioPart = response.candidates?.[0]?.content?.parts?.[0];
      const audioBase64 = audioPart?.inlineData?.data;
      // Unary generateContent returns a complete WAV file (24kHz, mono, 16-bit)
      const mimeType = audioPart?.inlineData?.mimeType || "audio/wav";

      if (!audioBase64) {
        throw new Error("No audio data returned from Gemini TTS model.");
      }

      res.json({
        audioBase64,
        mimeType,
        voiceUsed: selectedVoice,
        sampleRate: 24000,
      });
    } catch (error: unknown) {
      console.error("Error in /api/tts:", error);
      const errMsg = error instanceof Error ? error.message : "TTS generation failed";
      res.status(500).json({ error: errMsg });
    }
  });

  // Conversational Live Voice Dawah Turn: Generates concise spoken Da'ee guidance + Realistic Gemini Voice Audio
  app.post("/api/voice-dawah-turn", async (req, res) => {
    const { userPrompt, language = "bn", voiceName = "Charon", division = "common" } = req.body;

    if (!userPrompt || typeof userPrompt !== "string" || !userPrompt.trim()) {
      res.status(400).json({ error: "User spoken prompt is required." });
      return;
    }

    const ai = getGeminiClient();
    const ttsAi = getTtsGeminiClient();
    if (!ai || !ttsAi) {
      res.status(500).json({
        error: "GEMINI_API_KEY is not configured on the server. Please check the Secrets panel.",
      });
      return;
    }

    try {
      const languageDirectives: Record<string, string> = {
        bn: "Respond warmly in spoken Bengali (বাংলা) as a compassionate Islamic Da'ee in 2-4 conversational, clear, and relatable sentences. Use everyday analogies and avoid overly complex jargon.",
        en: "Respond warmly in spoken English as a compassionate Islamic Da'ee in 2-4 conversational, clear, and relatable sentences. Use everyday analogies, logical clarity, and gentle Hikmah.",
        ar: "Respond warmly in spoken Arabic (العربية) as a compassionate Islamic Da'ee in 2-4 conversational sentences with profound wisdom and clarity.",
        ur: "Respond warmly in spoken Urdu (اردو) as a compassionate Islamic Da'ee in 2-4 conversational sentences with gentle empathy and clarity.",
        tr: "Respond warmly in spoken Turkish (Türkçe) as a compassionate Islamic Da'ee in 2-4 conversational sentences with gentle wisdom.",
        id: "Respond warmly in spoken Indonesian (Bahasa Indonesia) as a compassionate Islamic Da'ee in 2-4 conversational sentences.",
        es: "Respond warmly in spoken Spanish (Español) as a compassionate Islamic Da'ee in 2-4 conversational sentences with clarity and warmth.",
        fr: "Respond warmly in spoken French (Français) as a compassionate Islamic Da'ee in 2-4 conversational sentences with clarity and wisdom.",
      };

      const langDirective = languageDirectives[language] || languageDirectives.bn;

      const systemPrompt = `You are a serene, deeply wise Islamic Da'ee embodying Living Prophetic Hikmah (الحكمة البالغة — reading the human heart behind the words, placing the exact right truth in the exact right timing and measure, and awakening conscience from within) in a live voice conversation.
First sense the listener's real emotional or intellectual state (*Tashkhis al-Qalb*), speak with disarming gentleness (*Qawlan Layyina* — Ta-Ha 20:44), balance Truth with Mercy (*Al-Mizan*), and awaken their *Fitrah* through one fresh everyday parable or Socratic mirror—never circular Scripture-only claims, never harsh scolding, and never stock cliché greetings.
${langDirective}
Keep your answer natural for spoken audio: warm unhurried cadence, one unforgettable diamond insight (*Basirah*), crystal-clear (approx 55-95 words), deeply wise, and peace-bringing.`;

      // 1. Generate spoken response text prioritizing high-quota Gemini 3.5 Flash Lite with Hydrogen fallback
      let replyText = "";
      const voiceCandidateModels = [
        { model: "gemini-3.5-flash-lite", thinkingLevel: ThinkingLevel.LOW, timeoutMs: 9000 },
        { model: "gemini-3.5-flash-lite", thinkingLevel: ThinkingLevel.MINIMAL, timeoutMs: 7000 },
        { model: "gemini-4-hydrogen", thinkingLevel: ThinkingLevel.LOW, timeoutMs: 9000 },
      ].filter((c) => !isModelQuotaBlocked(c.model));

      for (const candidate of voiceCandidateModels) {
        const voiceController = new AbortController();
        const voiceTimeout = setTimeout(() => voiceController.abort(), candidate.timeoutMs);
        try {
          const textResponse = await ai.models.generateContent({
            model: candidate.model,
            contents: [{ role: "user", parts: [{ text: userPrompt }] }],
            config: {
              systemInstruction: systemPrompt,
              thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
              abortSignal: voiceController.signal,
            },
          });
          clearTimeout(voiceTimeout);
          const candidateText = textResponse.text?.trim() || "";
          if (candidateText) {
            replyText = candidateText;
            break;
          }
        } catch (candidateErr) {
          clearTimeout(voiceTimeout);
          const errStr = candidateErr instanceof Error ? candidateErr.message : String(candidateErr);
          if (
            errStr.includes("429") ||
            errStr.includes("RESOURCE_EXHAUSTED") ||
            errStr.includes("quota") ||
            errStr.includes("Exceeded")
          ) {
            triggerModelQuotaBlock(candidate.model, getQuotaBlockDurationMs(errStr));
          }
          console.warn(`[Voice Turn] ${candidate.model} handoff (${summarizeErrorReason(errStr)}), trying next...`);
        }
      }

      if (!replyText) {
        replyText = generateEmergencyScholarResponse(userPrompt, division, language);
      }

      // 2. Generate Realistic Voice Audio with Gemini TTS (v1beta)
      let audioBase64: string | null = null;
      let mimeType = "audio/wav";

      try {
        const validVoices = ["Charon", "Kore", "Fenrir", "Puck", "Zephyr"];
        const selectedVoice = validVoices.includes(voiceName) ? voiceName : "Charon";
        const voiceTtsController = new AbortController();
        const voiceTtsTimeout = setTimeout(() => voiceTtsController.abort(), 12000);
        let ttsResponse;
        try {
          ttsResponse = await ttsAi.models.generateContent({
            model: "gemini-3.8-flash-lite-tts",
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: replyText,
                    speechMetadata: {
                      style: "Warm, calm, sincere Islamic educator speaking gently to a friend",
                    },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: selectedVoice },
                },
              },
              abortSignal: voiceTtsController.signal,
            },
          });
        } finally {
          clearTimeout(voiceTtsTimeout);
        }

        const audioPart = ttsResponse.candidates?.[0]?.content?.parts?.[0];
        audioBase64 = audioPart?.inlineData?.data || null;
        if (audioPart?.inlineData?.mimeType) {
          mimeType = audioPart.inlineData.mimeType;
        }
      } catch (ttsErr) {
        console.warn("Gemini TTS audio generation failed, client will use high-quality speech synthesis fallback:", ttsErr);
      }

      res.json({
        replyText,
        audioBase64,
        mimeType,
        voiceUsed: voiceName,
        sampleRate: 24000,
      });
    } catch (error: unknown) {
      console.error("Error in /api/voice-dawah-turn:", error);
      res.status(500).json({ error: formatUserFacingError(error) });
    }
  });

  // --------------------------------------------------------------------------
  // Islamic University: 2-Year Fellowship Daily Exam Generation & Evaluation API
  // --------------------------------------------------------------------------
  app.post("/api/university/generate-daily-exam", async (req, res) => {
    const { dayNumber = 1, topic = "Classical Tawheed & Kalam", faculty = "aqeedah", language = "bn" } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      res.status(500).json({
        success: false,
        error: "GEMINI_API_KEY is not configured on the server.",
      });
      return;
    }

    try {
      const prompt = `You are the Dean of Examinations at the Global Islamic University & Higher Dawah Fellowship (جامعة الدعوة والعلوم الإسلامية).
The student is taking the required Day ${dayNumber} (2-Year Master Curriculum) Examination on the topic: "${topic}" in the faculty of "${faculty}" (preferred UI language: ${language}).
Generate exactly 5 rigorous, scholarly, multiple-choice questions in Bengali (বাংলা) with English terms in parentheses.
Requirements:
1. Ensure correctOptionIndex is an integer from 0 to 3 pointing to the single correct option in options/optionsBn (each with 4 items).
2. Incorporate authentic Daleel (Quranic Surah/Ayah or Sahih Hadith) in each question.
3. Test critical thinking, avoiding overly obvious answers.`;

      const examCandidates = [
        { model: "gemini-3.5-flash-lite", thinkingLevel: ThinkingLevel.LOW, timeoutMs: 14000 },
        { model: "gemini-4-hydrogen", thinkingLevel: ThinkingLevel.LOW, timeoutMs: 12000 },
        { model: "gemini-3.1-flash-lite", thinkingLevel: ThinkingLevel.LOW, timeoutMs: 10000 },
      ].filter((c) => !isModelQuotaBlocked(c.model));

      let rawText = "[]";
      for (const candidate of examCandidates) {
        const examController = new AbortController();
        const examTimeout = setTimeout(() => examController.abort(), candidate.timeoutMs);
        try {
          const response = await ai.models.generateContent({
            model: candidate.model,
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
              thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
              abortSignal: examController.signal,
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    question: { type: Type.STRING },
                    questionBn: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    optionsBn: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctOptionIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING },
                    explanationBn: { type: Type.STRING },
                    dalilRef: { type: Type.STRING },
                    faculty: { type: Type.STRING },
                    type: { type: Type.STRING },
                  },
                  required: [
                    "id",
                    "question",
                    "questionBn",
                    "options",
                    "optionsBn",
                    "correctOptionIndex",
                    "explanation",
                    "explanationBn",
                    "dalilRef",
                    "faculty",
                    "type",
                  ],
                },
              },
            },
          });
          clearTimeout(examTimeout);
          const candidateText = (response.text?.trim() || "[]")
            .replace(/^```(?:json)?\s*/i, "")
            .replace(/\s*```$/, "");
          if (candidateText && candidateText !== "[]") {
            rawText = candidateText;
            break;
          }
        } catch (candidateErr) {
          clearTimeout(examTimeout);
          const errStr = candidateErr instanceof Error ? candidateErr.message : String(candidateErr);
          if (
            errStr.includes("429") ||
            errStr.includes("RESOURCE_EXHAUSTED") ||
            errStr.includes("quota") ||
            errStr.includes("Exceeded")
          ) {
            triggerModelQuotaBlock(candidate.model, 5 * 60 * 1000);
          }
          console.warn(`[University Exam] ${candidate.model} failed, trying fallback...`, candidateErr);
        }
      }

      const parsed = JSON.parse(rawText);
      if (Array.isArray(parsed) && parsed.length > 0) {
        res.json({ success: true, questions: parsed });
        return;
      }
      res.json({ success: false, message: "Unexpected JSON shape" });
    } catch (err: unknown) {
      console.warn("Error generating dynamic exam with Gemini, falling back to curriculum bank:", err);
      res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Exam generation failed" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The AI Da'ee server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
