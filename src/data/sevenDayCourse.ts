import { DailyLesson, ExamQuestion } from '../types';

export interface ShortIntensiveCourse {
  courseId: string;
  title: string;
  titleBn: string;
  arabicTitle: string;
  subtitleBn: string;
  descriptionBn: string;
  totalDays: number; // 7 Days
  faculty: string;
  lessons: Record<number, DailyLesson>;
}

export const SEVEN_DAY_INTENSIVE_COURSES: ShortIntensiveCourse[] = [
  {
    courseId: 'intensive-dawah-mastery',
    title: '7-Day Intensive Masterclass in Street Dawah & Apologetics',
    titleBn: '৭ দিনের শর্ট অ্যান্ড ডিপ কোর্স: আধুনিক সংশয় ও স্ট্রিট দাওয়াহ মাস্টারক্লাস',
    arabicTitle: 'الدورة المكثفة لمدة سبعة أيام في فن الحوار والدعوة المعاصرة',
    subtitleBn: 'নাস্তিকতা, সংশয়বাদ ও ধর্মনিরপেক্ষতার কঠিন প্রশ্নগুলোর অকাট্য ও যৌক্তিক জবাব দেওয়ার ৭ দিনের চূড়ান্ত ক্র্যাশ কোর্স।',
    descriptionBn: 'যারা দীর্ঘ ২ বছরের ফেলোশিপের পাশাপাশি দ্রুত সময়ের মধ্যে আধুনিক সংশয়বাদ, নাস্তিক্যবাদের মূল ভিত্তি এবং অমুসলিমদের কাছে হিকমাহর সাথে ইসলাম তুলে ধরার বাস্তব কৌশল আয়ত্ত করতে চান—তাদের জন্য এই ৭ দিনের নিবিড় কোর্স।',
    totalDays: 7,
    faculty: 'dawah_apologetics',
    lessons: {
      1: {
        dayNumber: 1,
        year: 1,
        semester: 1,
        quarter: 1,
        courseCode: 'INT-701',
        facultyId: 'dawah_apologetics',
        title: 'Day 1: Deconstructing New Atheism & The Problem of Evil',
        titleBn: 'দিন ১: আধুনিক নাস্তিক্যবাদ ও "মন্দের সমস্যা" (Problem of Evil)-র যৌক্তিক খণ্ডন',
        arabicTitle: 'اليوم الأول: تفكيك الإلحاد الجديد وحل معضلة الشر',
        learningObjective: 'Master the free-will defense and teleological harmony when inquirers ask why suffering exists in a world created by a Merciful God.',
        learningObjectiveBn: 'করুণাময় স্রষ্টার সৃষ্টিজগতে দুঃখ-কষ্ট বা বিপদের উপস্থিতি নিয়ে নাস্তিকদের উত্থাপিত "প্রবলেম অব ইভিল"-এর চমৎকার ও শান্তিদায়ক দার্শনিক জবাব দেওয়া শেখা।',
        coreAyah: 'وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ',
        ayahRef: 'সূরা আল-বাক্বারাহ (২:১৫৫)',
        coreHadith: 'عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ',
        hadithRef: 'সহীহ মুসলিম: ২৯৯৯',
        tuitionLecture: `1. The False Dichotomy of Suffering:
When skeptics ask "Why does God allow pain?", they commit a category error assuming that this temporal life is the ultimate destination. Islam teaches that Dunya is an examination hall (Dar al-Imtihan).
2. The Free Will Defense:
God endowed humans with moral agency. If there were no negative consequences to bad choices, genuine freedom and moral responsibility would vanish.
3. Objective Morality Argument:
Ironically, when atheists complain about injustice, they implicitly borrow the objective standard of justice from God. Without God, "injustice" is just subjective chemical preference.`,
        tuitionLectureBn: `১. দুঃখ-কষ্টের মিথ্যা দ্বান্দ্বিকতা:
যখন সংশয়বাদীরা প্রশ্ন করে "ঈশ্বর থাকলে পৃথিবীতে এত কষ্ট কেন?"—তারা এই দুনিয়াকে চূড়ান্ত ফায়সালা মনে করে ভুল করে। ইসলাম বলে এটি পরীক্ষাগার (দারুল ইমতিহান)।
২. স্বাধীন ইচ্ছা (Free Will):
আল্লাহ মানুষকে ভালো ও মন্দ বেছে নেওয়ার স্বাধীনতা দিয়েছেন। মন্দ কাজের পরিণতি না থাকলে নৈতিকতার কোনো অর্থই থাকে না।
৩. বস্তুবাদের নৈতিক সংকট:
নাস্তিকরা যখন অন্যায় নিয়ে প্রতিবাদ করে, তখন তারা অজান্তেই ঈশ্বরের দেওয়া নৈতিক মানদণ্ড ব্যবহার করে। স্রষ্টা না থাকলে ন্যায়-অন্যায় বলে কিছু থাকে না, কেবল ডারউইনীয় সারভাইভাল অব দ্য ফিটেস্ট থাকে।`,
        practicalExercise: 'Dialogue simulation: An atheist says "If God is all-powerful, why did He let children get sick?" Respond with the test-hall paradigm and objective moral epistemology.',
        practicalExerciseBn: 'সংলাপ চর্চা: একজন নাস্তিক প্রশ্ন করলেন "সর্বশক্তিমান ঈশ্বর শিশুদের কেন রোগাক্রান্ত হতে দেন?"—তাঁকে দুনিয়ার পরীক্ষাগার এবং পরকালের চিরশান্তির ধারণা দিয়ে বুঝিয়ে বলুন।',
        suggestedQueryForAI: 'প্রবলেম অব ইভিল (Problem of Evil) বা মন্দের সমস্যা নিয়ে নাস্তিকদের দাবির অকাট্য ইসলামী দার্শনিক জবাব কীভাবে দেব?',
        examQuestions: [
          {
            id: 'int-1-1',
            question: 'How does Islamic theology resolve the philosophical "Problem of Evil"?',
            questionBn: 'ইসলামী দর্শনে "মন্দের সমস্যা" (Problem of Evil)-র মূল সমাধান কীভাবে দেওয়া হয়েছে?',
            options: [
              'By viewing this temporal world as a moral testing ground (Imtihan) with eternal divine justice in the Hereafter',
              'By claiming God is unaware of human suffering',
              'By denying that pain exists at all',
              'By accepting fatalistic nihilism',
            ],
            optionsBn: [
              'এই দুনিয়াকে একটি ক্ষণস্থায়ী পরীক্ষাগার এবং পরকালে নিখুঁত বিচার ও প্রতিদানের জায়গা হিসেবে গণ্য করে',
              'ঈশ্বর মানুষের কষ্ট সম্পর্কে জানেন না বলে দাবি করে',
              'কষ্ট বলে কিছু নেই তা অস্বীকার করে',
              'নিহিলিজম বা হীনম্মন্যতা গ্রহণ করে',
            ],
            correctOptionIndex: 0,
            explanation: 'Suffering builds spiritual resilience, expiates sins, and is fully balanced by eternal justice in Jannah.',
            explanationBn: 'দুঃখ-কষ্ট মানুষের আত্মশুদ্ধি ঘটায়, গুনাহ মোচন করে এবং পরকালে এর বদলা হিসেবে অশেষ নেয়ামত দেওয়া হয়।',
            dalilRef: 'Surah Al-Baqarah 2:155',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-1-2',
            question: 'What logical flaw do atheists commit when they argue that objective injustice exists in the universe?',
            questionBn: 'নাস্তিকরা যখন মহাবিশ্বে "অন্যায় ও অবিচার" নিয়ে অভিযোগ করেন, তখন তাদের যুক্তিতে কোন বড় ফাঁক থেকে যায়?',
            options: [
              'They borrow the objective standard of moral justice from God while simultaneously denying His existence',
              'They use too many mathematical equations',
              'They rely entirely on ancient Greek poetry',
              'They believe in quantum mechanics',
            ],
            optionsBn: [
              'তারা স্রষ্টার অস্তিত্ব অস্বীকার করলেও তাঁরই দেওয়া নিখুঁত নৈতিক মানদণ্ড ধার করে অন্যায়ের প্রতিবাদ করে',
              'তারা অতিরিক্ত গাণিতিক সমীকরণ ব্যবহার করে',
              'তারা প্রাচীন গ্রিক কবিতার ওপর নির্ভর করে',
              'তারা কোয়ান্টাম মেকানিক্সে বিশ্বাস করে',
            ],
            correctOptionIndex: 0,
            explanation: 'In a purely material universe dictated by random evolution, justice and injustice are meaningless subjective illusions.',
            explanationBn: 'বস্তুবাদী ও বিবর্তনবাদী মডেলে ন্যায় বা অন্যায় বলতে কিছু নেই, কেবল বেঁচে থাকার লড়াই আছে।',
            dalilRef: 'The Divine Reality by Hamza Tzortzis',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-1-3',
            question: 'Which Quranic verse reminds believers that trials and hardships are a guaranteed testing mechanism?',
            questionBn: 'কোন আয়াতে আল্লাহ তাআলা স্মরণ করিয়ে দিয়েছেন যে মানবজীবনে পরীক্ষা ও বিপদ আসা অনিবার্য?',
            options: [
              'Surah Al-Baqarah (2:155)',
              'Surah Al-Ikhlas (112:1)',
              'Surah Al-Masad (111:1)',
              'Surah Al-Kafirun (109:1)',
            ],
            optionsBn: [
              'সূরা আল-বাক্বারাহ (২:১৫৫)',
              'সূরা আল-ইখলাস (১১২:১)',
              'সূরা আল-লাহাব (১১১:১)',
              'সূরা আল-কাফিরুন (১০৯:১)',
            ],
            correctOptionIndex: 0,
            explanation: '"And We will surely test you with something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient."',
            explanationBn: '"আর আমি অবশ্যই তোমাদের পরীক্ষা করব ভয়, ক্ষুধা, ধন-সম্পদ, জীবন ও ফলের ক্ষয়ক্ষতি দিয়ে; আর ধৈর্যশীলদের সুসংবাদ দিন।" (বাক্বারা ২:১৫৫)',
            dalilRef: 'Surah Al-Baqarah 2:155',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
        ],
      },
      2: {
        dayNumber: 2,
        year: 1,
        semester: 1,
        quarter: 1,
        courseCode: 'INT-702',
        facultyId: 'dawah_apologetics',
        title: 'Day 2: The Fine-Tuning Argument & Teleological Design',
        titleBn: 'দিন ২: ফাইন-টিউনিং (Fine-Tuning) ও মহাবিশ্বের সুক্ষ্ম সুবিন্যস্ত নকশা',
        arabicTitle: 'اليوم الثاني: دليل العناية الإلهية والضبط الدقيق للكون',
        learningObjective: 'Understand gravitational constants, cosmological constants, and how to refute the "Multiverse" speculation using probability theory.',
        learningObjectiveBn: 'মহাকর্ষীয় ধ্রুবক, সূক্ষ্ম ভারসাম্য এবং অবান্তর "মাল্টিভার্স" তত্ত্বের কাল্পনিক অবাস্তবতা probability theory দিয়ে খণ্ডন করা শেখা।',
        coreAyah: 'سَنُرِيهِمْ آيَاتِنَا فِي الْآفَاقِ وَفِي أَنفُسِهِمْ حَتَّىٰ يَتَبَيَّنَ لَهُمْ أَنَّهُ الْحَقُّ',
        ayahRef: 'সূরা ফুসসিলাত (৪১:৫৩)',
        coreHadith: 'مَا مِنْ شَيْءٍ إِلَّا بِقَدَرٍ',
        hadithRef: 'সহীহ মুসলিম: ২৬৫৫',
        tuitionLecture: `1. The Razor-Edge Parameters:
Physicists have discovered that if the strong nuclear force, gravitational constant, or expansion rate of the universe were altered by even 1 part in 10^40, stars could never have formed and life would be impossible.
2. The Multiverse Escape Hatch:
Atheistic scientists invented the "Multiverse" hypothesis (infinite unobservable universes) solely to avoid the theological implication of a deliberate Designer. However, even an infinite multiverse requires a mechanism to generate universes, pushing the question back.`,
        tuitionLectureBn: `১. সূক্ষ্ম সুবিন্যস্ত ধ্রুবকসমূহ:
পদার্থবিজ্ঞানীরা আবিষ্কার করেছেন যে মহাকর্ষ বল বা প্রসারণ হার ১০ এর পরে ৪০ শূন্য দিলে যত অংশ হয়—তার এক ভাগ এদিক-সেদিক হলে পরমাণু বা নক্ষত্র তৈরি হওয়াই অসম্ভব ছিল।
২. মাল্টিভার্স বা বহু-মহাবিশ্বের অবান্তর যুক্তি:
নাস্তিক বিজ্ঞানীরা স্রষ্টার হাত থেকে বাঁচতে প্রমাণহীন "মাল্টিভার্স" তত্ত্ব এনেছেন। কিন্তু অগণিত মহাবিশ্ব বানানোর জন্য যে কারখানা বা নিয়ম দরকার, তা নিজেই একজন বুদ্ধিমান কারিগরের দাবি করে।`,
        practicalExercise: 'Explain the "Dartboard across the universe" analogy to an atheist who claims our universe is just a lucky cosmic lottery accident.',
        practicalExerciseBn: 'ডার্টবোর্ড উপমা দিয়ে বুঝিয়ে বলুন যে পুরো মহাবিশ্বে নিখুঁত নিশানায় তীর লাগার ঘটনা কোনো অন্ধ লটারি হতে পারে না।',
        suggestedQueryForAI: 'ফাইন-টিউনিং আর্গুমেন্ট এবং মাল্টিভার্স হাইপোথিসিস নিয়ে সংশয়বাদীদের কীভাবে যুক্তিতর্ক দিয়ে বোঝাব?',
        examQuestions: [
          {
            id: 'int-2-1',
            question: 'What does the "Fine-Tuning" argument in modern cosmology establish?',
            questionBn: 'আধুনিক কসমোলজির "ফাইন-টিউনিং" (Fine-Tuning) বা সূক্ষ্ম ভারসাম্য যুক্তি কী প্রমাণ করে?',
            options: [
              'The fundamental physical constants of the universe are calibrated with astonishing precision to permit conscious life',
              'The universe was created by pure accidental luck',
              'Physics laws change every minute',
              'Stars are made of liquid water',
            ],
            optionsBn: [
              'মহাবিশ্বের মৌলিক ভৌত ধ্রুবকসমূহ সচেতন প্রাণের অস্তিত্বের জন্য অভাবনীয় নিখুঁত মাপে নির্ধারিত',
              'মহাবিশ্ব স্রেফ অন্ধ ভাগ্যের জোরে হয়েছে',
              'পদার্থবিজ্ঞানের নিয়ম প্রতি মুহূর্তে বদলায়',
              'নক্ষত্রগুলো পানির তৈরি',
            ],
            correctOptionIndex: 0,
            explanation: 'The extreme improbability of accidental fine-tuning points directly to an intentional Intelligent Designer (Allah).',
            explanationBn: 'অন্ধ দুর্ঘটনাবশত এত নিখুঁত ভারসাম্য হওয়া গাণিতিকভাবে অসম্ভব, যা সচেতন ইচ্ছাশক্তি সম্পন্ন স্রষ্টার প্রমাণ দেয়।',
            dalilRef: 'Surah Fussilat 41:53',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-2-2',
            question: 'Why is the "Multiverse" hypothesis considered weak by rigorous epistemologists?',
            questionBn: 'কেন কঠোর জ্ঞানতাত্ত্বিকদের কাছে "মাল্টিভার্স" (Multiverse) তত্ত্বটি বৈজ্ঞানিকভাবে দুর্বল বলে বিবেচিত হয়?',
            options: [
              'Because it proposes unobservable, untestable infinite universes purely to avoid a Designer',
              'Because it is backed by 100% empirical lab tests',
              'Because it proves Islamic theology mathematically',
              'Because it relies on ancient manuscripts',
            ],
            optionsBn: [
              'কারণ এটি স্রষ্টার অস্তিত্ব এড়ানোর জন্য এমন অদেখা ও পরীক্ষা-নিরীক্ষার অযোগ্য অসীম মহাবিশ্বের ধারণা দেয় যা প্রমাণ করা অসম্ভব',
              'কারণ এটি শতভাগ ল্যাব টেস্ট দ্বারা সমর্থিত',
              'কারণ এটি গণিত দিয়ে ইসলাম প্রমাণ করে',
              'কারণ এটি প্রাচীন পাণ্ডুলিপির ওপর নির্ভরশীল',
            ],
            correctOptionIndex: 0,
            explanation: 'A scientific theory must be falsifiable and testable; multiplying unproven universes breaks Occam’s razor.',
            explanationBn: 'বিজ্ঞান পরীক্ষিত সত্যের ওপর চলে। স্রেফ স্রষ্টাকে অস্বীকার করতে গিয়ে প্রমাণহীন অসীম মহাবিশ্বের কল্পনা করা অবৈজ্ঞানিক।',
            dalilRef: 'The Divine Reality by Tzortzis',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
        ],
      },
      3: {
        dayNumber: 3,
        year: 1,
        semester: 1,
        quarter: 1,
        courseCode: 'INT-703',
        facultyId: 'dawah_apologetics',
        title: 'Day 3: The Preservation & Linguistic Miracle of the Quran',
        titleBn: 'দিন ৩: আল-কুরআনের অবিকল সংরক্ষণ ও সাহিত্যিক অলৌকিকত্ব (I’jaz)',
        arabicTitle: 'اليوم الثالث: إعجاز القرآن الكريم وحفظه التام',
        learningObjective: 'Examine manuscript evidence (Birmingham Quran, Sanaa manuscripts) and Arabic Balagha (eloquence) to prove the Quran is unmitigated divine speech.',
        learningObjectiveBn: 'বার্মিংহাম ও সানা পাণ্ডুলিপির ঐতিহাসিক প্রমাণ এবং কুরআনের অনন্য সাহিত্যিক অলংকার (বালাগাহ) দিয়ে এর ঐশী রূপ প্রমাণ করা।',
        coreAyah: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّ لَهُ لَحَافِظُونَ',
        ayahRef: 'সূরা আল-হিজর (১৫:৯)',
        coreHadith: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
        hadithRef: 'সহীহ বুখারী: ৫০২৭',
        tuitionLecture: `1. The Absolute Textual Integrity:
Unlike earlier scriptures which underwent extensive redaction, translation loss, and centuries of manuscript variants, the Quran was memorized by tens of thousands and written down instantly under Prophetic supervision.
2. The Challenge of Surah Al-Baqarah (Tahaddi):
For 1400 years, no poet or literary genius has been able to produce even ten lines matching the unique rhythm, semantic density, and spiritual majesty of the Quran.`,
        tuitionLectureBn: `১. কুরআনের নিখুঁত সংরক্ষণ:
পূর্ববর্তী কিতাবগুলোর মতো কুরআন হারিয়ে যায়নি বা শত শত বছর পরে লেখা হয়নি। বরং রাসূলুল্লাহ ﷺ-এর জীবদ্দশাতেই হাজার হাজার সাহাবী তা মুখস্থ করেছিলেন এবং লিখে রেখেছিলেন।
২. চ্যালেঞ্জ বা তাহাদী (Challenge):
১৪০০ বছর ধরে পৃথিবীর সেরা আরব সাহিত্যিক ও কবিরাও কুরআনের একটি সূরার মতো কিছু রচনা করার চ্যালেঞ্জে পরাজিত হয়েছেন।`,
        practicalExercise: 'How to answer an orientalist who claims Uthman ibn Affan burned variant Quranic codices out of political panic.',
        practicalExerciseBn: 'প্রাচ্যবিদদের এই অপপ্রচার খণ্ডন করুন যে উসমান (রা.) রাজনৈতিক ভয়ে কুরআনের ভিন্ন কপি পুড়িয়ে ফেলেছিলেন।',
        suggestedQueryForAI: 'বার্মিংহাম ও সানা পাণ্ডুলিপি এবং উসমানী মুসহাফ নিয়ে প্রাচ্যবিদদের সন্দেহ কীভাবে দূর করব?',
        examQuestions: [
          {
            id: 'int-3-1',
            question: 'What does the Birmingham Quran manuscript carbon-dating (radiocarbon analysis) confirm?',
            questionBn: 'বার্মিংহাম কুরআনের প্রাচীন পাতার কার্বন-ডেটিং (Radiocarbon Dating) পরীক্ষায় কী প্রমাণিত হয়েছে?',
            options: [
              'It dates back to the earliest decades of Islam (within the lifetime of Companions), confirming absolute textual preservation',
              'It was written in the 19th century AD',
              'It contains numerous Christian theological insertions',
              'It was translated from English',
            ],
            optionsBn: [
              'এটি ইসলামের প্রথম দশকের (সাহাবিদের যুগের কাছাকাছি সময়ের), যা কুরআনের অবিকল সংরক্ষণের সত্যতা শতভাগ নিশ্চিত করে',
              'এটি ১৯ শতকে লেখা হয়েছিল',
              'এতে খ্রিস্টান ধর্মের অনেক প্রক্ষেপণ আছে',
              'এটি ইংরেজি থেকে অনূদিত',
            ],
            correctOptionIndex: 0,
            explanation: 'Radiocarbon dating proved the parchment is from 568–645 CE, aligning with Uthmanic codification.',
            explanationBn: 'কার্বন পরীক্ষায় প্রমাণিত হয়েছে যে চামড়ার বয়স রাসূল ﷺ বা সাহাবিদের যুগের সাথে নিখুঁতভাবে মিলে যায়।',
            dalilRef: 'University of Birmingham Radiocarbon Report, Surah Al-Hijr 15:9',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-3-2',
            question: 'What is the literary miracle (I’jaz al-Quran) that paralyzed the pre-Islamic masters of Arabic poetry?',
            questionBn: 'জাহেলী যুগের শ্রেষ্ঠ আরব কবি ও সাহিত্যিকদের কুরআনের সামনে কেন মুখ বন্ধ রাখতে হয়েছিল?',
            options: [
              'Its breathtaking linguistic eloquence, rhythm, and profound psychological impact that defies human literary capacity',
              'Because poetry was banned by law',
              'Because they were too lazy to read',
              'Because the Quran was written in Greek',
            ],
            optionsBn: [
              'এর অতুলনীয় বালাগাহ, ভাষার ব্যঞ্জনা এবং মানবীয় সাহিত্য রচনার সব সীমাকে ছাড়িয়ে যাওয়া ঐশী অলংকার',
              'কারণ তখন কবিতা লেখা আইন করে নিষিদ্ধ ছিল',
              'কারণ তারা পড়ার মতো অলস ছিল',
              'কারণ কুরআন গ্রিক ভাষায় লেখা হয়েছিল',
            ],
            correctOptionIndex: 0,
            explanation: 'The Quran defies all known genres of Arabic literature—neither prose (Nathr) nor rhymed poetry (Shi’r/Saj’).',
            explanationBn: 'কুরআন গদ্য বা পদ্য কোনো নির্দিষ্ট ছকে পড়ে না, এর অনন্য স্টাইল সব আরব সাহিত্যিককে অবাক করেছিল।',
            dalilRef: 'Al-Bayan by Al-Baqillani',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
        ],
      },
      4: {
        dayNumber: 4,
        year: 1,
        semester: 1,
        quarter: 1,
        courseCode: 'INT-704',
        facultyId: 'dawah_apologetics',
        title: 'Day 4: Prophethood of Muhammad ﷺ & Refuting Orientalist Slurs',
        titleBn: 'দিন ৪: বিশ্বনবী মুহাম্মদ ﷺ-এর নবুওয়াত ও প্রাচ্যবিদদের অপবাদ খণ্ডন',
        arabicTitle: 'اليوم الرابع: إثبات نبوة محمد صلى الله عليه وسلم والرد على الشبهات',
        learningObjective: 'Defend the sincerity, morality, and historical authenticity of Prophet Muhammad ﷺ against false missionary and orientalist allegations.',
        learningObjectiveBn: 'রাসূলুল্লাহ ﷺ-এর চারিত্রিক পবিত্রতা, সততা এবং অমুসলিম মিশনারিদের উত্থাপিত মিথ্যা অপবাদগুলোর অকাট্য জবাব দেওয়া।',
        coreAyah: 'وَمَا يَنطِقُ عَنِ الْهَوَىٰ • إِنْ هُوَ إِلَّا وَحْيٌ يُوحَىٰ',
        ayahRef: 'সূরা আন-নাজম (৫৩:৩-৪)',
        coreHadith: 'مَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ',
        hadithRef: 'সহীহ বুخারী: ১১০',
        tuitionLecture: `1. The Integrity of Al-Amin:
For 40 years before prophethood, the pagan Quraysh knew Muhammad ﷺ as Al-Amin (The Trustworthy). He never lied once to a human being; is it logical that he would invent a lie about God?
2. The Theatrical Adversity Test:
If Muhammad ﷺ sought worldly power, wealth, or royal status, he could easily have compromised with Quraysh leaders who offered him leadership in exchange for stopping Dawah. Instead, he endured torture, starvation, and exile in Taif.`,
        tuitionLectureBn: `১. আল-আমীনের অনন্য জীবন:
নবুওয়াতের আগের ৪০ বছর কাফের কুরাইশরাও তাঁকে "আল-আমীন" বা বিশ্বস্ত বলে ডাকত। যিনি মানুষের সাথে কখনো মিথ্যা বলেননি, তিনি কি নাস্তিকদের দাবি অনুযায়ী আল্লাহর নামে মিথ্যা বলবেন?
২. পার্থিব লোভের সম্পূর্ণ অনুপস্থিতি:
কুরাইশরা তাঁকে ক্ষমতা, সম্পদ ও রাজত্ব দিতে চেয়েছিল কেবল দাওয়াহ থামানোর শর্তে। কিন্তু তিনি তা ঘৃণাভরে প্রত্যাখ্যান করে নির্যাতন ও ত্যাগ স্বীকার করেছিলেন, যা প্রমাণ করে তিনি সত্য নবী ছিলেন।`,
        practicalExercise: 'How to respond to someone who says Muhammad ﷺ learned the Quran from Christian monks like Bahira or Waraqah ibn Nawfal.',
        practicalExerciseBn: 'যারা বলে মুহাম্মদ ﷺ বাহিরা পাদ্রী বা ওয়ারাকা ইবনে নওফলের কাছ থেকে কুরআন শিখেছেন—তাদের এই ধারণার ঐতিহাসিক অসাড়তা প্রমাণ করুন।',
        suggestedQueryForAI: 'রাসূলুল্লাহ ﷺ-এর নবুওয়াত নিয়ে মিশনারিদের অপপ্রচার এবং ওয়াড়াকা ইবনে নাওফলের দাবির ঐতিহাসিক খণ্ডন কী?',
        examQuestions: [
          {
            id: 'int-4-1',
            question: 'What historical evidence shatters the orientalist claim that Prophet Muhammad ﷺ authored the Quran himself?',
            questionBn: 'কোন ঐতিহাসিক সত্যটি প্রাচ্যবিদদের এই দাবি গুঁড়িয়ে দেয় যে মুহাম্মদ ﷺ নিজে কুরআন রচনা করেছিলেন?',
            options: [
              'His entire 40-year pre-prophethood life of known illiteracy and absolute honesty (Al-Amin), plus the Quran correcting him on sensitive occasions',
              'He went to a European university',
              'He had a large library of books',
              'He was a professional poet',
            ],
            optionsBn: [
              'তাঁর ৪০ বছরের নিরক্ষর ও দিবালোকের মতো স্পষ্ট সৎ জীবন (আল-আমীন), এবং কুরআনে অনেক স্থানে তাঁর নিজস্ব ভুল বা সিদ্ধান্তের সংশোধন',
              'তিনি ইউরোপীয় বিশ্ববিদ্যালয়ে পড়েছেন',
              'তাঁর একটি বিশাল লাইব্রেরি ছিল',
              'তিনি পেশাদার কবি ছিলেন',
            ],
            correctOptionIndex: 0,
            explanation: 'An author crafting a book for fame or power would not include verses correcting or rebuking himself (e.g. Surah Abasa).',
            explanationBn: 'কেউ নিজে বই লিখলে নিজের ভুল বা তিরস্কারকারী আয়াত (যেমন সূরা আবাসা) কখনো কিতাবে রাখত না।',
            dalilRef: 'Surah Abasa 80:1-10',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-4-2',
            question: 'How did the pagan Quraysh acknowledge the Prophet’s character before receiving revelation?',
            questionBn: 'ওহী আসার আগে কাফের কুরাইশরা রাসূলুল্লাহ ﷺ-এর চরিত্র সম্পর্কে সমাজে কী উপাধিতে ভূষিত করেছিল?',
            options: [
              'As Al-Amin (The Trustworthy) and Al-Sadiq (The Truthful)',
              'As a clever politician',
              'As a wealthy merchant king',
              'As a foreign traveler',
            ],
            optionsBn: [
              'আল-আমীন (বিশ্বস্ত) এবং আস-সাদিক (সত্যবাদী)',
              'চতুর রাজনীতিবিদ',
              'ধনী বণিক রাজা',
              'বিদেশি পরিব্রাজক',
            ],
            correctOptionIndex: 0,
            explanation: 'Even during bitter persecution, enemies deposited their valuables with the Prophet ﷺ for safekeeping.',
            explanationBn: 'এমনকি চরম শত্রুতারকালেও কুরাইশরা তাদের মূল্যবান আমানত তাঁর কাছেই নিরাপদে জমা রাখত।',
            dalilRef: 'Sirat Ibn Ishaq',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
        ],
      },
      5: {
        dayNumber: 5,
        year: 1,
        semester: 1,
        quarter: 1,
        courseCode: 'INT-705',
        facultyId: 'dawah_apologetics',
        title: 'Day 5: Women’s Rights & Social Justice in Islam',
        titleBn: 'দিন ৫: ইসলামে নারীর অধিকার, মর্যাদা এবং আধুনিক ভুল ধারণার নিরসন',
        arabicTitle: 'اليوم الخامس: حقوق المرأة والعدالة الاجتماعية في الإسلام',
        learningObjective: 'Examine 7th-century Arabia vs. Islamic reforms: female infanticide abolition, property inheritance rights, financial independence, and modesty.',
        learningObjectiveBn: 'জাহেলী যুগের অন্ধকার থেকে ইসলাম কীভাবে ১৪০০ বছর আগে নারীদের পূর্ণাঙ্গ আর্থিক স্বাধীনতা ও সম্মান দিয়েছে তা তুলনামূলকভাবে উপস্থাপন করা।',
        coreAyah: 'مَنْ عَمِلَ صَالِحًا مِّن ذَذكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُ حَيَاةً طَيِّبَةً',
        ayahRef: 'সূরা আন-নাহল (১৬:৯৭)',
        coreHadith: 'استوصوا بالنساء خيرا',
        hadithRef: 'সহীহ বুখারী: ৩৩৩১',
        tuitionLecture: `1. Financial Independence 1400 Years Ago:
While European women could not own property independently until the late 19th century, Islamic law granted women absolute control over their wealth, dower (Mahr), and business transactions from the 7th century.
2. The Wisdom of Hijab:
Modesty protects human dignity from being reduced to a commercial object in consumerist culture, prioritizing intellect over physical allure.`,
        tuitionLectureBn: `১. ১৪০০ বছর আগে নারীর অর্থনৈতিক স্বাধীনতা:
ইউরোপে নারীরা ১৯ শতক পর্যন্ত নিজের সম্পত্তির মালিক হতে পারত না, অথচ ইসলাম ১৪০০ বছর আগেই নারীকে মোহরানা, নিজস্ব ব্যবসা ও সম্পত্তির পূর্ণ মালিকানা দিয়েছে।
২. হিজাব ও পর্দার হিকমাহ:
হিজাব নারীকে ভোগ্যপণ্য বা বিজ্ঞাপনের উপকরণ হওয়া থেকে রক্ষা করে এবং তার আত্মমর্যাদা ও ব্যক্তিত্বকে ফুটিয়ে তোলে।`,
        practicalExercise: 'Address a feminist critique regarding inheritance laws (1:2 share ratio) by demonstrating the complete male financial maintenance obligation (Qiwamah).',
        practicalExerciseBn: 'উত্তরাধিকার সূত্রে নারীর অংশের (১:২) বিষয়ে নারীবাদী সমালোচনার জবাবে পুরুষের ওপর থাকা বাধ্যতামূলক আর্থিক ভরণপোষণের (কওয়ামাহ) দায়িত্ব বুঝিয়ে দিন।',
        suggestedQueryForAI: 'ইসলামে উত্তরাধিকার আইন এবং নারীর অধিকার নিয়ে আধুনিক নারীবাদী সংশয়ের সুন্দর ও তথ্যবহুল জবাব কীভাবে দেব?',
        examQuestions: [
          {
            id: 'int-5-1',
            question: 'What revolutionary financial right did Islam grant to women in the 7th century that Western women only gained recently?',
            questionBn: '৭ শতকেই ইসলাম নারীদের কোন অভূতপূর্ব অর্থনৈতিক অধিকার দিয়েছিল যা পশ্চিমা নারীরা মাত্র কিছুদিন আগে পেয়েছে?',
            options: [
              'Absolute independent ownership of property, wealth, and dower (Mahr) without husband or father control',
              'The right to join the military',
              'The right to pay taxes for others',
              'The right to run for president',
            ],
            optionsBn: [
              'স্বামী বা পিতার নিয়ন্ত্রণ ছাড়াই নিজের সম্পত্তি, অর্থ এবং মোহরানার ওপর পূর্ণাঙ্গ ও স্বাধীন মালিকানা',
              'সেনাবাহিনীতে যোগদানের অধিকার',
              'অন্যের ট্যাক্স পরিশোধের অধিকার',
              'রাষ্ট্রপতির নির্বাচন করার অধিকার',
            ],
            correctOptionIndex: 0,
            explanation: 'Under Islamic law, a wife’s money is entirely her own; her husband is legally obligated to provide all housing and food.',
            explanationBn: 'ইসলামে স্ত্রীর নিজের টাকা সম্পূর্ণ তার নিজস্ব, আর স্বামী তার ভরণপোষণ দিতে আইনগতভাবে বাধ্য।',
            dalilRef: 'Surah An-Nisa 4:4, 4:32',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-5-2',
            question: 'How is the male inheritance share (which is sometimes double the female share) balanced in Islamic jurisprudence?',
            questionBn: 'ইসলামী উত্তরাধিকার আইনে পুরুষের অংশ নারীর দ্বিগুণ হওয়ার পেছনে মূল অর্থনৈতিক ভারসাম্য নীতিটি কী?',
            options: [
              'Men bear 100% of the financial obligation to maintain wives, children, and extended family members, whereas women keep their wealth untouched',
              'Men are more intelligent than women',
              'Women are forbidden from buying food',
              'Men pay extra fees to the mosque',
            ],
            optionsBn: [
              'পুরুষদের ওপর স্ত্রী, সন্তান ও পরিবারের শতভাগ ভরণপোষণের আর্থিক দায়িত্ব ন্যস্ত থাকে, অথচ নারীর সম্পদ সম্পূর্ণ তার নিজের কাছে সংরক্ষিত থাকে',
              'পুরুষরা নারীর চেয়ে বেশি বুদ্ধিমান',
              'নারীদের খাবার কেনার অনুমতি নেই',
              'পুরুষদের মসজিদে বেশি ফি দিতে হয়',
            ],
            correctOptionIndex: 0,
            explanation: 'When financial obligations and inheritances are calculated together, women often retain greater net disposable wealth.',
            explanationBn: 'দায়িত্বের হিসাব করলে দেখা যায় নারীর ওপর কোনো আর্থিক চাপ থাকে না, ফলে তার অর্জিত সম্পদ পুরোটাই তার সঞ্চয় থাকে।',
            dalilRef: 'Ahkam al-Quran by Al-Jassas',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
        ],
      },
      6: {
        dayNumber: 6,
        year: 1,
        semester: 1,
        quarter: 1,
        courseCode: 'INT-706',
        facultyId: 'dawah_apologetics',
        title: 'Day 6: Science and Islam — Harmony or Conflict?',
        titleBn: 'দিন ৬: ইসলাম ও আধুনিক বিজ্ঞান — সাংঘর্ষিক নাকি সহযোগিতাপূর্ণ?',
        arabicTitle: 'اليوم السادس: الإسلام والعلم الحديث — توافق لا تعارض',
        learningObjective: 'Examine embryology, expanding universe cosmology, and how Islam catalyzed the Scientific Golden Age while avoiding scientism.',
        learningObjectiveBn: 'ভ্রূণবিদ্যা, মহাবিশ্বের সম্প্রসারণ এবং ইসলামি স্বর্ণযুগে বিজ্ঞানের অভাবনীয় অগ্রগতির ইতিহাস বিশ্লেষণ।',
        coreAyah: 'أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا',
        ayahRef: 'সূরা আল-আন্বিয়া (২১:৩০)',
        coreHadith: 'الْحِكْمَةُ ضَالَّةُ الْمُؤْمِنِ',
        hadithRef: 'জামে তিরমিযী: ২৬৮৭',
        tuitionLecture: `1. The Catalyst of Empirical Science:
Unlike medieval church dogma that suppressed inquiry, Quranic verses repeatedly commanded believers to travel the Earth, observe nature, and investigate empirical origins. This inspired Ibn al-Haytham (optics), Ibn Sina (medicine), and Al-Khwarizmi (algebra).
2. Distinguishing Science from Scientism:
Science is a methodology of observing physical phenomena; scientism is a dogmatic philosophical worldview claiming science is the only source of truth. Islam welcomes science while anchoring morality in revelation.`,
        tuitionLectureBn: `১. অভিজ্ঞলব্ধ বিজ্ঞানের মূল প্রেরণা:
মধ্যযুগে ইউরোপীয় গির্জার বিপরীতে কুরআন বারবার মহাবিশ্ব নিয়ে গবেষণা করতে ও প্রকৃতিতে আল্লাহর নিদর্শন খুঁজতে উৎসাহ দিয়েছে। এরই ফলশ্রুতিতে ইবনুল হাইসাম, ইবনু সিনা ও আল-খোয়ারিজমীর জন্ম হয়েছিল।
২. বিজ্ঞান বনাম বৈজ্ঞানিক বস্তুবাদ (Scientism):
বিজ্ঞান একটি চমৎকার পদ্ধতি, আর বৈজ্ঞানিক বস্তুবাদ একটি ভ্রান্ত দর্শন যা কেবল ল্যাব টেস্টকে সত্যের মাপকাঠি বলে। ইসলাম বিজ্ঞানকে সাদরে গ্রহণ করে।`,
        practicalExercise: 'Explain how the Quranic description of mountains as pegs (Awtad) stabilizing tectonic plates aligns with modern structural geology.',
        practicalExerciseBn: 'পাহাড়কে পেরেকের সাথে তুলনা করার বৈজ্ঞানিক তাৎপর্য (টেকটনিক প্লেট ও ভূতত্ত্ব) আধুনিক বিজ্ঞানের আলোকে বুঝিয়ে দিন।',
        suggestedQueryForAI: 'আল-আন্বিয়া ২১:৩০ আয়াতে মহাবিশ্বের বিগ ব্যাং ও সম্প্রসারণ তত্ত্বের সাথে আধুনিক বিজ্ঞানের সামঞ্জস্য কীভাবে ব্যাখ্যা করব?',
        examQuestions: [
          {
            id: 'int-6-1',
            question: 'What historical role did Islamic civilization play in the birth of modern empirical science?',
            questionBn: 'আধুনিক পরীক্ষামূলক বিজ্ঞানের জন্ম ও বিকাশে ইসলামি সভ্যতা কী ভূমিকা রেখেছিল?',
            options: [
              'Muslim scholars pioneered the scientific method (experimentation, peer review, optics) during Europe’s Dark Ages',
              'Muslim scholars banned all scientific books',
              'They only studied painting',
              'They rejected mathematics',
            ],
            optionsBn: [
              'ইউরোপের অন্ধকার যুগে মুসলিম পন্ডিতগণই বৈজ্ঞানিক পদ্ধতি (পরীক্ষণ, অপটিক্স ও গবেষণা) বিশ্ববাসীকে উপহার দিয়েছিলেন',
              'মুসলিম পন্ডিতগণ সব বিজ্ঞান বই নিষিদ্ধ করেছিলেন',
              'তারা কেবল ছবি আঁকা নিয়ে গবেষণা করতেন',
              'তারা গণিত প্রত্যাখ্যান করেছিলেন',
            ],
            correctOptionIndex: 0,
            explanation: 'Ibn al-Haytham invented the scientific camera obscura and experimental methodology long before Western enlightenment.',
            explanationBn: 'ইবনুল হাইসাম অপটিক্স ও বৈজ্ঞানিক পদ্ধতির জনক হিসেবে কাজ করেছেন।',
            dalilRef: 'The Rise of Early Modern Science by Toby Huff',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-6-2',
            question: 'What is the fundamental difference between "Science" and "Scientism"?',
            questionBn: 'বিজ্ঞান (Science) এবং বৈজ্ঞানিক বস্তুবাদ (Scientism)-এর মধ্যে মৌলিক পার্থক্য কী?',
            options: [
              'Science is an objective tool of empirical study; scientism is a dogmatic philosophy claiming science is the only arbiter of truth',
              'There is zero difference',
              'Scientism is taught in mosques, science is forbidden',
              'Science deals only with ghosts',
            ],
            optionsBn: [
              'বিজ্ঞান হলো পরীক্ষালব্ধ জ্ঞানের পদ্ধতি; আর বৈজ্ঞানিক বস্তুবাদ হলো একটি উগ্র দর্শন যা বিজ্ঞান ছাড়া আর কিছুকে সত্য মানে না',
              'দুটির মাঝে কোনো পার্থক্য নেই',
              'বৈজ্ঞানিক বস্তুবাদ মসজিদে পড়ানো হয়',
              'বিজ্ঞান কেবল ভূত নিয়ে কাজ করে',
            ],
            correctOptionIndex: 0,
            explanation: 'Scientism fails its own test because the statement "only science can prove truth" cannot itself be proven scientifically.',
            explanationBn: 'বৈজ্ঞানিক বস্তুবাদ নিজেই একটি অবৈজ্ঞানিক দাবি, কারণ এই বাক্যটি ল্যাবরেটরিতে প্রমাণ করা যায় না।',
            dalilRef: 'Atheism & Radical Skepticism Critique',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
        ],
      },
      7: {
        dayNumber: 7,
        year: 1,
        semester: 1,
        quarter: 1,
        courseCode: 'INT-707',
        facultyId: 'dawah_apologetics',
        title: 'Day 7: The GORAP Framework & Graduation from the 7-Day Masterclass',
        titleBn: 'দিন ৭: জিওআরএপি (GORAP) ফ্রেমওয়ার্ক ও ৭ দিনের মাস্টারক্লাস সম্পন্ন',
        arabicTitle: 'اليوم السابع: منهجية GORAP الدعوية وتخرج الطالب',
        learningObjective: 'Master the 5-step GORAP street dawah model (Grounding, Opening, Reframing, Appealing to Heart, Proposing Action) and graduate with honors.',
        learningObjectiveBn: 'পাঁচ ধাপের বিখ্যাত জিওআরএপি (GORAP) দাওয়াহ ফ্রেমওয়ার্ক আয়ত্ত করা এবং ৭ দিনের ক্র্যাশ কোর্সের গ্র্যাজুয়েশন সম্পন্ন করা।',
        coreAyah: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ',
        ayahRef: 'সূরা আন-নাহল (১৬:১২৫)',
        coreHadith: 'يَسِّرُوا وَلَا تُعَسِّرُوا وَبَشِّرُوا وَلَا تُنَفِّرُوا',
        hadithRef: 'সহীহ বুখারী: ৬৯',
        tuitionLecture: `1. The GORAP Dawah Methodology:
- G (Grounding): Establishing rapport, mutual respect, and active listening.
- O (Opening): Asking gentle Socratic questions to understand their core objection.
- R (Reframing): Shifting the perspective from emotional prejudice to objective logic.
- A (Appealing to the Heart): Connecting truth to human fitrah (innate spiritual disposition).
- P (Proposing Action): Inviting them gently to read, reflect, or pray.
2. Conclusion of the 7-Day Intensive:
You are now equipped to answer tough doubts with wisdom, patience, and unshakeable confidence.`,
        tuitionLectureBn: `১. জিওআরএপি (GORAP) দাওয়াহ পদ্ধতি:
- G (গ্রাউন্ডিং): সুসম্পর্ক তৈরি ও মনোযোগ দিয়ে কথা শোনা।
- O (ওপেনিং): সক্রেটিক বা প্রশ্নোত্তরের মাধ্যমে মূল সংশয় খুঁজে বের করা।
- R (রিফ্র্রেমিং): মানসিক কুসংস্কার থেকে যুক্তি ও সত্যের আলোয় প্রসঙ্গ আনা।
- A (অ্যাপিলিং টু দ্য হার্ট): মানুষের জন্মগত স্বভাব বা ফিতরাতের সাথে সংযোগ করা।
- P (প্রপোজিং অ্যাকশন): সুন্দরভাবে অধ্যয়ন বা সত্য গ্রহণের আমন্ত্রণ জানানো।
২. ৭ দিনের শর্ট কোর্সের সমাপ্তি:
এখন আপনি যেকোনো কঠিন সংশয়ের মুখোমুখি হলে হিকমাহ ও দৃঢ়তার সাথে তার জবাব দিতে প্রস্তুত।`,
        practicalExercise: 'Conduct a complete mock GORAP conversation with a skeptical colleague regarding the purpose of life and prayer.',
        practicalExerciseBn: 'জীবনের উদ্দেশ্য ও সালাত নিয়ে একজন সংশয়বাদী সহকর্মীর সাথে জিওআরএপি মডেলে সম্পূর্ণ সংলাপের মহড়া দিন।',
        suggestedQueryForAI: 'GORAP ফ্রেমওয়ার্ক ব্যবহার করে একজন নাস্তিক বা অজ্ঞেয়বাদীকে ধাপে ধাপে ইসলামের দাওয়াহ দেওয়ার কৌশল বুঝিয়ে দিন।',
        examQuestions: [
          {
            id: 'int-7-1',
            question: 'What does the letter "R" stand for in the GORAP street dawah framework?',
            questionBn: 'জিওআরএপি (GORAP) দাওয়াহ ফ্রেমওয়ার্কে "R" অক্ষরটি কী নির্দেশ করে?',
            options: [
              'Reframing (shifting the perspective from emotional bias to objective logic)',
              'Running away',
              'Rejecting the person',
              'Reciting poetry',
            ],
            optionsBn: [
              'রিফ্রেমিং (আবেগজনিত কুসংস্কার থেকে দৃষ্টিসিমানা বদলে যুক্তির আলোয় প্রসঙ্গ আনা)',
              'দৌড়ে পালিয়ে যাওয়া',
              'মানুষকে প্রত্যাখ্যান করা',
              'কবিতা আবৃত্তি করা',
            ],
            correctOptionIndex: 0,
            explanation: 'Reframing helps deconstruct false premises without triggering defensive hostility.',
            explanationBn: 'রিফ্রেমিংয়ের মাধ্যমে প্রতিপক্ষের ভুল ধারণাকে সুন্দরভাবে শোধরানো যায় শত্রুতা ছাড়াই।',
            dalilRef: 'GORAP Dawah Handbook',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
          {
            id: 'int-7-2',
            question: 'According to Surah An-Nahl (16:125), what are the three foundational pillars of effective Dawah?',
            questionBn: 'সূরা আন-নাহল ১৬:১২৫ অনুযায়ী কার্যকর দাওয়াহ্ ও তাবলীগের প্রধান তিনটি স্তম্ভ কী?',
            options: [
              'Wisdom (Hikmah), Good Instruction (Maw’izah Hasanah), and debating in the best manner (Jidal bil-lati hiya ahsan)',
              'Force, money, and threats',
              'Silence and isolation',
              'Anger and harsh lectures',
            ],
            optionsBn: [
              'হিকমাহ (প্রজ্ঞা), উত্তম ওয়াজ (সোপদেশ) এবং সর্বোত্তম পন্থায় বিতর্ক বা সংলাপ',
              'জোর-জবরদস্তি, টাকা ও হুমকি',
              'নীরবতা ও একাকীত্ব',
              'রাগ ও কড়া ভাষণ',
            ],
            correctOptionIndex: 0,
            explanation: 'Allah commanded the Prophet ﷺ to invite using wisdom and beautiful exhortation.',
            explanationBn: 'আল্লাহ হিকমাহ ও সুন্দর উপদেশের সাথে দাওয়াত দিতে নির্দেশ দিয়েছেন।',
            dalilRef: 'Surah An-Nahl 16:125',
            faculty: 'dawah_apologetics',
            type: 'multiple_choice',
          },
        ],
      },
    },
  },
];
