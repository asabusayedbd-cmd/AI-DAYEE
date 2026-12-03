import React, { useState } from 'react';
import { GlobalLanguage } from '../types';
import { SUPPORTED_LANGUAGES, getTranslation } from '../utils/i18n';
import {
  X,
  Sparkles,
  Share2,
  HeartHandshake,
  ShieldCheck,
  Globe2,
  BookOpen,
  Scale,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Twitter,
  Send,
} from 'lucide-react';

interface PeaceOfIslamGlobalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt?: (prompt: string) => void;
  onSelectTopicPrompt?: (prompt: string) => void;
  currentLanguage: GlobalLanguage;
  onSelectLanguage?: (lang: GlobalLanguage) => void;
}

interface PeaceCard {
  id: string;
  theme: string;
  arabicAyah: string;
  reference: string;
  translation: string;
  explanation: string;
}

const GLOBAL_PEACE_CARDS: Record<GlobalLanguage, PeaceCard[]> = {
  bn: [
    {
      id: 'sanctity-of-life',
      theme: 'মানবধর্ম ও প্রাণের পবিত্রতা (Sanctity of All Human Life)',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
      reference: 'সূরা আল-মায়িদাহ ৫:৩২',
      translation: '“যে ব্যক্তি কোনো নিরপরাধ মানুষকে হত্যা করল, সে যেন গোটা মানবজাতিকেই হত্যা করল; আর যে একটি প্রাণ বাঁচাল, সে যেন গোটা মানবজাতিকে জীবন দান করল।”',
      explanation: 'ইসলামে প্রতিটি মানুষের জীবনের মূল্য অপরিসীম। জাতি, ধর্ম বা বর্ণ নির্বিশেষে প্রতিটি নিরীহ প্রাণের নিরাপত্তা নিশ্চিত করা ইসলামের মৌলিক বিধান।',
    },
    {
      id: 'universal-brotherhood',
      theme: 'জাতিগত সমতা ও বৈশ্বিক ভ্রাতৃত্ব (Universal Equality)',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ',
      reference: 'সূরা আল-হুজুরাত ৪৯:১৩',
      translation: '“হে মানবজাতি! নিশ্চয় আমি তোমাদের এক পুরুষ ও এক নারী থেকে সৃষ্টি করেছি এবং তোমাদের বিভিন্ন জাতি ও গোত্রে বিভক্ত করেছি যাতে তোমরা একে অপরকে জানতে পারো। আল্লাহর নিকট তোমাদের মধ্যে সর্বাধিক সম্মানিত সেই ব্যক্তি, যে তোমাদের মধ্যে সবচেয়ে বেশি চরিত্রবান ও আল্লাহভীরু।”',
      explanation: 'বিদায় হজের ঐতিহাসিক ভাষণে রাসুলুল্লাহ ﷺ ঘোষণা করেন: “কোনো অনারবের উপর কোনো আরবের শ্রেষ্ঠত্ব নেই, সাদার উপর কালোর কোনো প্রাধান্য নেই—একমাত্র তাকওয়া বা খোদাভীতি ও সৎকর্ম ব্যতীত।”',
    },
    {
      id: 'kindness-to-all',
      theme: 'অমুসলিমদের প্রতি সদ্ব্যবহার ও ইনসাফ (Kindness to Non-Muslims)',
      arabicAyah: 'لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
      reference: 'সূরা আল-মুমতাহিনাহ ৬০:৮',
      translation: '“দ্বীনের ব্যাপারে যারা তোমাদের বিরুদ্ধে যুদ্ধ করেনি এবং তোমাদের মাতৃভূমি থেকে বিতাড়িত করেনি, তাদের সাথে সদয় আচরণ করতে এবং তাদের প্রতি ন্যায়বিচার করতে আল্লাহ তোমাদের নিষেধ করেন না। নিশ্চয় আল্লাহ ন্যায়পরায়ণদের ভালোবাসেন।”',
      explanation: 'ইসলাম অন্য ধর্মাবলম্বীদের সাথে বন্ধুত্বমূলক সহাবস্থান, পারস্পরিক কল্যাণ ও সর্বোত্তম ন্যায়বিচার নিশ্চিত করতে সরাসরি নির্দেশ দেয়।',
    },
    {
      id: 'no-compulsion',
      theme: 'ধর্মের স্বাধীনতার নিশ্চয়তা (Freedom of Conscience)',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ',
      reference: 'সূরা আল-বাক্বারাহ ২:২৫৬',
      translation: '“দ্বীনের ব্যাপারে কোনো জবরদস্তি নেই। সত্য পথ অসত্য পথ থেকে সুস্পষ্টভাবে আলাদা হয়ে গেছে।”',
      explanation: 'ইসলাম কখনও জোরপূর্বক চাপিয়ে দেওয়া বিশ্বাস নয়; বরং এটি বিবেক, যুক্তি ও হৃদয়ের আন্তরিক সমর্পণের মাধ্যমে সত্যকে গ্রহণের শিক্ষা দেয়।',
    },
  ],
  en: [
    {
      id: 'sanctity-of-life',
      theme: 'The Sanctity of Every Human Life',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
      reference: 'Surah Al-Ma’idah (5:32)',
      translation: '“Whoever kills a soul unjustly, it is as if he had slain all mankind; and whoever saves a life, it is as if he had saved all mankind.”',
      explanation: 'In Islam, the preservation of innocent human life is sacred and absolute, regardless of a person’s faith, nationality, race, or background.',
    },
    {
      id: 'universal-brotherhood',
      theme: 'Universal Human Equality & Anti-Racism',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ',
      reference: 'Surah Al-Hujurat (49:13)',
      translation: '“O mankind! We have created you from a male and a female, and made you into nations and tribes that you may know one another. Verily, the most noble of you in the sight of God is the most righteous.”',
      explanation: 'In his Farewell Sermon, Prophet Muhammad ﷺ declared: “An Arab has no superiority over a non-Arab, nor does a white person over a black person, except by piety and good action.”',
    },
    {
      id: 'kindness-to-all',
      theme: 'Justice & Compassion for People of All Faiths',
      arabicAyah: 'لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
      reference: 'Surah Al-Mumtahanah (60:8)',
      translation: '“God does not forbid you from being benevolent and dealing justly with those who have not fought you on account of your faith nor expelled you from your homes. Verily, God loves those who act with justice.”',
      explanation: 'Islam mandates active compassion, neighborly kindness, and rigorous justice toward all fellow human beings in society.',
    },
    {
      id: 'no-compulsion',
      theme: 'Freedom of Conscience & Choice',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ',
      reference: 'Surah Al-Baqarah (2:256)',
      translation: '“There is no compulsion in religion. The right path has become distinct from the wrong path.”',
      explanation: 'Faith cannot be coerced. Islam calls for heartfelt conviction based on reason, intellect, and spiritual contemplation.',
    },
  ],
  ar: [
    {
      id: 'sanctity-of-life',
      theme: 'حرمة النفس البشرية وقدسية الحياة',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
      reference: 'سورة المائدة: ٣٢',
      translation: '«من قتل نفسًا بغير نفس أو فساد في الأرض فكأنما قتل الناس جميعًا، ومن أحياها فكأنما أحيا الناس جميعًا.»',
      explanation: 'الإسلام يرسخ مبدأ صيانة النفس الإنسانية ويجعل الاعتداء على بريء واحد اعتداءً على البشرية جمعاء.',
    },
    {
      id: 'universal-brotherhood',
      theme: 'المساواة الإنسانية ونبذ العنصرية',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
      reference: 'سورة الحجرات: ١٣',
      translation: '«يا أيها الناس إنا خلقناكم من ذكر وأنثى وجعلناكم شعوبًا وقبائل لتعارفوا إن أكرمكم عند الله أتقاكم.»',
      explanation: 'قال النبي ﷺ: «لا فضل لعربي على أعجمي ولا لأبيض على أسود إلا بالتقوى».',
    },
    {
      id: 'kindness-to-all',
      theme: 'البر والقسط مع غير المسلمين',
      arabicAyah: 'لَّا يَنْهَاكُمُ اللَّهُ عَنِ الَّذِينَ لَمْ يُقَاتِلُوكُمْ فِي الدِّينِ وَلَمْ يُخْرِجُوكُم مِّن دِيَارِكُمْ أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ',
      reference: 'سورة الممتحنة: ٨',
      translation: '«لا ينهاكم الله عن الذين لم يقاتلوكم في الدين ولم يخرجوكم من دياركم أن تبروهم وتقسطوا إليهم إن الله يحب المقسطين.»',
      explanation: 'البر هو أعلى درجات الإحسان والصلة، والقسط هو العدل التام مع كافة البشر.',
    },
    {
      id: 'no-compulsion',
      theme: 'حرية الضمير ونفي الإكراه',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ ۖ قَد تَّبَيَّنَ الرُّشْدُ مِنَ الْغَيِّ',
      reference: 'سورة البقرة: ٢٥٦',
      translation: '«لا إكراه في الدين قد تبين الرشد من الغي.»',
      explanation: 'الإسلام يؤسس على القناعة العقلية الصادقة واليقين القلبي دون أي إجبار.',
    },
  ],
  ur: [
    {
      id: 'sanctity-of-life',
      theme: 'انسانی جان کی حرمت اور امن',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا',
      reference: 'سورۃ المائدہ: 32',
      translation: '“جس نے کسی انسان کو ناحق قتل کیا، گویا اس نے پوری انسانیت کو قتل کر دیا؛ اور جس نے ایک جان بچائی، اس نے گویا پوری انسانیت کو زندگی بخشی۔”',
      explanation: 'اسلام ہر بے گناہ انسان کی جان کے تحفظ کو مقدس اور لازمی قرار دیتا ہے۔',
    },
    {
      id: 'universal-brotherhood',
      theme: 'انسانی مساوات اور نسلی امتیاز کا خاتمہ',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
      reference: 'سورۃ الحجرات: 13',
      translation: '“اے لوگو! ہم نے تمہیں ایک مرد اور ایک عورت سے پیدا کیا اور تمہیں قوموں اور قبیلوں میں تقسیم کیا تاکہ تم ایک دوسرے کو پہچانو۔”',
      explanation: 'خطبہ حجتہ الوداع میں رسول اللہ ﷺ نے فرمایا: “کسی عربی کو عجمی پر اور کسی گورے کو کالے پر کوئی فضیلت نہیں سوائے تقویٰ کے۔”',
    },
    {
      id: 'kindness-to-all',
      theme: 'غیر مسلموں کے ساتھ حسن سلوک اور انصاف',
      arabicAyah: 'أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
      reference: 'سورۃ الممتحنہ: 8',
      translation: '“اللہ تمہیں ان لوگوں کے ساتھ حسن سلوک اور انصاف کرنے سے نہیں روکتا جنہوں نے تم سے دین کے معاملے میں جنگ نہیں کی۔”',
      explanation: 'اسلام تمام انسانوں کے ساتھ رواداری، نیکی اور عدل کی تلقین کرتا ہے۔',
    },
    {
      id: 'no-compulsion',
      theme: 'ضمیر کی آزادی',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ',
      reference: 'سورۃ البقرہ: 256',
      translation: '“دین میں کوئی زبردستی نہیں ہے۔”',
      explanation: 'اسلام دلیل، تفکر اور دلی اطمینان کے ذریعے حق کو قبول کرنے کی دعوت دیتا ہے۔',
    },
  ],
  tr: [
    {
      id: 'sanctity-of-life',
      theme: 'İnsan Hayatının Kutsallığı',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا',
      reference: 'Mâide Suresi, 32',
      translation: '“Kim bir canı haksız yere öldürürse, bütün insanları öldürmüş gibi olur; kim de bir canı kurtarırsa, bütün insanları kurtarmış gibi olur.”',
      explanation: 'İslam’da masum her bireyin hayat hakkı mukaddestir ve dokunulmazdır.',
    },
    {
      id: 'universal-brotherhood',
      theme: 'Evrensel İnsan Eşitliği',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
      reference: 'Hucurât Suresi, 13',
      translation: '“Ey insanlar! Doğrusu biz sizi bir erkekle bir dişiden yarattık ve birbirinizle tanışasınız diye sizi milletlere ve kabilelere ayırdık.”',
      explanation: 'Veda Hutbesinde Hz. Muhammed (s.a.v.): “Arabın Arap olmayana, beyazın siyaha takva dışında bir üstünlüğü yoktur” buyurmuştur.',
    },
    {
      id: 'kindness-to-all',
      theme: 'Tüm İnsanlara Adalet ve İyilik',
      arabicAyah: 'أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
      reference: 'Mümtehine Suresi, 8',
      translation: '“Allah, din konusunda sizinle savaşmayan ve sizi yurtlarınızdan çıkarmayan kimselere iyilik etmenizi ve adaletli davranmanızı yasaklamaz.”',
      explanation: 'İslam, barış içinde yaşayan herkesle saygı ve adalet temelli ilişki kurmayı emreder.',
    },
    {
      id: 'no-compulsion',
      theme: 'Dinde Zorlama Yoktur',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ',
      reference: 'Bakara Suresi, 256',
      translation: '“Dinde zorlama yoktur. Doğruluk eğrilikten kesin olarak ayrılmıştır.”',
      explanation: 'İnanç hürriyeti ve hür irade İslam’ın temel ahlaki prensiplerindendir.',
    },
  ],
  id: [
    {
      id: 'sanctity-of-life',
      theme: 'Kesucian Jiwa Manusia',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا',
      reference: 'QS. Al-Ma’idah: 32',
      translation: '“Barangsiapa membunuh seorang manusia tanpa alasan yang benar, maka seakan-akan dia telah membunuh seluruh manusia; dan barangsiapa memelihara kehidupan seorang manusia, maka seakan-akan dia telah memelihara kehidupan seluruh manusia.”',
      explanation: 'Dalam Islam, perlindungan terhadap setiap nyawa yang tidak bersalah adalah mutlak dan suci.',
    },
    {
      id: 'universal-brotherhood',
      theme: 'Persaudaraan dan Kesetaraan Manusia',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
      reference: 'QS. Al-Hujurat: 13',
      translation: '“Wahai manusia! Sungguh, Kami telah menciptakan kamu dari seorang laki-laki dan perempuan, kemudian Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal.”',
      explanation: 'Nabi Muhammad ﷺ menegaskan bahwa tidak ada keunggulan seorang Arab atas non-Arab kecuali karena ketakwaannya.',
    },
    {
      id: 'kindness-to-all',
      theme: 'Keadilan dan Kasih Sayang Antar Sesama',
      arabicAyah: 'أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
      reference: 'QS. Al-Mumtahanah: 8',
      translation: '“Allah tidak melarang kamu berbuat baik dan berlaku adil terhadap orang-orang yang tidak memerangimu dalam urusan agama.”',
      explanation: 'Islam memerintahkan kebaikan dan keadilan tanpa pandang bulu kepada seluruh umat manusia.',
    },
    {
      id: 'no-compulsion',
      theme: 'Kebebasan Beragama & Keyakinan',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ',
      reference: 'QS. Al-Baqarah: 256',
      translation: '“Tidak ada paksaan dalam (menganut) agama (Islam); sungguh telah jelas jalan yang benar dari jalan yang sesat.”',
      explanation: 'Iman dalam Islam lahir dari keyakinan hati dan akal sehat, bukan paksaan.',
    },
  ],
  es: [
    {
      id: 'sanctity-of-life',
      theme: 'La Santidad de Toda Vida Humana',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا',
      reference: 'Corán (5:32)',
      translation: '“Quien mata a una persona inocente es como si hubiese matado a toda la humanidad, y quien salva una vida es como si hubiese salvado a toda la humanidad.”',
      explanation: 'En el Islam, la preservación de la vida inocente es un mandato sagrado e inviolable.',
    },
    {
      id: 'universal-brotherhood',
      theme: 'Igualdad Universal y Antirracismo',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
      reference: 'Corán (49:13)',
      translation: '“¡Oh, humanos! Os hemos creado a partir de un hombre y una mujer, y os hemos constituido en pueblos y tribus para que os conozcáis unos a otros.”',
      explanation: 'El Profeta Muhammad ﷺ declaró: “Ningún árabe es superior a un no árabe, ni un blanco a un negro, excepto por la rectitud moral y la piedad.”',
    },
    {
      id: 'kindness-to-all',
      theme: 'Justicia y Benevolencia con Todas las Personas',
      arabicAyah: 'أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
      reference: 'Corán (60:8)',
      translation: '“Dios no os prohíbe que seáis benévolos y equitativos con quienes no os han combatido a causa de la religión.”',
      explanation: 'El Islam ordena el respeto y la justicia activa hacia todos los seres humanos en sociedad.',
    },
    {
      id: 'no-compulsion',
      theme: 'Libertad de Conciencia',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ',
      reference: 'Corán (2:256)',
      translation: '“No hay coacción en la religión. El camino recto se ha distinguido claramente del extravío.”',
      explanation: 'La fe sincera requiere reflexión libre y convicción interior sincera.',
    },
  ],
  fr: [
    {
      id: 'sanctity-of-life',
      theme: 'La Sainteté de Toute Vie Humaine',
      arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا',
      reference: 'Coran (5:32)',
      translation: '« Quiconque tuerait une personne non coupable, c’est comme s’il avait tué tous les hommes. Et quiconque lui fait don de la vie, c’est comme s’il faisait don de la vie à tous les hommes. »',
      explanation: 'En Islam, la vie humaine innocente est sacrée et inviolable, quelles que soient les origines ou croyances.',
    },
    {
      id: 'universal-brotherhood',
      theme: 'Égalité Universelle & Fraternité Humaine',
      arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا',
      reference: 'Coran (49:13)',
      translation: '« Ô hommes ! Nous vous avons créés d’un mâle et d’une femelle, et Nous avons fait de vous des nations et des tribus, pour que vous vous entre-connaissiez. »',
      explanation: 'Le Prophète Muhammad ﷺ a affirmé : « L’Arabe n’a aucun mérite sur le non-Arabe, ni le blanc sur le noir, si ce n’est par la piété. »',
    },
    {
      id: 'kindness-to-all',
      theme: 'Bienveillance et Justice Envers Tous',
      arabicAyah: 'أَن تَبَرُّوهُمْ وَتُقْسِطُوا إِلَيْهِمْ ۚ إِنَّ اللَّهَ يُحِبُّ الْمُقْسِطِينَ',
      reference: 'Coran (60:8)',
      translation: '« Allah ne vous défend pas d’être bienfaisants et équitables envers ceux qui ne vous ont pas combattus pour la religion. »',
      explanation: 'L’Islam enjoint l’éthique de la justice et de la bienveillance universelle envers autrui.',
    },
    {
      id: 'no-compulsion',
      theme: 'Liberté de Conscience',
      arabicAyah: 'لَا إِكْرَاهَ فِي الدِّينِ',
      reference: 'Coran (2:256)',
      translation: '« Nulle contrainte en religion ! Car le bon chemin s’est distingué de l’égarement. »',
      explanation: 'La foi authentique repose sur l’adhésion libre du cœur et de la raison.',
    },
  ],
};

