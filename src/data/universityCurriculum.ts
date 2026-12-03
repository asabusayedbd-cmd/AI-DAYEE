import { DailyLesson, SemesterInfo, ExamQuestion } from '../types';

export const UNIVERSITY_SEMESTERS: SemesterInfo[] = [
  {
    semesterNumber: 1,
    year: 1,
    name: 'Year 1 • Semester 1: Foundations of Epistemology, Pure Tawheed & Arabic Usul',
    nameBn: '১ম বর্ষ • ১ম সেমিস্টার: ইসলামি জ্ঞানতত্ত্ব, নিখাদ তাওহীদ ও আরবি উসূল',
    arabicName: 'الفصل الأول: أسس المعرفة الإسلامية والتوحيد الخالص',
    description: 'Mastering classical Islamic epistemology, the Kalam cosmological argument, Asma wa Sifat, refutation of materialism, and classical Arabic hermeneutic grammar.',
    descriptionBn: 'ইসলামি জ্ঞানতত্ত্বের ভিত্তি, দর্শন ও কালাম শাস্ত্র, আল্লাহর সিফাত, বস্তুবাদ খণ্ডন এবং বিশুদ্ধ আরবি ভাষাতাত্ত্বিক উসূলের পুঙ্খানুপুঙ্খ অধ্যায়ন।',
    creditHours: 22,
    dayRange: [1, 90],
    facultiesCovered: ['aqeedah', 'usul_fiqh', 'history_civilization'],
  },
  {
    semesterNumber: 2,
    year: 1,
    name: 'Year 1 • Semester 2: Quranic Hermeneutics, Hadith Sciences & GORAP Dawah Methodology',
    nameBn: '১ম বর্ষ • ২য় সেমিস্টার: উলূমুল কুরআন, হাদিস শাস্ত্র ও বৈজ্ঞানিক দাওয়াহ্ পদ্ধতি',
    arabicName: 'الفصل الثاني: علوم القرآن والسنة ومناهج الدعوة الميدانية',
    description: 'Systematic study of Usul al-Tafsir, Sanad & Matn analysis (Jarh wa Ta’dil), transmission integrity, and hands-on GORAP conversational street dawah.',
    descriptionBn: 'উসূলে তাফসীর, তাখরীজ ও জারহ-তাদীল শাস্ত্র, হাদিসের বিশুদ্ধতা পরীক্ষণ এবং আন্তর্জাতিক জিওআরএপি (GORAP) ভিত্তিক মাঠপর্যায়ের দাওয়াহ্ কৌশল।',
    creditHours: 24,
    dayRange: [91, 180],
    facultiesCovered: ['tafsir', 'hadith', 'dawah_apologetics'],
  },
  {
    semesterNumber: 3,
    year: 2,
    name: 'Year 2 • Semester 3: Comparative Religion, Biblical Criticism & Atheism Deconstruction',
    nameBn: '২য় বর্ষ • ৩য় সেমিস্টার: তুলনামূলক ধর্মতত্ত্ব, বাইবেলীয় সমালোচনা ও আধুনিক নাস্তিক্যবাদ খণ্ডন',
    arabicName: 'الفصل الثالث: مقارنة الأديان، النقد النصي، وتفكيك الإلحاد المعاصر',
    description: 'In-depth critical review of the Hebrew Bible, New Testament Greek texts, Vedic traditions, scientism, evolutionary naturalism, and the moral argument.',
    descriptionBn: 'হিব্রু ও গ্রিক বাইবেলের পান্ডুলিপি পর্যালোচনা, সনাতন ধর্মগ্রন্থ, আধুনিক বৈজ্ঞানিক বস্তুবাদ ও নাস্তিক্যবাদের স্ববিরোধিতা খণ্ডনের একাডেমিক শিক্ষা।',
    creditHours: 24,
    dayRange: [181, 270],
    facultiesCovered: ['comparative_religion', 'science_cosmology', 'modernity_doubts'],
  },
  {
    semesterNumber: 4,
    year: 2,
    name: 'Year 2 • Semester 4: Bioethics, Modern Islamic Finance, Pastoral Counseling & Sanad Defense',
    nameBn: '২য় বর্ষ • ৪র্থ সেমিস্টার: আধুনিক বায়োএথিক্স, ইসলামিক ফাইন্যান্স, আধ্যাত্মিক থেরাপি ও সনদপত্র অর্জন',
    arabicName: 'الفصل الرابع: الأخلاقيات الطبية، المعاملات المعاصرة، ورسالة الإجازة',
    description: 'Applied Islamic jurisprudence on genetics, brain death, cryptocurrency, Sukuk, spiritual counseling (Tazkiyah), and formal graduation thesis defense.',
    descriptionBn: 'চিকিৎসা বিজ্ঞান ও জেনেটিক্সের শরয়ী বিধান, ডিজিটাল অর্থনীতি ও ফাইন্যান্স, নাফসের ব্যাধি দূরীকরণ এবং চূড়ান্ত গবেষক সনদ (Sanad) পরীক্ষা।',
    creditHours: 24,
    dayRange: [271, 730],
    facultiesCovered: ['bioethics', 'finance', 'tazkiyah_psychology', 'family_society', 'halal_standards'],
  },
];