export function PeaceOfIslamGlobalModal({
  isOpen,
  onClose,
  onSelectPrompt,
  onSelectTopicPrompt,
  currentLanguage,
  onSelectLanguage,
}: PeaceOfIslamGlobalModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedTab, setSelectedTab] = useState<'cards' | 'misconceptions' | 'invite'>('cards');

  if (!isOpen) return null;

  const triggerPrompt = (prompt: string) => {
    if (onSelectPrompt) {
      onSelectPrompt(prompt);
    } else if (onSelectTopicPrompt) {
      onSelectTopicPrompt(prompt);
    }
  };

  const cards = GLOBAL_PEACE_CARDS[currentLanguage] || GLOBAL_PEACE_CARDS.en;

  const handleCopyCard = (card: PeaceCard) => {
    const textToCopy = `🕊️ [Peace of Islam / ইসলামের শান্তির বার্তা]:\n${card.theme}\n\n${card.arabicAyah}\n— ${card.reference}\n\n"${card.translation}"\n\n💡 ${card.explanation}\n\n📖 Explore & Learn Islam at: ${window.location.href}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(card.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleShareCard = async (card: PeaceCard) => {
    const shareData = {
      title: `${card.theme} - The Peace of Islam`,
      text: `${card.arabicAyah}\n— ${card.reference}\n"${card.translation}"\n\n${card.explanation}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // user cancelled or fallback
      }
    } else {
      handleCopyCard(card);
    }
  };

  const getWhatsAppShareUrl = (card: PeaceCard) => {
    const text = encodeURIComponent(
      `🕊️ *${card.theme}*\n\n${card.arabicAyah}\n_${card.reference}_\n\n"${card.translation}"\n\n💡 ${card.explanation}\n\n🔗 ${window.location.href}`
    );
    return `https://api.whatsapp.com/send?text=${text}`;
  };

  const getTwitterShareUrl = (card: PeaceCard) => {
    const text = encodeURIComponent(
      `🕊️ ${card.theme}\n\n"${card.translation}"\n— ${card.reference}\n\n#Islam #Peace #TruthOfIslam`
    );
    return `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(window.location.href)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#FFFFFF] border border-[#E0D5BF] rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-[#2D2A24]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#14342B] via-[#1C463A] to-[#14342B] text-[#FAF7F0] flex items-center justify-between border-b border-[#285A4B]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#E6D4B8]/15 border border-[#E6D4B8]/30 flex items-center justify-center text-[#E6D4B8]">
              <Globe2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold font-serif tracking-tight text-[#FAF7F0]">
                  {currentLanguage === 'bn'
                    ? 'ইসলামের বিশ্বশান্তির বার্তা ও সত্যের আলো'
                    : currentLanguage === 'ar'
                    ? 'رسالة السلام العالمية ونور الإسلام'
                    : 'The Universal Peace of Islam'}
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#855D28]/40 border border-[#E0C9A6]/40 text-[#E6D4B8] text-[10px] font-semibold">
                  Global Outreach
                </span>
              </div>
              <p className="text-xs text-[#D5CEBE] mt-0.5">
                {currentLanguage === 'bn'
                  ? 'শান্তি (সালাম), দয়া (রহম), ন্যায়বিচার ও ভ্রাতৃত্বের চিরন্তন শিক্ষা'
                  : 'Spreading the message of peace, justice, human dignity, and mutual respect'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-[#FAF7F0] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Language Selector Pills */}
        {onSelectLanguage && (
          <div className="bg-[#102B23] px-6 py-2 border-b border-[#204E40] flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] text-[#A8BEB4] font-medium shrink-0 flex items-center gap-1">
              <Globe2 className="w-3 h-3 text-[#D8C7A5]" />
              ভাষা / Language:
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {SUPPORTED_LANGUAGES.map((langItem) => {
                const isSelected = currentLanguage === langItem.code;
                return (
                  <button
                    key={langItem.code}
                    onClick={() => onSelectLanguage(langItem.code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-[#E6D4B8] text-[#14342B] shadow-xs'
                        : 'bg-white/10 text-[#DFD7C8] hover:bg-white/20'
                    }`}
                  >
                    <span>{langItem.flag}</span>
                    <span>{langItem.nativeName}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E8DFC8] bg-[#FAF7F2] px-6 pt-3 gap-2">
          <button
            onClick={() => setSelectedTab('cards')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-xl transition-colors cursor-pointer border-t border-x ${
              selectedTab === 'cards'
                ? 'bg-white text-[#14342B] border-[#E8DFC8] border-b-transparent shadow-xs'
                : 'text-[#6B6353] hover:text-[#14342B] border-transparent'
            }`}
          >
            {currentLanguage === 'bn' ? '🕊️ শান্তির বাণী ও শেয়ার কার্ড' : '🕊️ Peace Cards & Share'}
          </button>
          <button
            onClick={() => setSelectedTab('misconceptions')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-xl transition-colors cursor-pointer border-t border-x ${
              selectedTab === 'misconceptions'
                ? 'bg-white text-[#14342B] border-[#E8DFC8] border-b-transparent shadow-xs'
                : 'text-[#6B6353] hover:text-[#14342B] border-transparent'
            }`}
          >
            {currentLanguage === 'bn' ? '🛡️ বিভ্রান্তি নিরসন ও বাস্তবতা' : '🛡️ Global Misconceptions Cleared'}
          </button>
          <button
            onClick={() => setSelectedTab('invite')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-xl transition-colors cursor-pointer border-t border-x ${
              selectedTab === 'invite'
                ? 'bg-white text-[#14342B] border-[#E8DFC8] border-b-transparent shadow-xs'
                : 'text-[#6B6353] hover:text-[#14342B] border-transparent'
            }`}
          >
            {currentLanguage === 'bn' ? '✨ সত্যের সন্ধান ও ইসলামে স্বাগতম' : '✨ Embrace Islam & Guidance'}
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#FCFAF7]">
          {selectedTab === 'cards' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F4EDE0] border border-[#DFD3BA] text-xs text-[#524B3C] leading-relaxed flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <HeartHandshake className="w-5 h-5 text-[#855D28] shrink-0" />
                  <span>
                    {currentLanguage === 'bn'
                      ? 'নিচের কার্ডগুলো ইন্টারনেটে সামাজিক মাধ্যমে (WhatsApp, X, Facebook) এক ক্লিকে শেয়ার করে বিশ্বব্যাপী ইসলামের শান্তির বার্তা ছড়িয়ে দিন।'
                      : 'Share these verified peace cards directly to WhatsApp, X (Twitter), or copy them with full Arabic references to spread the peace of Islam.'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {cards.map((card) => (
                  <div
                    key={card.id}
                    className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6DDCA] shadow-xs hover:border-[#BFD5C6] transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-[#EFE8DA] pb-2.5">
                      <span className="font-serif font-bold text-sm text-[#14342B] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#855D28]" />
                        {card.theme}
                      </span>
                      <span className="text-[11px] font-mono text-[#8C826E] bg-[#F5EFE4] px-2.5 py-0.5 rounded-full">
                        {card.reference}
                      </span>
                    </div>

                    <div className="font-arabic text-right text-base sm:text-lg text-[#183B2B] leading-loose">
                      {card.arabicAyah}
                    </div>

                    <p className="text-xs sm:text-sm text-[#3E382E] italic font-serif leading-relaxed bg-[#FAF6EE] p-3 rounded-xl border border-[#EFE7D8]">
                      &ldquo;{card.translation}&rdquo;
                    </p>

                    <p className="text-xs text-[#5D5545] leading-relaxed">
                      {card.explanation}
                    </p>

                    {/* Action Bar for each card */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F0EAE0]">
                      <button
                        type="button"
                        onClick={() => {
                          triggerPrompt(
                            `[🕊️ ইসলামের বিশ্বশান্তির শিক্ষা]: "${card.theme}" সম্পর্কে কুরআন ও সুন্নাহর আলোকে বিস্তারিত প্রামাণিক বিশ্লেষণ উপস্থাপন করুন।`
                          );
                          onClose();
                        }}
                        className="text-xs text-[#14342B] hover:underline font-semibold cursor-pointer"
                      >
                        {currentLanguage === 'bn' ? 'বিস্তারিত আলোচনা দেখুন →' : 'Explore Detailed Inquiry →'}
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyCard(card)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF6EF] hover:bg-[#EFE8DC] border border-[#DED5C3] text-xs text-[#4A4233] font-medium transition-colors cursor-pointer"
                        >
                          {copiedId === card.id ? (
                            <>
                              <Check className="w-3 h-3 text-[#1E6942]" />
                              <span className="text-[#1E6942]">কপি হয়েছে</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>কপি</span>
                            </>
                          )}
                        </button>
                        <a
                          href={getWhatsAppShareUrl(card)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-xs text-[#128C7E] font-medium transition-colors cursor-pointer"
                          title="Share on WhatsApp"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={getTwitterShareUrl(card)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1DA1F2]/10 hover:bg-[#1DA1F2]/20 border border-[#1DA1F2]/30 text-xs text-[#0C85D0] font-medium transition-colors cursor-pointer"
                          title="Share on X"
                        >
                          <Twitter className="w-3 h-3" />
                          <span>X</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleShareCard(card)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#14342B] hover:bg-[#1E4D3F] text-[#FAF7F0] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                        >
                          <Share2 className="w-3 h-3 text-[#E0C9A6]" />
                          <span>শেয়ার</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'misconceptions' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E2D8C3] shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[#14342B]">
                  <ShieldCheck className="w-4 h-4 text-[#855D28]" />
                  <span>ইসলাম ও উগ্রপন্থা: বাস্তবতা বনাম ভুল ধারণা</span>
                </div>
                <p className="text-xs text-[#4E4738] leading-relaxed">
                  রাসুলুল্লাহ ﷺ ১৪০০ বছর আগেই চরমপন্থা ও উগ্রপন্থার বিরুদ্ধে কঠোর সতর্কবার্তা দিয়েছেন:
                  <strong className="block text-[#183B2B] mt-1 font-serif">
                    “তোমরা দ্বীনের মধ্যে বাড়াবাড়ি ও চরমপন্থা থেকে সাবধান থাকো; কারণ তোমাদের পূর্ববর্তীরা দ্বীনের ব্যাপারে চরমপন্থার কারণেই ধ্বংস হয়ে গেছে।” (সুনান আন-নাসায়ী ৩০৫৭)
                  </strong>
                </p>
                <div className="bg-[#FAF6EE] p-3 rounded-xl border border-[#E9E0D0] text-xs space-y-1.5">
                  <div className="flex items-start gap-2">
                    <span className="text-[#855D28] font-bold">১. ওয়াসাতীয়্যাহ্ (মধ্যপন্থা):</span>
                    <span className="text-[#3E382C]">ইসলাম কোনো প্রান্তিকতা বা হিংস্রতা সমর্থন করে না; এটি জ্ঞান, প্রজ্ঞা ও মধ্যপন্থার পথ।</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#855D28] font-bold">২. নারী অধিকারের সূচনা:</span>
                    <span className="text-[#3E382C]">ইসলাম নারীকে ১৪০০ বছর পূর্বে উত্তরাধিকার, সম্পত্তির পূর্ণ মালিকানা, শিক্ষা ও সম্মান দিয়েছে।</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-[#855D28] font-bold">৩. যুদ্ধাবস্থায় মানবিকতা:</span>
                    <span className="text-[#3E382C]">ইসলামে নারী, শিশু, পুরোহিত, বৃদ্ধ এবং গাছপালা বা ফসল ধ্বংস করা কঠোরভাবে নিষিদ্ধ।</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#E8F1EC] border border-[#BCD4C4] text-xs text-[#183B2B] flex items-center justify-between">
                <span>এই বিষয়ে আরও গভীরভাবে অ্যাকাডেমিক প্রমাণ ও রেফারেন্স জানতে চান?</span>
                <button
                  onClick={() => {
                    triggerPrompt(
                      'ইসলাম কি আসলেই শান্তির ধর্ম? উগ্রপন্থা ও সন্ত্রাসের বিরুদ্ধে ইসলামের অবস্থান ও ৪ মাজহাবের সিদ্ধান্ত দলীলসহ বুঝিয়ে বলুন।'
                    );
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#14342B] text-[#FAF7F0] font-semibold text-xs hover:bg-[#1E4D3F] transition-colors cursor-pointer"
                >
                  প্রশ্ন করুন →
                </button>
              </div>
            </div>
          )}

          {selectedTab === 'invite' && (
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#14342B] to-[#1C463A] text-[#FAF7F0] space-y-4 text-center">
                <Sparkles className="w-8 h-8 text-[#E6D4B8] mx-auto" />
                <h4 className="text-lg font-serif font-bold text-[#FAF7F0]">
                  সত্যের সন্ধানে ইসলামে স্বাগতম (Discovering the Truth)
                </h4>
                <p className="text-xs text-[#DFD7C8] max-w-lg mx-auto leading-relaxed">
                  ইসলাম হলো এক অদ্বিতীয় স্রষ্টার কাছে জীবনের পূর্ণ সমর্পণ, যা মানুষকে মানসিক প্রশান্তি (সাকীনাহ), জীবনের সঠিক লক্ষ্য ও আখেরাতের মুক্তি দান করে।
                </p>

                <div className="bg-white/10 p-4 rounded-xl border border-white/20 text-left space-y-2 text-xs">
                  <div className="font-semibold text-[#E6D4B8]">শাহাদাহ বা সাক্ষ্যবাণী:</div>
                  <div className="font-arabic text-base text-right leading-loose">
                    أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ ٱللَّٰهِ
                  </div>
                  <div className="italic text-[#EAE2D2]">
                    “আমি সাক্ষ্য দিচ্ছি যে, আল্লাহ ব্যতীত কোনো উপাস্য নেই; এবং আমি আরও সাক্ষ্য দিচ্ছি যে, মুহাম্মদ ﷺ আল্লাহর বান্দা ও রাসুল।”
                  </div>
                </div>

                <button
                  onClick={() => {
                    triggerPrompt(
                      'আমি ইসলাম সম্পর্কে আগ্রহী এবং সত্য অনুসন্ধান করছি। একজন নতুন মানুষ হিসেবে ইসলাম গ্রহণের প্রক্রিয়া, মূল বিশ্বাস ও প্রথম পদক্ষেপগুলো কী কী?'
                    );
                    onClose();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#E6D4B8] text-[#14342B] font-bold text-xs hover:bg-[#FAF4E6] transition-colors shadow-sm cursor-pointer"
                >
                  ইসলাম গ্রহণের ধাপ ও পূর্ণ পথনির্দেশনা জানুন →
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F5EFE4] border-t border-[#E5DEC9] flex items-center justify-between text-xs text-[#6B6353]">
          <span className="flex items-center gap-1.5">
            <Globe2 className="w-4 h-4 text-[#14342B]" />
            <span>Spreading Peace &amp; Universal Wisdom Worldwide</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#D5CCBA] text-[#332F27] hover:bg-[#EFE8DA] font-semibold transition-colors cursor-pointer"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