// Curated comprehensive Master Daily Lessons (Days 1 - 10 + procedural dynamic generation for all 730 days)
export const MASTER_DAILY_LESSONS: Record<number, DailyLesson> = {
  1: {
    dayNumber: 1,
    year: 1,
    semester: 1,
    quarter: 1,
    courseCode: 'AQD-101',
    facultyId: 'aqeedah',
    title: 'The Axiom of Contingency & The Kalam Cosmological Argument',
    titleBn: 'দিনের পাঠ ১: আক্বীদা ও অস্তিত্বের যুক্তি — কালাম মহাজাগতিক প্রমাণ ও আকস্মিকতা',
    arabicTitle: 'الدرس الأول: دليل الحدوث والإمكان وإثبات واجب الوجود',
    learningObjective: 'Master the logical necessity of a Necessary Being (Wajib al-Wujud) using the Contingency and Kalam Cosmological frameworks without circular reasoning.',
    learningObjectiveBn: 'যুক্তির আলোকে মহাবিশ্বের সৃষ্ট হওয়ার আবশ্যকতা এবং অনাদি স্রষ্টার (ওয়াজিবুল উজূদ) অস্তিত্বের যৌক্তিক প্রমাণ আয়ত্ত করা।',
    coreAyah: 'أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ • أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ ۚ بَل لَّا يُوقِنُونَ',
    ayahRef: 'সূরা আত-তূর (Surah At-Tur 52:35-36)',
    coreHadith: 'كَانَ اللَّهُ وَلَمْ يَكُنْ شَيْءٌ غَيْرُهُ، وَكَانَ عَرْشُهُ عَلَى الْمَاءِ',
    hadithRef: 'সহীহ বুখারী: ৭৪১৮ (Sahih al-Bukhari)',
    tuitionLecture: `1. The Four Logical Possibilities:
Whenever we reflect upon the universe, reason presents only four ontological possibilities:
a) The universe came from absolute absolute nothingness (0 -> 1 without cause) - logically absurd; 'Nothing' has no causal efficacy.
b) The universe created itself - logically impossible; requires existence prior to existence (a self-contradiction).
c) An infinite regress of past finite causes existed - intellectually bankrupt; like an infinite chain of dominoes never initiating motion.
d) The universe was brought into existence by an Uncaused, Necessary, Transcendent, All-Powerful Cause - the only rational conclusion (Allah).

2. Classical Terminology:
- 'Hadith' (حادث): That which has a beginning in time.
- 'Mumkin al-Wujud' (ممكن الوجود): Contingent entity; its existence or non-existence is equally conceivable.
- 'Wajib al-Wujud' (واجب الوجود): The Necessary Being whose non-existence is inherently impossible.`,
    tuitionLectureBn: `১. অস্তিত্বের চারটি যৌক্তিক সম্ভাবনা:
যেকোনো চিন্তাশীল মানুষের সামনে মহাবিশ্বের আগমন নিয়ে কেবল ৪টি যুক্তিসঙ্গত বিকল্প থাকতে পারে:
ক) মহাবিশ্ব 'পরম শূন্য' (Absolute Nothing) থেকে কোনো কারণ ছাড়া নিজেই উদয় হয়েছে — এটি সম্পূর্ণ অযৌক্তিক, কারণ শূন্যের কোনো ক্ষমতা বা ইচ্ছাশক্তি নেই।
খ) মহাবিশ্ব নিজেকে নিজেই সৃষ্টি করেছে — এটি স্ববিরোধী (Self-Contradictory), কারণ সৃষ্টি করার জন্য তাকে নিজের অস্তিত্বের পূর্বেই বিদ্যমান থাকতে হতো!
গ) অতীতের একটি অসীম কারণের ধারাবাহিকতা (Infinite Regress / তাসালসুল) চলছে — এটি যুক্তিতে বাতিল, কারণ অসীম পেছনের কারণ থাকলে বর্তমান মুহূর্ত কখনোই আসতে পারতো না।
ঘ) মহাবিশ্বকে একজন অনাদি, অসীম পরাক্রমশালী, ইচ্ছাশক্তি সম্পন্ন স্বয়ম্ভু স্রষ্টা অস্তিত্বে এনেছেন — এবং এটিই একমাত্র অনিবার্য সত্য (আল্লাহু আকবার)।

২. শাস্ত্রীয় পরিভাষা:
- হাদিস (حادث): যা পূর্বে ছিল না, পরে অস্তিত্ব লাভ করেছে।
- মুমকিনুল উজূদ (ممكن الوجود): যার অস্তিত্ব ও অনস্তিত্ব উভয়ই সম্ভব—যা টিকে থাকার জন্য অন্যের ওপর নির্ভরশীল।
- ওয়াজিবুল উজূদ (واجب الوجود): যিনি স্বয়ংসম্পূর্ণ, যাঁর অনস্তিত্ব অসম্ভব—তিনিই হলেন আল্লাহ রব্বুল আলামীন।`,
    practicalExercise: 'Dawah Practical: Roleplay with an agnostic physics undergraduate who claims quantum vacuum fluctuations disprove God. Show them that quantum fluctuations are not philosophical "nothingness", but physical laws operating on spacetime foam.',
    practicalExerciseBn: 'দাওয়াহ্ ব্যবহারিক অনুশীলন: একজন অজ্ঞেয়বাদী শিক্ষার্থী যিনি দাবি করেন কোয়ান্টাম ফ্ল্যাকচুয়েশনের কারণে মহাবিশ্ব নিজে থেকেই হতে পারে—তাকে বুঝিয়ে বলুন যে কোয়ান্টাম ভ্যাকুয়াম শূন্য নয়, বরং সেখানেও শক্তি ও প্রাকৃতিক নিয়মের উপস্থিতি রয়েছে, যার পেছনে নিয়মরচয়িতা প্রয়োজন।',
    suggestedQueryForAI: 'একজন নাস্তিক বিজ্ঞানীকে কোয়ান্টাম ভ্যাকুয়াম ও কালাম কসমোলজিক্যাল আর্গুমেন্ট দিয়ে স্রষ্টার অনিবার্যতা কীভাবে সহজ ভাষায় প্রমাণ করব?',
    examQuestions: [
      {
        id: 'q1-1',
        question: 'Which of the following describes the philosophical fallacy of "Infinite Regress" (Tasalsul) in classical Islamic theology?',
        questionBn: 'ইসলামি কালাম শাস্ত্রে "অসীম পেছনের কারণের ধারাবাহিকতা" (তাসালসুল / Infinite Regress)-কে কেন বাতিল বলা হয়?',
        options: [
          'Because an infinite chain of contingent causes cannot produce the first actualization',
          'Because science cannot measure beyond the Planck length',
          'Because matter always multiplies over time',
          'Because ancient Greek philosophers believed in it',
        ],
        optionsBn: [
          'কারণ যদি প্রতিটি কারণ তার পূর্ববর্তী কারণের ওপর নির্ভরশীল হয় এবং তার কোনো সূচনা না থাকে, তবে বর্তমান ঘটনা কখনোই ঘটতে পারতো না',
          'কারণ বিজ্ঞান প্ল্যাঙ্ক দৈর্ঘ্যের বাইরে পরিমাপ করতে অক্ষম',
          'কারণ সময়ের সাথে বস্তুকণা বৃদ্ধি পায়',
          'কারণ এটি কেবল প্রাচীন গ্রিকদের মতবাদ ছিল',
        ],
        correctOptionIndex: 0,
        explanation: 'An infinite regress of dependent causes is rationally impossible because if every event requires a prior event to trigger it without a primal initiator, no event can ever occur.',
        explanationBn: 'যদি একজন সৈনিক গুলি করার জন্য তার ঊর্ধ্বতন কর্মকর্তার অনুমতির অপেক্ষা করে এবং সেই কর্মকর্তা আরেকজনের জন্য অনন্তকাল অপেক্ষা করে, তবে গুলি কখনোই ফুটবে না। তেমনি অসীম কারণের শৃঙ্খলা থাকলে বর্তমান মহাবিশ্ব আসতেই পারতো না।',
        dalilRef: 'Surah At-Tur 52:35, Sharh al-Aqaid an-Nasafiyyah',
        faculty: 'aqeedah',
        type: 'multiple_choice',
      },
      {
        id: 'q1-2',
        question: 'What is the classical theological term for an entity that requires an external cause to bring it into existence?',
        questionBn: 'যেকোনো সত্তা বা বস্তু যার অস্তিত্বশীল হওয়ার জন্য অন্য কারো মুখাপেক্ষী হতে হয়—ইসলামি পরিভাষায় তাকে কী বলা হয়?',
        options: [
          'Mumkin al-Wujud (Contingent Being)',
          'Wajib al-Wujud (Necessary Being)',
          'Mustahil al-Wujud (Impossible Entity)',
          'Azali (Eternal without beginning)',
        ],
        optionsBn: [
          'মুমকিনুল উজূদ (সম্ভাব্য বা নির্ভরশীল সত্তা)',
          'ওয়াজিবুল উজূদ (অনিবার্য স্বয়ম্ভু সত্তা)',
          'মুস্তাহিলুল উজূদ (অসম্ভব সত্তা)',
          'আজালী (অনাদি অবিনশ্বর)',
        ],
        correctOptionIndex: 0,
        explanation: 'Everything in the cosmos is Mumkin al-Wujud (contingent), meaning its existence is dependent upon Wajib al-Wujud (Allah).',
        explanationBn: 'মহাবিশ্বের গ্রহ, তারা ও মানুষ সবই মুমকিনুল উজূদ—এদের থাকা বা না থাকা দুটোই সম্ভব। কেবল আল্লাহই হলেন ওয়াজিবুল উজূদ।',
        dalilRef: 'Al-Iqtisad fi al-I’tiqad by Imam al-Ghazali',
        faculty: 'aqeedah',
        type: 'multiple_choice',
      },
      {
        id: 'q1-3',
        question: 'When answering an agnostic who says "Who created God?", what is the most epistemologically rigorous response?',
        questionBn: 'একজন অজ্ঞেয়বাদী যখন প্রশ্ন করেন "স্রষ্টাকে কে সৃষ্টি করেছে?", এর সবচেয়ে যৌক্তিক ও দার্শনিক উত্তর কোনটি?',
        options: [
          'By definition, an Uncaused First Cause cannot have a creator, otherwise He would be a created contingent being, causing infinite regress',
          'Tell them it is completely forbidden to ask questions in Islam',
          'Claim that the universe itself is God',
          'Say that science will find God’s creator in the future',
        ],
        optionsBn: [
          'সংজ্ঞা অনুযায়ী যিনি অনাদি সৃষ্টিকর্তা (Uncaused First Cause), তাঁর কোনো স্রষ্টা থাকতে পারে না; থাকলে তিনিও সৃষ্ট বস্তু হয়ে যেতেন এবং অনন্ত চক্র তৈরি হতো',
          'বলা যে ইসলামে কোনো প্রশ্ন করাই সম্পূর্ণ নিষিদ্ধ',
          'দাবি করা যে মহাবিশ্ব নিজেই ঈশ্বর',
          'বলা যে ভবিষ্যতে বিজ্ঞান তা আবিষ্কার করবে',
        ],
        correctOptionIndex: 0,
        explanation: 'The question "Who created the Uncaused Creator?" is a category error, like asking "What is the smell of the color blue?" An eternal creator by definition has no beginning.',
        explanationBn: '"অসৃষ্ট স্রষ্টাকে কে সৃষ্টি করেছে?" প্রশ্নটি একটি ক্যাটাগরি ফ্যালাসি। যিনি সবার স্রষ্টা, তিনি যদি নিজেই সৃষ্ট হন তবে তিনি আর ঈশ্বর থাকেন না।',
        dalilRef: 'Tahafut al-Falasifah, Sahih Muslim 134',
        faculty: 'aqeedah',
        type: 'scenario_dawah',
      },
      {
        id: 'q1-4',
        question: 'Which Quranic verse explicitly presents the fourfold logical disjunction regarding creation?',
        questionBn: 'পবিত্র কুরআনের কোন আয়াতে মহাবিশ্ব সৃষ্টি সম্পর্কে মানুষের জন্য অকাট্য যৌক্তিক বিকল্পসমূহ পেশ করা হয়েছে?',
        options: [
          'Surah At-Tur (52:35-36)',
          'Surah Al-Baqarah (2:255)',
          'Surah Al-Ikhlas (112:1-4)',
          'Surah Al-Mulk (67:1-2)',
        ],
        optionsBn: [
          'সূরা আত-তূর (৫২:৩৫-৩৬)',
          'সূরা আল-বাক্বারাহ (২:২৫৫)',
          'সূরা আল-ইখলাস (১১২:১-৪)',
          'সূরা আল-মুলক (৬৭:১-২)',
        ],
        correctOptionIndex: 0,
        explanation: '"Or were they created by nothing, or were they the creators of themselves? Or did they create the heavens and the earth? Nay, they have no firm belief." (At-Tur 52:35-36)',
        explanationBn: '"তারা কি কোনো কিছু ছাড়াই সৃষ্টি হয়েছে, নাকি তারা নিজেরাই নিজেদের স্রষ্টা? নাকি তারা আসমান ও যমীন সৃষ্টি করেছে? বরং তাদের কোনো দৃঢ় বিশ্বাস নেই।" (আত-তূর ৫২:৩৫-৩৬)',
        dalilRef: 'Surah At-Tur 52:35-36',
        faculty: 'aqeedah',
        type: 'textual_criticism',
      },
      {
        id: 'q1-5',
        question: 'Why cannot Lawrence Krauss’s concept of "A Universe from Nothing" satisfy the philosophical definition of true nothingness?',
        questionBn: 'লরেন্স ক্রাউসের "আ ইউনিভার্স ফ্রম নাথিং"-এর ধারণা কেন দর্শনের প্রকৃত "শূন্যতা" (Nothingness)-কে বোঝাতে পারে না?',
        options: [
          'Because his "nothing" actually consists of relativistic quantum fields governed by mathematical physical laws',
          'Because Krauss is an astronomer rather than a theologian',
          'Because particles cannot be measured in a lab',
          'Because vacuum energy has zero density',
        ],
        optionsBn: [
          'কারণ তাঁর তথাকথিত "শূন্য" আসলে কোয়ান্টাম ক্ষেত্র (Quantum Fields) এবং সুনির্দিষ্ট প্রাকৃতিক নিয়মে পূর্ণ একটি ভৌত ব্যবস্থা',
          'কারণ তিনি একজন জ্যোতির্বিজ্ঞানী',
          'কারণ কণিকাসমূহ পরিমাপ করা যায় না',
          'কারণ ভ্যাকুয়ামের শক্তি শূন্য',
        ],
        correctOptionIndex: 0,
        explanation: 'Philosophical nothingness is the absolute absence of anything—no space, no time, no quantum laws, no fields. Quantum fields are something physical that themselves require an explanation.',
        explanationBn: 'প্রকৃত শূন্যতা মানে কোনো স্থান, কাল, ভৌত নিয়ম বা ক্ষেত্র না থাকা। কোয়ান্টাম ভ্যাকুয়াম শূন্য নয়, বরং একটি নিয়মচালিত ভৌত বাস্তবতা যার জন্য স্রষ্টার প্রয়োজন।',
        dalilRef: 'The Divine Reality by Hamza Andreas Tzortzis',
        faculty: 'aqeedah',
        type: 'scenario_dawah',
      },
    ],
  },
  2: {
    dayNumber: 2,
    year: 1,
    semester: 1,
    quarter: 1,
    courseCode: 'AQD-102',
    facultyId: 'aqeedah',
    title: 'The Divine Attributes (Asma wa Sifat) & Epistemic Boundaries',
    titleBn: 'দিনের পাঠ ২: আল্লাহর নাম ও সিফাত — তাশবীহ ও তা’তীল মুক্ত বিশুদ্ধ পথ',
    arabicTitle: 'الدرس الثاني: توحيد الأسماء والصفات بين الإثبات والتنزيه',
    learningObjective: 'Understand how Ahl al-Sunnah affirms Allah’s Divine Attributes without anthropomorphism (Tashbih) and without negation (Ta’til).',
    learningObjectiveBn: 'আল্লাহ তায়ালার নাম ও গুণাবলীকে মানুষের সাদৃশ্য দেওয়া ব্যতিরেকে এবং গুণাবলিকে অস্বীকার না করে কীভাবে বিশুদ্ধভাবে অনুধাবন করতে হয় তা শিক্ষা করা।',
    coreAyah: 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ',
    ayahRef: 'সূরা আশ-শূরা (Surah Ash-Shura 42:11)',
    coreHadith: 'إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ',
    hadithRef: 'সহীহ মুসলিম: ৯১ (Sahih Muslim)',
    tuitionLecture: `1. The Golden Rule of Asma wa Sifat:
Imam Nu’aym ibn Hammad (teacher of Bukhari) said: "Whoever likens Allah to His creation has committed disbelief, and whoever denies what Allah has attributed to Himself has committed disbelief. There is no likeness in what Allah or His Messenger described."

2. The Four Pitfalls to Avoid:
- Tashbih (تشبيه): Anthropomorphism (saying Allah's hand is like a human hand).
- Tamthil (تمثيل): Drawing an exact likeness.
- Ta'til (تعطيل): Total nullification/denial of divine attributes.
- Tahrif / Ta'wil Ba'id (تحريف / تأويل بعيد): Distortion of clear textual meanings without linguistic justification.

3. The Response to Skeptics:
When critics claim attributing Knowledge or Will to God makes Him human-like, we explain that shared terminology does not imply shared modality. Both God and humans have "existence", but God’s existence is self-sustaining and eternal, while human existence is contingent and created.`,
    tuitionLectureBn: `১. আসমা ওয়াস-সিফাতের মূল মূলনীতি:
ইমাম নুআইম ইবনে হাম্মাদ (ইমাম বুখারীর উস্তাদ) বলেন: "যে ব্যক্তি আল্লাহকে তাঁর সৃষ্টির সাথে তুলনা করল সে কুফরী করল, আর যে ব্যক্তি আল্লাহ তাঁর নিজের জন্য যে গুণাবলী সাব্যস্ত করেছেন তা অস্বীকার করল সেও কুফরী করল।"

২. ৪টি মারাত্মক ভুল থেকে বেঁচে থাকা:
- তাশবীহ (تشبيه): আল্লাহকে সৃষ্টির সদৃশ মনে করা।
- তামসীল (تمثيل): হুবহু নমুনা বা আকৃতি কল্পনা করা।
- তা’তীল (تعطيل): আল্লাহর গুণাবলীকে অর্থহীন বা অস্বীকার করা।
- তাহরীফ (تحريف): মনগড়া ব্যাখ্যা দিয়ে প্রকৃত অর্থ বিকৃত করা।

৩. সংশয়বাদীদের উত্তর:
যখন কেউ বলে "স্রষ্টার যদি ইচ্ছা বা শ্রবণশক্তি থাকে তবে তিনি মানুষের মতো হয়ে যান"—আমরা বলি: নাম এক হলেও স্বরূপ এক নয়। মানুষের জীবন ক্ষণস্থায়ী ও সীমাবদ্ধ, কিন্তু আল্লাহর জীবন অনাদি ও অনন্ত।`,
    practicalExercise: 'Dialogue training: Respond to a secular philosopher who claims that having attributes like Love or Anger makes God limited or emotional like mortals.',
    practicalExerciseBn: 'দার্শনিক বিতর্ক: একজন ধর্মনিরপেক্ষ চিন্তাবিদ যিনি বলেন ঈশ্বরের গুণ থাকা মানেই তাকে মানুষের আবেগ দেওয়া—তাকে তানযীহ ও সিফাতের পার্থক্য দিয়ে বুঝিয়ে বলুন।',
    suggestedQueryForAI: 'আল্লাহর সিফাত নিয়ে তাশবীহ ও তা’তীলের পার্থক্য এবং ধর্মনিরপেক্ষ সংশয়বাদীদের জবাবে আলেমদের পদ্ধতি কী?',
    examQuestions: [
      {
        id: 'q2-1',
        question: 'Which verse balances absolute transcendence (Tanzih) with divine affirmation (Ithbat)?',
        questionBn: 'কোন আয়াতটিতে আল্লাহর পরিপূর্ণ পবিত্রতা (তানযীহ) এবং গুণের স্বীকৃতি (ইসবাৎ) নিখুঁতভাবে সন্নিবেশিত?',
        options: [
          'Surah Ash-Shura (42:11) - "There is nothing like unto Him, and He is the Hearing, the Seeing"',
          'Surah Al-Falaq (113:1)',
          'Surah Al-Kafirun (109:1)',
          'Surah Al-Masad (111:1)',
        ],
        optionsBn: [
          'সূরা আশ-শূরা (৪২:১১) — "কোনো কিছুই তাঁর সদৃশ নয়, আর তিনি সর্বশ্রোতা ও সর্বদ্রষ্টা"',
          'সূরা আল-ফালাক্ব (১১৩:১)',
          'সূরা আল-কাফিরুন (১০৯:১)',
          'সূরা আল-লাহাব (১১১:১)',
        ],
        correctOptionIndex: 0,
        explanation: 'Surah Ash-Shura 42:11 establishes negation of similarity ("There is nothing like unto Him") followed immediately by affirmation ("He is the Hearing, the Seeing").',
        explanationBn: 'এই আয়াতে প্রথমে "লাইসা কামিসলিহী শাইউন" বলে সব তুলনাকে বাতিল করা হয়েছে এবং পরেই "ওয়া হুয়াস সামীউল বাসীর" বলে গুণাবলি সাব্যস্ত করা হয়েছে।',
        dalilRef: 'Surah Ash-Shura 42:11, Al-Aqidah al-Wasitiyyah',
        faculty: 'aqeedah',
        type: 'multiple_choice',
      },
      {
        id: 'q2-2',
        question: 'What is "Ta’til" in Islamic theology?',
        questionBn: 'ইসলামি আকিদার পরিভাষায় "তা’তীল" (تعطيل) বলতে কী বোঝায়?',
        options: [
          'Denying or divesting Allah of His authentic Divine Attributes',
          'Comparing Allah to human form',
          'Translating Arabic words into English',
          'Fasting on certain days',
        ],
        optionsBn: [
          'আল্লাহর প্রকৃত গুণাবলীকে সম্পূর্ণ অস্বীকার বা নিষ্ক্রিয় ঘোষণা করা',
          'আল্লাহকে মানুষের সাথে তুলনা করা',
          'আরবি শব্দ অনুবাদ করা',
          'নফল রোজা রাখা',
        ],
        correctOptionIndex: 0,
        explanation: 'Ta’til is the extreme of stripping Allah of His attributes, as committed by the Jahmiyyah sect.',
        explanationBn: 'জাহমিয়্যাহরা আল্লাহর সব সিফাত অস্বীকার করে তা’তীলে লিপ্ত হয়েছিল, যা আহলুস সুন্নাহর কাছে বাতিল।',
        dalilRef: 'Al-Aqidah at-Tahawiyyah',
        faculty: 'aqeedah',
        type: 'multiple_choice',
      },
      {
        id: 'q2-3',
        question: 'When a skeptic says: "If Allah has a Hand, He must have bones and skin!", what is the Ahl al-Sunnah response?',
        questionBn: 'একজন সংশয়বাদী যখন বলে: "আল্লাহর যদি হাত থাকে তবে তাতে মাংস ও হাড় থাকতে হবে!"—এর বিশুদ্ধ উত্তর কী?',
        options: [
          'Attributes of Allah suit His Majestic transcendence without modality (Bila Kayf); human limitations do not apply to the Creator',
          'Agree with the skeptic and convert to another faith',
          'Say that words have no real meaning at all',
          'Ignore the question and stay silent',
        ],
        optionsBn: [
          'আল্লাহর গুণাবলী তাঁর মর্যাদার সাথে মানানসই ও রূপহীন (বিলা কাইফ); সৃষ্টির সীমাবদ্ধতা বা অঙ্গপ্রত্যঙ্গ কোনোভাবেই স্রষ্টার ক্ষেত্রে প্রযোজ্য নয়',
          'সংশয়বাদীর সাথে একমত হওয়া',
          'বলা যে শব্দের কোনো অর্থই নেই',
          'প্রশ্ন এড়িয়ে যাওয়া',
        ],
        correctOptionIndex: 0,
        explanation: 'Imam Malik famously said: "The Istiwa is known, the modality (Kayf) is incomprehensible, believing in it is obligatory, and asking about its modality is an innovation."',
        explanationBn: 'ইমাম মালিকের বিখ্যাত উক্তি: অর্থ জানা, কিন্তু এর স্বরূপ (কাইফিয়াত) মানুষের বুদ্ধির অতীত, এর ওপর ঈমান রাখা ফরজ।',
        dalilRef: 'Imam Malik in Hilyat al-Awliya',
        faculty: 'aqeedah',
        type: 'scenario_dawah',
      },
      {
        id: 'q2-4',
        question: 'What distinction did classical scholars make between "Ism" (Name) and "Sifah" (Attribute)?',
        questionBn: 'আলেমগণ আল্লাহর "ইসম" (নাম) এবং "সিফাত" (গুণ)-এর মাঝে কী পার্থক্য নির্দেশ করেছেন?',
        options: [
          'Every Divine Name implies an Attribute of perfection, whereas not every Attribute forms a distinct proper Name',
          'There is no difference whatsoever',
          'Names are only used in prayer, while Attributes are only for books',
          'Names are temporary, but Attributes are permanent',
        ],
        optionsBn: [
          'আল্লাহর প্রতিটি আসমায়ে হুসনা (নাম) তাঁর পরিপূর্ণ গুণের পরিচয় দেয়, কিন্তু প্রতিটি গুণ থেকে আলাদা নাম তৈরি করা যায় না',
          'দুটোর মধ্যে কোনোই পার্থক্য নেই',
          'নাম কেবল দোয়ায় ব্যবহৃত হয়, সিফাত হয় না',
          'নাম অস্থায়ী কিন্তু সিফাত স্থায়ী',
        ],
        correctOptionIndex: 0,
        explanation: 'Every Name of Allah (like Ar-Rahman) contains an attribute (Rahmah), but we do not invent names from descriptions unless textually revealed.',
        explanationBn: 'আল্লাহর প্রতিটি পবিত্র নাম যেমন আল-আলীম (সর্বজ্ঞ) ইলম বা জ্ঞানের সিফাত বহন করে। এটি তাওকীফী (দলিলভিত্তিক)।',
        dalilRef: 'Al-Qawa’id al-Muthla by Ibn Uthaymeen',
        faculty: 'aqeedah',
        type: 'multiple_choice',
      },
      {
        id: 'q2-5',
        question: 'Which famous statement regarding the Attributes is attributed to Imam Ahmad ibn Hanbal and Sufyan ath-Thawri?',
        questionBn: 'সিফাত সংক্রান্ত বিষয়ে ইমাম আহমাদ ইবনে হাম্বল ও সুফিয়ান আস-সাওরী থেকে কোন মূলনীতিটি বর্ণিত হয়েছে?',
        options: [
          'Amirruha kama ja’at bila kayf (Pass them as they have come without asking how)',
          'Change their meaning to philosophical metaphors',
          'Deny their reality entirely',
          'Draw pictures to explain them',
        ],
        optionsBn: [
          'আমিররুহা কামা জাআত বিলা কাইফ (যেভাবে বর্ণিত হয়েছে সেভাবেই কোনো রূপকল্পনা ছাড়া বিশ্বাস করো)',
          'তাদের অর্থ রূপক অর্থে বদলে দাও',
          'তাদের সত্যতা অস্বীকার করো',
          'ছবি এঁকে ব্যাখ্যা করো',
        ],
        correctOptionIndex: 0,
        explanation: 'The Salaf consensus was to accept the literal text with its noble meaning while rejecting any mental image or anthropomorphic modality.',
        explanationBn: 'সালাফদের সর্বসম্মত নীতি ছিল টেক্সটের অর্থ গ্রহণ করা কিন্তু কোনো মানুষের সাদৃশ্য বা স্বরূপ কল্পনা না করা।',
        dalilRef: 'Lumat al-I’tiqad by Ibn Qudamah',
        faculty: 'aqeedah',
        type: 'textual_criticism',
      },
    ],
  },
  91: {
    dayNumber: 91,
    year: 1,
    semester: 2,
    quarter: 3,
    courseCode: 'TAF-201',
    facultyId: 'tafsir',
    title: 'Hermeneutic Foundations: Tafsir bil-Ma’thur vs. Tafsir bir-Ra’y',
    titleBn: 'দিনের পাঠ ৯১: তাফসীর শাস্ত্রের ভিত্তি — তাফসীর বিল-মা’ছুর বনাম তাফসীর বির-রায়',
    arabicTitle: 'الدرس 91: أصول التفسير بين الرواية المأثورة والدراية بالرأي المحمود',
    learningObjective: 'Master the hierarchy of Quranic exegesis: Quran by Quran, Quran by Sunnah, by Sahaba, by classical Arabic semantics, and how to detect deviant subjective interpretations.',
    learningObjectiveBn: 'কুরআনের তাফসীরের নির্ভরযোগ্য ক্রমপরম্পরা এবং মনগড়া তাফসীরের বিভ্রান্তি চিহ্নিত করার দক্ষতা অর্জন।',
    coreAyah: 'وَأَنزَلْنَا إِلَيْكَ الذِّكْرَ لِتُبَيِّنَ لِلنَّاسِ مَا نُزِّلَ إِلَيْهِمْ وَلَعَلَّهُمْ يَتَفَكَّرُونَ',
    ayahRef: 'সূরা আন-নাহল (Surah An-Nahl 16:44)',
    coreHadith: 'مَنْ قَالَ فِي الْقُرْآنِ بِرَأْيِهِ فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ',
    hadithRef: 'জামে তিরমিযী: ২৯৫০ (Jami at-Tirmidhi - Hasan)',
    tuitionLecture: `1. The Fourfold Hierarchy of Exegesis:
1) Tafsir of Quran by the Quran (highest authority).
2) Tafsir of Quran by the Authentic Sunnah.
3) Tafsir by the Statements of the Sahaba (who witnessed the context of revelation).
4) Classical Arabic lexicography and linguistic grammar.

2. The Danger of Tafsir bir-Ra'y al-Madhmum:
Subjective exegesis occurs when modern readers approach the Quran with a pre-existing ideological bias (e.g. Marxism, extreme liberalism, secular feminism) and twist words to fit their agenda.`,
    tuitionLectureBn: `১. তাফসীরের বিশুদ্ধ ক্রমপরম্পরা:
ক) কুরআনের তাফসীর কুরআন দ্বারা (সর্বোচ্চ প্রামাণিক)।
খ) কুরআনের তাফসীর সহীহ সুন্নাহ ও হাদিস দ্বারা।
গ) সাহাবায়ে কেরামের মতামত দ্বারা (যাঁরা ওহী নাযিলের প্রেক্ষাপট প্রত্যক্ষ করেছিলেন)।
ঘ) আরবি ভাষার বিশুদ্ধ ব্যাকরণ ও আরব্য সাহিত্যের প্রয়োগ।

২. মনগড়া তাফসীরের বিপদ:
যখন কোনো ব্যক্তি নিজের পূর্বনির্ধারিত মতবাদ বা আধুনিক দর্শনকে প্রমাণ করতে গিয়ে কুরআনের শব্দের মনগড়া অপব্যাখ্যা দেয়, তা সম্পূর্ণ হারাম।`,
    practicalExercise: 'Analyze a modern orientalist claim that Surah Al-Baqarah has no structural unity. Demonstrate the concept of Nazm and thematic coherence.',
    practicalExerciseBn: 'প্রাচ্যবিদদের এই দাবি খণ্ডন করুন যে কুরআনে কোনো ধারাবাহিকতা নেই—সূরা আল-বাকারার গভীর আন্তঃযোগাযোগ ও নাযম তুলে ধরুন।',
    suggestedQueryForAI: 'উসূলে তাফসীরের মূলনীতি অনুযায়ী আধুনিক ভ্রান্ত ব্যাখ্যা খণ্ডন করার একাডেমিক নিয়ম কী?',
    examQuestions: [
      {
        id: 'q91-1',
        question: 'What is the highest and most authoritative category of Quranic Tafsir?',
        questionBn: 'কুরআনুল কারীমের তাফসীরের ক্ষেত্রে সবচেয়ে প্রথম ও সর্বোচ্চ প্রামাণিক উৎস কোনটি?',
        options: [
          'Tafsir of Quran by the Quran itself (Tafsir al-Quran bil-Quran)',
          'Modern newspaper articles',
          'Philosophical speculations of Aristotle',
          'Medieval dream interpretations',
        ],
        optionsBn: [
          'কুরআনের তাফসীর কুরআন দ্বারা (কুরআনের এক আয়াতের ব্যাখ্যা অন্য আয়াত দ্বারা)',
          'আধুনিক পত্রিকার কলাম',
          'অ্যারিস্টটলের দর্শন',
          'মধ্যযুগীয় স্বপ্নের ব্যাখ্যা',
        ],
        correctOptionIndex: 0,
        explanation: 'An ambiguous phrase in one surah is frequently clarified in explicit detail in another surah (e.g. Surah Al-Fatihah’s "those You have favored" explained in Surah An-Nisa 4:69).',
        explanationBn: 'কুরআনের কোনো সংক্ষিপ্ত বিষয় অন্য সূরায় বিস্তারিত এসেছে, যেমন সূরা ফাতিহার "যাঁদের উপর আপনি অনুগ্রহ করেছেন"-এর ব্যাখ্যা এসেছে সূরা নিসার ৬৯ নম্বর আয়াতে।',
        dalilRef: 'Muqaddimah fi Usul al-Tafsir by Ibn Taymiyyah',
        faculty: 'tafsir',
        type: 'multiple_choice',
      },
      {
        id: 'q91-2',
        question: 'Why did the Prophet ﷺ strictly warn against "Tafsir bir-Ra’y" (Opinion-based interpretation)?',
        questionBn: 'রাসূলুল্লাহ ﷺ কেন মনগড়া তাফসীর (তাফসীর বির-রায়)-এর ব্যাপারে কঠোর সতর্কবাণী উচ্চারণ করেছেন?',
        options: [
          'Because it subordinates divine revelation to whimsical human bias without scholarly criteria',
          'Because he wanted to discourage deep thinking',
          'Because Arabic grammar was not yet invented',
          'Because the Quran is only meant for poets',
        ],
        optionsBn: [
          'কারণ এটি প্রয়োজনীয় ইলম ও উসূল ছাড়া ঐশী বাণীকে মানুষের ব্যক্তিগত খামখেয়ালি ও মতবাদের অধীন করে দেয়',
          'কারণ তিনি গভীর চিন্তাকে নিরুৎসাহিত করতে চেয়েছিলেন',
          'কারণ তখন আরবি ব্যাকরণ ছিল না',
          'কারণ কুরআন কেবল কবিদের জন্য',
        ],
        correctOptionIndex: 0,
        explanation: 'Subjective Tafsir distorts divine intent and leads people to justify their own desires under the guise of scripture.',
        explanationBn: 'দলিল ছাড়া মনগড়া তাফসীর মানুষের আত্মপ্রবঞ্চনা ঘটায় এবং সত্যকে বিকৃত করে।',
        dalilRef: 'Jami at-Tirmidhi 2950',
        faculty: 'tafsir',
        type: 'multiple_choice',
      },
      {
        id: 'q91-3',
        question: 'Which of the following Sahaba was bestowed with the supplication: "O Allah, teach him the Book and give him deep understanding of the Religion"?',
        questionBn: 'কোন সাহাবীর জন্য আল্লাহর রাসূল ﷺ দোয়া করেছিলেন: "হে আল্লাহ! তাকে দ্বীনের গভীর প্রজ্ঞা এবং কিতাবের তাফসীর শিখিয়ে দিন"?',
        options: [
          'Abdullah ibn Abbas (Radiyallahu Anhum)',
          'Abu Hurairah (Radiyallahu Anhu)',
          'Khalid ibn al-Walid (Radiyallahu Anhu)',
          'Bilal ibn Rabah (Radiyallahu Anhu)',
        ],
        optionsBn: [
          'আব্দুল্লাহ ইবনে আব্বাস (রাদ্বিয়াল্লাহু আনহুমা)',
          'আবু হুরায়রা (রাদ্বিয়াল্লাহু আনহু)',
          'খালিদ ইবনে ওয়ালিদ (রাদ্বিয়াল্লাহু আনহু)',
          'বিলাল ইবনে রাবাহ (রাদ্বিয়াল্লাহু আনহু)',
        ],
        correctOptionIndex: 0,
        explanation: 'Ibn Abbas was known as "Tarjuman al-Quran" (The Interpreter of the Quran) due to this blessed Prophetic prayer.',
        explanationBn: 'ইবনে আব্বাস (রা.)-কে তাঁর গভীর জ্ঞানের জন্য "তুর্জুমানুল কুরআন" (কুরআনের ভাষ্যকার) এবং "আল-বাহর" (জ্ঞানের মহাসমুদ্র) বলা হতো।',
        dalilRef: 'Sahih al-Bukhari 75, 143',
        faculty: 'tafsir',
        type: 'multiple_choice',
      },
      {
        id: 'q91-4',
        question: 'What is the classical condition for utilizing Arabic poetry in Quranic lexicographical Tafsir?',
        questionBn: 'কুরআনের শব্দের ভাষাতাত্ত্বিক অর্থ নির্ধারণে প্রাক-ইসলামি জাহেলী কবিতা উদ্ধৃত করার বিশুদ্ধ শর্ত কী?',
        options: [
          'It must be from the authentic linguistic era (before language corruption) and must not contradict a known theological consensus',
          'It can be any modern pop song',
          'Poetry is strictly forbidden in Tafsir books',
          'Only poems written by French orientalists are accepted',
        ],
        optionsBn: [
          'কবিতাটি অবশ্যই বিশুদ্ধ যুগের (আসরুল ইহতিজাজ) হতে হবে এবং প্রতিষ্ঠিত শরীয়তের নীতিমালার বিরোধী হতে পারবে না',
          'যেকোনো আধুনিক গান ব্যবহার করা যায়',
          'কবিতা তাফসীরে আনা সম্পূর্ণ হারাম',
          'কেবল প্রাচ্যবিদদের কবিতা গ্রহণযোগ্য',
        ],
        correctOptionIndex: 0,
        explanation: 'Ibn Abbas and classical scholars verified rare Quranic vocabulary using the authentic pristine Arabic idioms of the desert Bedouins.',
        explanationBn: 'ইবনে আব্বাস (রা.) কুরআনের অপরিচিত শব্দ এলে আরব্য সাহিত্যের বিশুদ্ধ কবিতা দিয়ে প্রমাণ পেশ করতেন।',
        dalilRef: 'Al-Itqan fi Ulum al-Quran by Imam as-Suyuti',
        faculty: 'tafsir',
        type: 'textual_criticism',
      },
      {
        id: 'q91-5',
        question: 'In the field of Tafsir, what is an "Isra’iliyyat" narrative and what is the ruling on relying upon it for legal rulings?',
        questionBn: 'তাফসীর শাস্ত্রে "ইসরাঈলিয়্যাত" (الإسرائيليات) বলতে কী বোঝায় এবং এর ওপর শরয়ী বিধান নির্ধারণের হুকুম কী?',
        options: [
          'Historical anecdotes transmitted from Judeo-Christian lore; it is impermissible to derive legal Ahkam or tenets of Aqeedah from them',
          'Authentic Hadiths recorded by Imam Bukhari',
          'Verses that were revealed exclusively in Madinah',
          'Direct commands regarding the daily prayers',
        ],
        optionsBn: [
          'পূর্ববর্তী আহলে কিতাবদের থেকে আগত উপাখ্যান; এগুলোর ওপর নির্ভর করে কোনো আক্বীদা বা হালাল-হারামের বিধান নির্ধারণ করা সম্পূর্ণ অবৈধ',
          'বুখারী শরীফের সহীহ হাদিস',
          'কেবল মদিনায় অবতীর্ণ আয়াত',
          'নামাজের সরাসরি হুকুম',
        ],
        correctOptionIndex: 0,
        explanation: 'Prophet Muhammad ﷺ permitted listening to stories of Bani Isra’il for historical curiosity without affirming or denying them, but forbidden for Islamic jurisprudence.',
        explanationBn: 'রাসূল ﷺ বলেছেন: আহলে কিতাবদের কথা সত্যও বলবে না, মিথ্যাও বলবে না। এগুলো দিয়ে ইসলামি শরীয়তের কোনো বিধান সাব্যস্ত করা যাবে না।',
        dalilRef: 'Sahih al-Bukhari 4485, Muqaddimah Ibn Taymiyyah',
        faculty: 'tafsir',
        type: 'scenario_dawah',
      },
    ],
  },
  181: {
    dayNumber: 181,
    year: 2,
    semester: 3,
    quarter: 5,
    courseCode: 'REL-301',
    facultyId: 'comparative_religion',
    title: 'Textual Criticism: The Transmission History of the New Testament',
    titleBn: 'দিনের পাঠ ১৮১: তুলনামূলক ধর্মতত্ত্ব — নতুন নিয়মের (New Testament) পাণ্ডুলিপি পর্যালোচনা ও ইতিহাস',
    arabicTitle: 'الدرس 181: النقد النصي لمخطوطات العهد الجديد وتاريخ التدوين',
    learningObjective: 'Analyze the textual history of the Gospels, scribal corruptions (variants), the Johannine Comma, and how to discuss the true prophetic dignity of Prophet Isa (Jesus) without animosity.',
    learningObjectiveBn: 'বাইবেলের মূল গ্রিক পাণ্ডুলিপিসমূহের বৈচিত্র্য, লিপিকরদের সংযোজন-বিয়োজন এবং নবী ঈসা (আ.)-এর প্রকৃত তাওহীদী মিশন সম্মানের সাথে তুলে ধরার কৌশল।',
    coreAyah: 'فَوَيْلٌ لِّلَّذِينَ يَكْتُبُونَ الْكِتَابَ بِأَيْدِيهِمْ ثُمَّ يَقُولُونَ هَٰذَا مِنْ عِندِ اللَّهِ لِيَشْتَرُوا بِهِ ثَمَنًا قَلِيلًا',
    ayahRef: 'সূরা আল-বাক্বারাহ (Surah Al-Baqarah 2:79)',
    coreHadith: 'أَنَا أَوْلَى النَّاسِ بِعِيسَى ابْنِ مَرْيَمَ فِي الدُّنْيَا وَالْآخِرَةِ، وَالْأَنْبِيَاءُ إِخْوَةٌ لِعَلَّاتٍ',
    hadithRef: 'সহীহ বুখারী: ৩৪৪৩ (Sahih al-Bukhari)',
    tuitionLecture: `1. The Academic Facts of the New Testament:
- None of the 4 Gospels were written by Jesus himself, nor does any original autograph exist.
- Earliest complete codices (Codex Sinaiticus and Codex Vaticanus) date from the 4th century CE (over 300 years after Jesus).
- There are an estimated 400,000+ textual variants across surviving Greek manuscripts (more variants than words in the New Testament).

2. Famous Interpolations Acknowledged by Modern Biblical Scholars:
- The Johannine Comma (1 John 5:7-8): The only clear Trinity formula, now admitted by all modern critical Bible editions to be a 4th-century Latin gloss inserted into later Greek manuscripts.
- The Long Ending of Mark (Mark 16:9-20): Not found in the earliest manuscripts.
- The Pericope Adulterae (John 7:53-8:11): Story of the woman taken in adultery absent from the earliest papyri (P66, P75).

3. The Compassionate Islamic Perspective:
Muslims do not attack Jesus (peace be upon him); we love and venerate him as a mighty Messenger of Allah born of the Virgin Mary, performing miracles by Allah’s leave, and teaching the pure Shema: "The Lord our God, the Lord is One" (Mark 12:29).`,
    tuitionLectureBn: `১. নতুন নিয়মের ঐতিহাসিক সত্য:
- চার ইঞ্জিলের কোনোটিই ঈসা (আ.) নিজে লেখেননি এবং মূল কোনো পাণ্ডুলিপি পৃথিবীতে অবশিষ্ট নেই।
- সবচেয়ে প্রাচীন পূর্ণাঙ্গ পাণ্ডুলিপি (কোডেক্স সিনাইটিকাস ও ভ্যাটিকানাস) খ্রিস্টীয় চতুর্থ শতকের (ঈসা আ.-এর ৩০০ বছর পরের)।
- বিভিন্ন গ্রিক পাণ্ডুলিপির মধ্যে ৪ লাখের বেশি পাঠভেদ (Textual Variants) বিদ্যমান।

২. আধুনিক বাইবেল গবেষকদের স্বীকৃত সংযোজন:
- জোহানাইন কমা (১ যোহন ৫:৭-৮): ত্রিত্ববাদের একমাত্র প্রকাশ্য বাক্য, যা আধুনিক সব স্কলার স্বীকৃত পরবর্তী কালের সংযোজন।
- মার্কের শেষাংশ (মার্ক ১৬:৯-২০): প্রাচীনতম পাণ্ডুলিপিতে অনুপস্থিত।
- ব্যভিচারিণী নারীর ঘটনা (যোহন ৭:৫৩-৮:১১): প্রাচীনতম প্যাপিরাসে নেই।

৩. ইসলামের ভালোবাসাপূর্ণ অবস্থান:
আমরা ঈসা (আ.)-কে গভীরভাবে ভালোবাসি। তিনি আল্লাহর একত্ববাদের দাওয়াত নিয়ে এসেছিলেন এবং তিনি কোনোদিন নিজেকে উপাস্য বা স্রষ্টা দাবি করেননি।`,
    practicalExercise: 'Hold a mock dialogue with a Christian student: When they cite John 10:30 ("I and the Father are one"), show them context from John 17:21 where disciples are also asked to be "one" with God, denoting unity of purpose, not physical substance.',
    practicalExerciseBn: 'খ্রিস্টান বন্ধুর সাথে সংলাপ: যখন তিনি বলেন "আমি ও পিতা এক"—তাঁকে যোহন ১৭:২১ দেখিয়ে প্রমাণ করুন যে এখানে উদ্দেশ্যের ঐক্য বোঝানো হয়েছে, ঈশ্বরত্ব নয়।',
    suggestedQueryForAI: 'একজন খ্রিস্টান ধর্মতত্ত্ববিদকে নতুন নিয়মের টেক্সচুয়াল ক্রিটিসিজম এবং ঈসা (আ.)-এর নবুওয়াত কীভাবে প্রমাণ করব?',
    examQuestions: [
      {
        id: 'q181-1',
        question: 'What is the "Johannine Comma" (1 John 5:7-8) famous for in modern textual criticism?',
        questionBn: 'আধুনিক বাইবেলীয় টেক্সচুয়াল ক্রিটিসিজমে "জোহানাইন কমা" (১ যোহন ৫:৭-৮) কেন বহুল আলোচিত?',
        options: [
          'It is a later spurious Latin gloss promoting Trinitarian theology that was never present in the earliest Greek manuscripts',
          'It is an authentic verse written by Jesus in Hebrew',
          'It proves the Quran is identical to the Gospels',
          'It describes dietary laws regarding fish',
        ],
        optionsBn: [
          'এটি পরবর্তীকালে ল্যাটিন থেকে যুক্ত হওয়া একটি প্রক্ষিপ্ত বাক্য যা প্রাচীনতম কোনো গ্রিক পাণ্ডুলিপিতে ছিল না',
          'এটি ঈসা (আ.)-এর নিজের হাতের লেখা',
          'এটি প্রমাণ করে কুরআন ও বাইবেল হুবহু এক',
          'এটি কেবল মাছ খাওয়ার নিয়ম নিয়ে কথা বলে',
        ],
        correctOptionIndex: 0,
        explanation: 'Desiderius Erasmus originally omitted it from his Greek New Testament (1516) because it was missing in all Greek manuscripts he examined, and modern translations like the RSV, NIV, and ESV remove or footnote it.',
        explanationBn: 'আধুনিক বাইবেলের গবেষক যেমন ব্রুস মেটজার ও বার্ট এরমান নিশ্চিত করেছেন যে এটি মূল বাইবেলে ছিল না, পরবর্তীতে যুক্ত করা হয়েছিল।',
        dalilRef: 'A Textual Commentary on the Greek New Testament by Bruce Metzger',
        faculty: 'comparative_religion',
        type: 'textual_criticism',
      },
      {
        id: 'q181-2',
        question: 'When Jesus was asked in Mark 12:28-29 what the greatest commandment of all was, what did he answer?',
        questionBn: 'মার্ক ১২:২৮-২৯ অনুযায়ী ঈসা (আ.)-কে যখন জিজ্ঞেস করা হয়েছিল প্রধানতম আদেশ কোনটি, তিনি কী উত্তর দিয়েছিলেন?',
        options: [
          'Hear O Israel, the Lord our God, the Lord is One (Sh’ma Yisrael Adonai Eloheinu Adonai Echad)',
          'Believe in the Holy Trinity of three persons in one godhead',
          'Worship me as your savior and sacrifice',
          'Ignore the commandments of Moses',
        ],
        optionsBn: [
          '"শোনো হে ইসরাইল, আমাদের প্রভু ঈশ্বর এক প্রভু" (বিশুদ্ধ তাওহীদ)',
          'ত্রিত্ববাদে বিশ্বাস করো',
          'আমাকে উপাসনা করো ও ঈশ্বর ভাবো',
          'মুসার শরিয়ত ফেলে দাও',
        ],
        correctOptionIndex: 0,
        explanation: 'Jesus affirmed the classical Jewish Shema affirming absolute monotheism, aligning perfectly with Surah Al-Ikhlas.',
        explanationBn: 'ঈসা (আ.) সরাসরি তাওহীদের ঘোষণা দিয়ে বলেছিলেন স্রষ্টা এক এবং অদ্বিতীয়।',
        dalilRef: 'Gospel of Mark 12:29',
        faculty: 'comparative_religion',
        type: 'multiple_choice',
      },
      {
        id: 'q181-3',
        question: 'In the Gospel of John, what does Jesus explicitly say in John 14:28 regarding his status compared to the Father?',
        questionBn: 'যোহন ১৪:২৮ অনুযায়ী ঈসা (আ.) নিজের এবং পিতার মর্যাদার পার্থক্যে কী স্পষ্টভাবে বলেছেন?',
        options: [
          '"My Father is greater than I"',
          '"I am identical and equal in power to the Father"',
          '"There is no Father in heaven"',
          '"The Father is my creation"',
        ],
        optionsBn: [
          '"আমার পিতা আমা অপেক্ষা মহান" (My Father is greater than I)',
          '"আমি পিতার সমান সর্বশক্তিমান"',
          '"আকাশে কোনো পিতা নেই"',
          '"পিতা আমার সৃষ্টি"',
        ],
        correctOptionIndex: 0,
        explanation: 'Jesus clearly stated that God the Father is greater than him, disproving equality of status within the godhead.',
        explanationBn: 'ঈসা (আ.) পরিষ্কারভাবে নিজেকে পিতা অপেক্ষা ছোট এবং অধীন হিসেবে ঘোষণা করেছেন।',
        dalilRef: 'Gospel of John 14:28',
        faculty: 'comparative_religion',
        type: 'scenario_dawah',
      },
      {
        id: 'q181-4',
        question: 'What is the Quran’s explicit honorific given to Mary (Maryam - peace be upon her) in Surah Ali ‘Imran (3:42)?',
        questionBn: 'পবিত্র কুরআনের সূরা আলে ইমরানের ৪২ নম্বর আয়াতে মারইয়াম (আ.)-কে কী সর্বোচ্চ সম্মানে ভূষিত করা হয়েছে?',
        options: [
          'Allah has chosen her, purified her, and chosen her above the women of all the worlds',
          'She is declared a goddess to be worshipped',
          'She is called an ordinary woman with no merit',
          'Her name is never mentioned again',
        ],
        optionsBn: [
          'আল্লাহ তাঁকে মনোনীত করেছেন, পবিত্র করেছেন এবং বিশ্বের সকল নারীদের মধ্যে শ্রেষ্ঠত্ব দান করেছেন',
          'তাঁকে উপাস্য দেবী ঘোষণা করা হয়েছে',
          'সাধারণ নারী বলা হয়েছে',
          'তাঁর নাম বাদ দেওয়া হয়েছে',
        ],
        correctOptionIndex: 0,
        explanation: 'Maryam is the only woman mentioned by name in the Quran and has an entire chapter named after her.',
        explanationBn: 'কুরআনে মারইয়াম (আ.)-কে সমগ্র পৃথিবীর নারীদের মধ্যে শীর্ষ মর্যাদা দেওয়া হয়েছে এবং তাঁর নামে একটি পূর্ণাঙ্গ সূরা রয়েছে।',
        dalilRef: 'Surah Ali ‘Imran 3:42',
        faculty: 'comparative_religion',
        type: 'multiple_choice',
      },
      {
        id: 'q181-5',
        question: 'How should an Islamic Da’ee frame the conversation when discussing Prophet Jesus with Christian neighbors?',
        questionBn: 'খ্রিস্টান ভাই-বোনদের সাথে কথা বলার সময় একজন মুসলিম দাঈর আলোচনার মূল সুর কেমন হওয়া উচিত?',
        options: [
          'With profound love, respect, and mutual brotherhood for Jesus as a noble Messenger of God, inviting them to complete their faith with Muhammad ﷺ',
          'With insults, loud mocking, and derogatory slurs',
          'By agreeing that Jesus died for all sins so no good deeds are needed',
          'By avoiding any mention of religion at all',
        ],
        optionsBn: [
          'ঈসা (আ.)-এর প্রতি পরম শ্রদ্ধা ও ভালোবাসা বজায় রেখে এবং প্রমাণ করে যে ইসলামেই তাঁর প্রকৃত শিক্ষার পূর্ণতা সুরক্ষিত রয়েছে',
          'কটূক্তি ও অপমানজনক আচরণ করা',
          'তাদের সাথে একমত হয়ে যাওয়া যে কোনো আমল দরকার নেই',
          'কোনো কথা না বলে পালিয়ে যাওয়া',
        ],
        correctOptionIndex: 0,
        explanation: 'Surah Al-Ankabut 29:46 commands: "And do not argue with the People of the Scripture except in a way that is best."',
        explanationBn: 'কুরআন আমাদের উত্তম ভাষায় ও শ্রদ্ধার সাথে আহলে কিতাবদের সাথে কথা বলতে নির্দেশ দিয়েছে (সূরা আনকাবুত ২৯:৪৬)।',
        dalilRef: 'Surah Al-Ankabut 29:46, GORAP Dawah Guidelines',
        faculty: 'comparative_religion',
        type: 'scenario_dawah',
      },
    ],
  },
  271: {
    dayNumber: 271,
    year: 2,
    semester: 4,
    quarter: 7,
    courseCode: 'BIO-401',
    facultyId: 'bioethics',
    title: 'Islamic Bioethics: Determination of Brain Death & Organ Transplantation',
    titleBn: 'দিনের পাঠ ২৭১: ইসলামিক বায়োএথিক্স — ব্রেন ডেথ (Brain Death) ও অঙ্গ প্রতিস্থাপনের শরয়ী মানদণ্ড',
    arabicTitle: 'الدرس 271: الأخلاقيات الطبية المعاصرة — موت الدماغ وزراعة الأعضاء',
    learningObjective: 'Examine the resolutions of the International Islamic Fiqh Academy (IIFA) regarding brainstem death criteria, organ harvesting, voluntary donation versus commercial exploitation.',
    learningObjectiveBn: 'আন্তর্জাতিক ইসলামিক ফিক্বহ একাডেমির সিদ্ধান্ত অনুযায়ী ব্রেন ডেথের শারঈ সংজ্ঞা, অঙ্গ দান এবং বাণিজ্যিক ক্রয়-বিক্রয়ের নিষেধাজ্ঞার নীতিমালা বিশ্লেষণ।',
    coreAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
    ayahRef: 'সূরা আল-মায়িদাহ (Surah Al-Ma’idah 5:32)',
    coreHadith: 'لَا ضَرَرَ وَلَا ضِرَارَ',
    hadithRef: 'সুনান ইবনে মাজাহ: ২৩৪০ (Sunan Ibn Majah - Sahih)',
    tuitionLecture: `1. The IIFA Resolution No. 17 (1986):
A patient is considered legally and biologically dead in Islamic law when one of two definitive criteria is met:
a) Complete and irreversible cessation of cardiac and respiratory functions.
b) Irreversible cessation of all brainstem functions confirmed by a panel of specialist physicians, even if the heart is kept beating by mechanical ventilators.

2. Conditions for Permissible Organ Donation:
- Organs cannot be bought or sold; commercialization violates human dignity (Karamat al-Insan - Surah Al-Isra 17:70).
- The donation must not cause the death of a living donor (e.g. donating a single heart or vital organ while alive is haram).
- Explicit prior consent from the donor or legitimate next-of-kin.
- The benefit to the recipient must be certain or preponderant (Ghalabat az-Zann).`,
    tuitionLectureBn: `১. আন্তর্জাতিক ইসলামিক ফিক্বহ একাডেমির সিদ্ধান্ত (১৯৮৬):
শরীয়ত অনুযায়ী একজন রোগীকে মৃত ঘোষণা করার দুটি মানদণ্ড:
ক) হৃদযন্ত্র ও শ্বাসপ্রশ্বাসের সম্পূর্ণ এবং স্থায়ী অবসান।
খ) ব্রেনস্টেমের সম্পূর্ণ নিষ্ক্রিয়তা, যা অন্তত তিনজন বিশেষজ্ঞ চিকিৎসকের দ্বারা প্রমাণিত হয়েছে—যদিও কৃত্রিম ভেন্টিলেটরে রক্ত সঞ্চালন চালু থাকে।

২. অঙ্গ দানের শারঈ শর্তসমূহ:
- অঙ্গ কোনো অবস্থাতেই বেচাকেনা বা বাণিজ্যিক পণ্য হতে পারবে না (মানুষের সম্মানের পরিপন্থী)।
- জীবিত দাতার ক্ষেত্রে এমন কোনো অঙ্গ দেওয়া যাবে না যাতে তার নিজের মৃত্যু ঘটে।
- দাতার পূর্ব সম্মতি বা ওয়ারিশদের বৈধ অনুমতি থাকতে হবে।
- রোগীর জীবন রক্ষার সম্ভাবনা প্রবল হতে হবে।`,
    practicalExercise: 'Case study: A hospital ethics committee asks whether it is permissible to withdraw life-support equipment from a patient whose brainstem is certified dead. Frame the response using Sadd al-Dhara’i and Maslahah Mursalah.',
    practicalExerciseBn: 'কেস স্টাডি: ব্রেন ডেথ ঘোষিত রোগীর কৃত্রিম লাইফ সাপোর্ট বন্ধ করার অনুমতি দেওয়া যাবে কি না—ফিক্বহের মূলনীতি দিয়ে তার জবাব প্রস্তুত করুন।',
    suggestedQueryForAI: 'ব্রেন ডেথ এবং অঙ্গ প্রতিস্থাপন নিয়ে আন্তর্জাতিক ইসলামিক ফিক্বহ একাডেমির রায় কী?',
    examQuestions: [
      {
        id: 'q271-1',
        question: 'Under IIFA Resolution 17 (1986), what constitutes one of the valid medical criteria for declaring legal death in Islam?',
        questionBn: 'আন্তর্জাতিক ইসলামিক ফিক্বহ একাডেমির ১৯৮৬ সালের সিদ্ধান্ত অনুযায়ী শারঈ মৃত্যুর একটি বৈধ চিকিৎসা মানদণ্ড কোনটি?',
        options: [
          'Irreversible cessation of all brainstem functions as certified by specialist physicians',
          'Whenever the patient falls into a temporary coma',
          'Whenever the hospital bill becomes too expensive',
          'When the patient turns 80 years old',
        ],
        optionsBn: [
          'চিকিৎসকদের দ্বারা নিশ্চিত ব্রেনস্টেমের সম্পূর্ণ ও অপরিবর্তনীয় অচলতা (Complete Brainstem Death)',
          'রোগী সাময়িক কোমায় চলে গেলে',
          'হাসপাতালের বিল বেশি হয়ে গেলে',
          'রোগীর বয়স ৮০ পার হলে',
        ],
        correctOptionIndex: 0,
        explanation: 'Brainstem death means the body can no longer sustain autonomous life without mechanical devices; soul departure has occurred.',
        explanationBn: 'ব্রেনস্টেম ধ্বংস হলে দেহ আর স্বয়ংক্রিয়ভাবে বাঁচতে পারে না। এটি ফিক্বহ একাডেমির সর্বসম্মত সিদ্ধান্ত।',
        dalilRef: 'IIFA Resolution No. 17 (1986), Amman',
        faculty: 'bioethics',
        type: 'multiple_choice',
      },
      {
        id: 'q271-2',
        question: 'Why is commercial trade and sale of human organs strictly prohibited in Islamic jurisprudence?',
        questionBn: 'ইসলামি ফিক্বহে মানুষের অঙ্গ-প্রত্যঙ্গ বেচাকেনা কেন সম্পূর্ণ নিষিদ্ধ বা হারাম করা হয়েছে?',
        options: [
          'Because the human body is an Amanah (trust) from Allah and endowed with intrinsic dignity (Karamah), not a market commodity',
          'Because governments want to tax it',
          'Because organs spoil too fast',
          'Because money is forbidden in medical hospitals',
        ],
        optionsBn: [
          'কারণ মানবদেহ আল্লাহর আমানত এবং সম্মানযুক্ত (কারামাহ); এটি কোনো বাণিজ্যিক কেনাবেচার পণ্য নয়',
          'কারণ সরকার এতে ট্যাক্স পায় না',
          'কারণ অঙ্গ দ্রুত নষ্ট হয়',
          'কারণ হাসপাতালে টাকা নেওয়া নিষিদ্ধ',
        ],
        correctOptionIndex: 0,
        explanation: 'Surah Al-Isra 17:70 affirms: "And We have certainly honored the children of Adam." Turning human organs into cash commodities debases human dignity.',
        explanationBn: 'আল্লাহ মানুষকে সম্মানিত করেছেন (বনী আদমকে মর্যাদা দিয়েছি)। অঙ্গ বেচাকেনা মানুষকে পণ্যে রূপান্তর করে যা কবিরা গুনাহ।',
        dalilRef: 'Surah Al-Isra 17:70, Islamic Fiqh Academy Resolution',
        faculty: 'bioethics',
        type: 'multiple_choice',
      },
      {
        id: 'q271-3',
        question: 'Which legal maxim (Qa’idah Fiqhiyyah) applies when considering withdrawing futile life-support from a medically confirmed brain-dead patient?',
        questionBn: 'ব্রেন ডেথ ঘোষিত রোগীর অপ্রয়োজনীয় কৃত্রিম যন্ত্রপাতি সরিয়ে ফেলার ক্ষেত্রে কোন ফিক্বহী মূলনীতিটি প্রযোজ্য হয়?',
        options: [
          'Al-Mashaqqatu Tajlibut Taysir (Hardship begets ease) and La Darara wa la Dirar (Harm shall not be inflicted)',
          'Everything is automatically haram forever',
          'Custom overrides Quranic text',
          'Intentions do not matter in medicine',
        ],
        optionsBn: [
          'আল-মাশাক্কাতু তাজলিবুত তাইসীর (কষ্ট লাঘবের নীতি) এবং লা যারারা ওয়ালা যিরার (ক্ষতি করা ও সহ্য না করার মূলনীতি)',
          'সবকিছুই চিরকালের জন্য হারাম',
          'কুরআনের চেয়ে মানুষের প্রথা বড়',
          'চিকিৎসায় কোনো নিয়তের গুরুত্ব নেই',
        ],
        correctOptionIndex: 0,
        explanation: 'Prolonging artificial ventilation on a dead corpse causes financial and psychological trauma to the family without restoring life.',
        explanationBn: 'মৃত লাশে কৃত্রিম যন্ত্র চালু রাখা পরিবারের জন্য নিদারুণ মানসিক ও আর্থিক ক্ষতির কারণ, যা দূর করা শরীয়তের নির্দেশ।',
        dalilRef: 'Majallah al-Ahkam al-Adliyyah',
        faculty: 'bioethics',
        type: 'scenario_dawah',
      },
      {
        id: 'q271-4',
        question: 'Is it permissible for a living donor to donate a vital single organ (such as their only heart or whole liver) to save a loved one?',
        questionBn: 'একজন জীবিত ব্যক্তি কি তাঁর একমাত্র হৃৎপিণ্ড বা ফুসফুস অন্য কাউকে বাঁচাতে দান করতে পারেন যার ফলে তাঁর নিজের মৃত্যু ঘটবে?',
        options: [
          'No, it is strictly forbidden because self-destruction or suicide to save another is not sanctioned in Shariah',
          'Yes, it is recommended under all circumstances',
          'Only if the recipient pays a million dollars',
          'Only if they do it in another country',
        ],
        optionsBn: [
          'না, এটি সম্পূর্ণ হারাম; কারণ অন্যকে বাঁচাতে গিয়ে নিজের নিশ্চিত মৃত্যু ঘটানো আত্মহত্যার শামিল',
          'হ্যাঁ, এটি যেকোনো অবস্থাতেই জায়েজ',
          'যদি রোগী অনেক টাকা দেয়',
          'অন্য দেশে গিয়ে করলে জায়েজ',
        ],
        correctOptionIndex: 0,
        explanation: 'Surah Al-Baqarah 2:195 says: "And do not throw yourselves with your own hands into destruction."',
        explanationBn: 'নিজের জীবনকে ধ্বংসে ঠেলে দেওয়া হারাম (সূরা বাক্বারা ২:১৯৫)। তবে একটি কিডনি বা লিভারের অংশ দান করা জায়েজ।',
        dalilRef: 'Surah Al-Baqarah 2:195',
        faculty: 'bioethics',
        type: 'multiple_choice',
      },
      {
        id: 'q271-5',
        question: 'What is the Islamic bioethical stance on In Vitro Fertilization (IVF)?',
        questionBn: 'আইভিএফ (IVF) বা টেস্টটিউব বেবির ক্ষেত্রে ইসলামিক বায়োএথিক্সের স্পষ্ট বিধান কী?',
        options: [
          'Permissible between legally married husband and wife using their own gametes; third-party surrogates or donor sperm/eggs are strictly forbidden',
          'Forbidden under all circumstances',
          'Permissible with any stranger’s sperm or rented surrogate wombs',
          'Mandatory for all couples',
        ],
        optionsBn: [
          'বৈধ বিবাহিত স্বামী-স্ত্রীর নিজস্ব শুক্রাণু ও ডিম্বাণুর মাধ্যমে জায়েজ; কোনো তৃতীয় ব্যক্তির স্পার্ম বা ভাড়াটে গর্ভ (Surrogacy) সম্পূর্ণ হারাম',
          'সব অবস্থাতেই হারাম',
          'যেকোনো অচেনা মানুষের স্পার্ম দিয়ে জায়েজ',
          'সকল দম্পতির জন্য বাধ্যতামূলক',
        ],
        correctOptionIndex: 0,
        explanation: 'Islamic law fiercely protects lineage (Hifdh an-Nasl). Third-party donors breach marital exclusivity and constitute illegitimate mixing of lineage.',
        explanationBn: 'ইসলামে বংশগতির পবিত্রতা (হিফযুন নাসল) রক্ষা করা ফরয। তৃতীয় ব্যক্তির কোনো হস্তক্ষেপ যেন না ঘটে।',
        dalilRef: 'Council of Islamic Fiqh Academy Resolution No. 16, Makkah',
        faculty: 'bioethics',
        type: 'scenario_dawah',
      },
    ],
  },
};

/**
 * Procedural generation for any of the 730 days of the 2-Year Fellowship!
 * Guarantees that every day from Day 1 to Day 730 has rich curriculum and examination.
 */
export function getDailyLesson(dayNumber: number): DailyLesson {
  const boundedDay = Math.max(1, Math.min(730, Math.floor(dayNumber)));
  
  if (MASTER_DAILY_LESSONS[boundedDay]) {
    return MASTER_DAILY_LESSONS[boundedDay];
  }

  // Derive semester & year
  let year: 1 | 2 = boundedDay <= 365 ? 1 : 2;
  let semester: 1 | 2 | 3 | 4 = 1;
  let quarter = 1;

  if (boundedDay <= 90) {
    semester = 1;
    quarter = Math.ceil(boundedDay / 45);
  } else if (boundedDay <= 180) {
    semester = 2;
    quarter = 2 + Math.ceil((boundedDay - 90) / 45);
  } else if (boundedDay <= 270) {
    semester = 3;
    quarter = 4 + Math.ceil((boundedDay - 180) / 45);
  } else {
    semester = 4;
    quarter = 6 + Math.ceil((boundedDay - 270) / 230);
  }

  // Cyclical faculties for balanced 2-year university study
  const facultyCycles = [
    { id: 'aqeedah', code: 'AQD', name: 'Aqeedah & Philosophical Kalam', nameBn: 'আক্বীদা ও ধর্মতত্ত্ব' },
    { id: 'tafsir', code: 'TAF', name: 'Usul al-Tafsir & Hermeneutics', nameBn: 'উসূলে তাফসীর ও উলূমুল কুরআন' },
    { id: 'hadith', code: 'HAD', name: 'Hadith Sciences & Jarh wa Ta’dil', nameBn: 'হাদিস শাস্ত্র ও তাখরীজ' },
    { id: 'usul_fiqh', code: 'USL', name: 'Usul al-Fiqh & Legal Maxims', nameBn: 'উসূলে ফিক্বহ ও কাওয়াইদে ফিক্বহিয়্যাহ' },
    { id: 'comparative_religion', code: 'REL', name: 'Comparative Religion & Textual Criticism', nameBn: 'তুলনামূলক ধর্মতত্ত্ব ও পান্ডুলিপি' },
    { id: 'science_cosmology', code: 'SCI', name: 'Science, Cosmology & Epistemic Boundaries', nameBn: 'বিজ্ঞান, সৃষ্টিতত্ত্ব ও যুক্তিবাদ' },
    { id: 'bioethics', code: 'BIO', name: 'Islamic Bioethics & Medical Jurisprudence', nameBn: 'বায়োএথিক্স ও চিকিৎসা ফিক্বহ' },
    { id: 'finance', code: 'FIN', name: 'Islamic Commercial Contracts & Finance', nameBn: 'ইসলামিক অর্থনীতি ও লেনদেন' },
    { id: 'modernity_doubts', code: 'DBT', name: 'Contemporary Doubts & Secular Ideologies', nameBn: 'আধুনিক সংশয় ও নাস্তিক্যবাদ খণ্ডন' },
    { id: 'dawah_apologetics', code: 'DWH', name: 'Hikmah Dawah & Street Apologetics', nameBn: 'হিকমাহ দাওয়াহ্ ও বিতর্ক কৌশল' },
    { id: 'tazkiyah_psychology', code: 'TAZ', name: 'Tazkiyah al-Nafs & Islamic Psychology', nameBn: 'আত্মশুদ্ধি ও আধ্যাত্মিক থেরাপি' },
    { id: 'history_civilization', code: 'HIS', name: 'Seerah, Historiography & Umran', nameBn: 'সীরাত ও ইসলামি সভ্যতার ইতিহাস' },
  ];

  const facultyIndex = (boundedDay - 1) % facultyCycles.length;
  const faculty = facultyCycles[facultyIndex];
  const courseCode = `${faculty.code}-${100 + Math.floor(boundedDay / 5)}`;

  const ayahs = [
    { text: 'وَلَقَدْ کَرَّمْنَا بَنِیْۤ اٰدَمَ وَحَمَلْنٰهُمْ فِی الْبَرِّ وَالْبَحْرِ', ref: 'সূরা আল-ইসরা (১৭:৭০)' },
    { text: 'قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ وَالَّذِينَ لَا يَعْلَمُونَ', ref: 'সূরা আয-যুমার (৩৯:৯)' },
    { text: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ', ref: 'সূরা আন-নাহল (১৬:১২৫)' },
    { text: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ', ref: 'সূরা আল-মুজাদালাহ (৫৮:১১)' },
    { text: 'سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ', ref: 'সূরা ফুসসিলাত (৪১:৫৩)' },
  ];
  const selectedAyah = ayahs[boundedDay % ayahs.length];

  const hadiths = [
    { text: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ', ref: 'সহীহ মুসলিম: ২৬৯৯' },
    { text: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ', ref: 'সুনান ইবনে মাজাহ: ২২৪' },
    { text: 'بَلِّغُوا عَنِّي وَلَوْ آیَةً', ref: 'সহীহ বুখারী: ৩৪৬১' },
    { text: 'إِنَّ الْعُلَمَاءَ وَرَثَةُ الْأَنْبِيَاءِ', ref: 'সুনান আবু দাউদ: ৩৬৪১' },
  ];
  const selectedHadith = hadiths[boundedDay % hadiths.length];

  return {
    dayNumber: boundedDay,
    year,
    semester,
    quarter,
    courseCode,
    facultyId: faculty.id,
    title: `Academic Session: ${faculty.name} — Systematic Mastery (Module ${boundedDay})`,
    titleBn: `দিনের পাঠ ${boundedDay}: ${faculty.nameBn} — শাস্ত্রীয় অনুধাবন ও দাওয়াহ্ প্রয়োগ`,
    arabicTitle: `الدرس ${boundedDay}: دراسة تخصصية في ${faculty.nameBn}`,
    learningObjective: `Comprehensive understanding of classical doctrines, proof-texts (Adillah), and strategic communication methods in ${faculty.name}.`,
    learningObjectiveBn: `${faculty.nameBn} শাস্ত্রের মূল দলীল, শাস্ত্রীয় গ্রন্থ এবং সমকালীন সংশয় খণ্ডনে এর কার্যকর ব্যবহার নিশ্চিত করা।`,
    coreAyah: selectedAyah.text,
    ayahRef: selectedAyah.ref,
    coreHadith: selectedHadith.text,
    hadithRef: selectedHadith.ref,
    tuitionLecture: `Daily University Lecture (Day ${boundedDay} / 730):
This lecture trains the student in the analytical jurisprudence and intellectual defense of ${faculty.name}.
Key thematic pillars:
1. Grounding principles in unequivocal Quranic revelations and authentic Sunnah.
2. Adopting the analytical rigor of classical scholars while synthesizing solutions for contemporary challenges.
3. Formulating empathetic, dialectical responses tailored to modern inquirers without compromising orthodox Islamic boundaries.`,
    tuitionLectureBn: `বিশ্ববিদ্যালয় দৈনিক লেকচার (দিন ${boundedDay} / ৭৩০):
এই সবকে ${faculty.nameBn} শাস্ত্রের গভীর জ্ঞানতত্ত্ব এবং সমকালীন দুনিয়ায় দাঈদের করণীয় বিষয়ের ওপর আলোচনা করা হয়েছে।
প্রধান তিনটি স্তম্ভ:
১. কুরআনের অকাট্য নাসস ও সহীহ সুন্নাহর ভিত্তিতে মূল বক্তব্য প্রতিষ্ঠা করা।
২. সালাফ ও ইমামদের ইজমা ও উসূল অক্ষুণ্ণ রেখে আধুনিক সমস্যার বাস্তবসম্মত ফিক্বহী সমাধান দেওয়া।
৩. সুন্দর চরিত্র, গভীর সহমর্মিতা ও হিকমাহর সাথে যেকোনো সংশয়ের নিরসন করা।`,
    practicalExercise: `Simulate a real-world intellectual dilemma involving ${faculty.name}. Write down three logical proofs and one scriptural daleel to resolve the conflict.`,
    practicalExerciseBn: `${faculty.nameBn} সম্পর্কিত একটি বাস্তব সমস্যা বা বিতর্কের মুখোমুখি হন। তিনটি সুস্পষ্ট যুক্তি এবং একটি অকাট্য দলীল দিয়ে তার সুন্দর সমাধান প্রস্তুত করুন।`,
    suggestedQueryForAI: `${faculty.nameBn} সংক্রান্ত এই জটিল বিষয়ের গভীর একাডেমিক সমাধান ও রেফারেন্স বুঝিয়ে দিন।`,
    examQuestions: [
      {
        id: `gen-${boundedDay}-1`,
        question: `In classical scholarship of ${faculty.name}, which methodological principle guarantees immunity from subjective deviation?`,
        questionBn: `${faculty.nameBn} শাস্ত্র অধ্যয়নে ব্যক্তিগত খামখেয়ালি ও বিভ্রান্তি থেকে বাঁচার প্রধান মূলনীতি কী?`,
        options: [
          'Adherence to authentic scriptural daleel, classical Usul, and scholarly consensus (Ijma)',
          'Personal dreams and subjective hunches',
          'Relying purely on populist social media trends',
          'Rejecting all classical scholars of the past',
        ],
        optionsBn: [
          'বিশুদ্ধ দলীল, শাস্ত্রীয় উসূল এবং আলেমদের ইজমা (ঐকমত্য)-এর অনুসরণ',
          'ব্যক্তিগত স্বপ্ন ও অলীক কল্পনা',
          'সোশ্যাল মিডিয়ার জনমত',
          'অতীতের সব ইমামকে প্রত্যাখ্যান করা',
        ],
        correctOptionIndex: 0,
        explanation: 'True Islamic scholarship is tethered to verifiable texts, rigorous chains of transmission, and consensus.',
        explanationBn: 'ইসলামের ইলম সর্বদা সনদ, অকাট্য দলীল ও গ্রহণযোগ্য আলেমদের ইজমার ওপর প্রতিষ্ঠিত।',
        dalilRef: selectedAyah.ref,
        faculty: faculty.id,
        type: 'multiple_choice',
      },
      {
        id: `gen-${boundedDay}-2`,
        question: `How does the primary text (${selectedAyah.ref}) guide our understanding of ${faculty.name}?`,
        questionBn: `আজকের মূল আয়াত (${selectedAyah.ref}) আমাদের কীভাবে সঠিক জ্ঞানের পথে পরিচালিত করে?`,
        options: [
          'It provides foundational divine authority and wisdom for intellectual contemplation',
          'It tells us to avoid intellectual study',
          'It limits knowledge only to historical events',
          'It is purely decorative',
        ],
        optionsBn: [
          'এটি গবেষণার জন্য ঐশী প্রজ্ঞা ও চিন্তার সুস্পষ্ট দিকনির্দেশনা প্রদান করে',
          'এটি অধ্যয়ন করতে নিষেধ করে',
          'এটি কেবল অতীত ইতিহাসের কথা বলে',
          'এর কোনো তাৎপর্য নেই',
        ],
        correctOptionIndex: 0,
        explanation: 'Divine revelation provides the epistemic light through which human intellect comprehends reality.',
        explanationBn: 'ওহীর আলো ছাড়া মানব বুদ্ধি সত্যের প্রকৃত রূপ উপলব্ধি করতে সক্ষম নয়।',
        dalilRef: selectedAyah.ref,
        faculty: faculty.id,
        type: 'multiple_choice',
      },
      {
        id: `gen-${boundedDay}-3`,
        question: 'When communicating complex topics to the public, what was the consistent methodology of the Prophet ﷺ?',
        questionBn: 'সাধারণ মানুষের কাছে দ্বীনের জটিল ও গভীর বিষয় ব্যাখ্যা করার ক্ষেত্রে রাসূলুল্লাহ ﷺ-এর সুন্নাহ কী ছিল?',
        options: [
          'Speak to people according to their level of intellect and comprehension with relatable parables',
          'Use overly confusing philosophical jargon',
          'Refuse to answer honest inquiries',
          'Insult their intelligence',
        ],
        optionsBn: [
          'মানুষের মেধা ও বোধগম্যতার স্তরের সাথে মিলিয়ে সহজ উপমার সাহায্যে কথা বলা',
          'দুর্বোধ্য ও বিভ্রান্তিকর পরিভাষা ব্যবহার করা',
          'প্রশ্নকারীকে তাড়িয়ে দেওয়া',
          'মানুষকে উপহাস করা',
        ],
        correctOptionIndex: 0,
        explanation: 'Ali (RA) said: "Speak to people in ways they understand. Do you want Allah and His Messenger to be denied?"',
        explanationBn: 'আলী (রা.) বলেন: মানুষের সাথে তাদের বোঝার ক্ষমতা অনুযায়ী কথা বলো, যাতে তারা দ্বীনকে ভুল না বোঝে।',
        dalilRef: 'Sahih al-Bukhari 127',
        faculty: faculty.id,
        type: 'scenario_dawah',
      },
      {
        id: `gen-${boundedDay}-4`,
        question: 'What is the role of intellectual reasoning (Aql) in relation to divine revelation (Naql) in orthodox Islamic theology?',
        questionBn: 'ইসলামি আকিদায় ওহী (নাক্বল) এবং মানব বুদ্ধির (আক্বল) সম্পর্কের মূল অবস্থান কোনটি?',
        options: [
          'Sound intellect confirms and submits to authentic revelation, acting as an instrument of understanding rather than an autonomous master',
          'Human intellect completely supersedes and cancels divine revelation',
          'Intellect is completely evil and should never be used',
          'Revelation and sound reason always contradict each other',
        ],
        optionsBn: [
          'বিশুদ্ধ বুদ্ধি সর্বদা ওহীর সত্যতাকে স্বীকৃতি দেয় ও তার অধীন থাকে; বুদ্ধি ওহী বোঝার মাধ্যম, ওহীকে পরিবর্তনকারী নয়',
          'বুদ্ধি ওহীকে বাতিল করে দিতে পারে',
          'বুদ্ধি ব্যবহার করা সম্পূর্ণ হারাম',
          'ওহী ও বুদ্ধি সবসময় পরস্পরবিরোধী',
        ],
        correctOptionIndex: 0,
        explanation: 'Imam Ibn Taymiyyah wrote "Dar’ Ta’arud al-Aql wan-Naql", proving that sound intellect never genuinely conflicts with authentic scripture.',
        explanationBn: 'বিশুদ্ধ বুদ্ধি ও সহীহ ওহীর মাঝে কোনো প্রকৃত বিরোধ হতে পারে না।',
        dalilRef: 'Dar’ Ta’arud al-Aql wan-Naql',
        faculty: faculty.id,
        type: 'multiple_choice',
      },
      {
        id: `gen-${boundedDay}-5`,
        question: `In Dawah practice, what makes a graduate of this 2-year Fellowship successful when addressing secular skeptics?`,
        questionBn: `২ বছরের এই উচ্চতর ফেলোশিপ সম্পন্নকারী একজন দাঈ ধর্মনিরপেক্ষ সংশয়বাদীদের সাথে আলাপে কেন সফল হবেন?`,
        options: [
          'Because they combine deep scriptural grounding with scientific literacy, intellectual empathy, and exemplary moral character',
          'Because they simply memorize arguments without understanding them',
          'Because they threaten people with anger',
          'Because they concede core tenets of faith',
        ],
        optionsBn: [
          'কারণ তিনি নিখাদ শরয়ী ইলম, যুক্তি ও বিজ্ঞানের সমন্বয় এবং উচ্চ নৈতিক চরিত্রের মাধ্যমে মানুষকে মুগ্ধ করেন',
          'কারণ তিনি না বুঝে মুখস্থ করেন',
          'কারণ তিনি রাগান্বিত হন',
          'কারণ তিনি ঈমানের আপস করেন',
        ],
        correctOptionIndex: 0,
        explanation: 'Hikmah (wisdom) is knowing what to say, how to say it, when to say it, and embodying it with prophetic akhlaq.',
        explanationBn: 'হিকমাহ ও আখলাকের সংমিশ্রণই দাওয়াহ্র সবচেয়ে শক্তিশালী হাতিয়ার।',
        dalilRef: selectedHadith.ref,
        faculty: faculty.id,
        type: 'scenario_dawah',
      },
    ],
  };
}
