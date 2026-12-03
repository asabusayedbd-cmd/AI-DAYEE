import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  X,
  Play,
  Pause,
  RotateCcw,
  Send,
  Lightbulb,
  Radio,
  CheckCircle2,
  Scale,
  Atom,
  Heart,
  Globe2,
  Loader2,
  Headphones,
  UserCheck,
  Flame,
  AudioWaveform as WaveformIcon,
} from 'lucide-react';
import { AppDivision, GlobalLanguage } from '../types';
import { SUPPORTED_LANGUAGES, getTranslation } from '../utils/i18n';
import {
  DAEE_VOICE_PROFILES,
  DaeeVoiceOption,
  playRealisticDaeeAudio,
  stopCurrentAudio,
} from '../utils/audioPlayer';

interface LiveVoiceDawahModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (text: string, isSimpleMode?: boolean) => void;
  initialTopic?: string;
  activeDivision: AppDivision;
  isGenerating?: boolean;
  lastAssistantResponse?: string;
  currentLanguage?: GlobalLanguage;
  onSelectLanguage?: (lang: GlobalLanguage) => void;
}

interface DawahScenario {
  id: string;
  category: 'atheist' | 'hindu' | 'christian' | 'science' | 'general';
  title: string;
  badge: string;
  prompt: string;
  explanationHint: string;
}

const MULTILINGUAL_SCENARIOS: Record<GlobalLanguage, DawahScenario[]> = {
  bn: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: 'স্রষ্টাকে দেখা যায় না কেন?',
      badge: 'নাস্তিকতা ও যুক্তি',
      prompt: 'সৃষ্টিকর্তাকে যদি চর্মচক্ষে দেখা না যায়, তবে আমরা কীভাবে নিশ্চিত হতে পারি যে একজন মহান স্রষ্টা আছেন? সহজ লজিক দিয়ে বুঝিয়ে বলুন।',
      explanationHint: 'মোবাইল/সফটওয়্যার প্রোগ্রামার অ্যানালজি ও কার্যকারণ সূত্র',
    },
    {
      id: 'tawheed-logic',
      category: 'hindu',
      title: 'একাধিক ঈশ্বর কেন অসম্ভব?',
      badge: 'একেশ্বরবাদ বনাম বহুদেববাদ',
      prompt: 'জগতে এতো ঈশ্বর বা অবতার না হয়ে কেন একমাত্র অদ্বিতীয় নিরাকার ঈশ্বরই সত্য? একাধিক ঈশ্বর থাকলে কী হতো?',
      explanationHint: 'এক দেশে এক সার্বভৌম রাষ্ট্রপ্রধান ও মহাজাগতিক সুশৃঙ্খলা যুক্তি',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: 'যিশু/ঈসা (আ.) কে ছিলেন?',
      badge: 'ইসলাম ও খ্রিস্টধর্ম',
      prompt: 'খ্রিস্টধর্মে যিশুকে ঈশ্বরের পুত্র বা ত্রিত্ব বলা হয়, কিন্তু ইসলামে তাঁকে সম্মানিত নবী ও রসূল বলা হয়। এই পার্থক্যের যৌক্তিক ভিত্তি কী?',
      explanationHint: 'স্রষ্টার অবিনশ্বর পরম সত্তা ও পাপ মোচনে রক্ত বলিদানের অমীমাংসিত বৈপরীত্য',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: 'জগতে এতো দুঃখ-কষ্ট কেন?',
      badge: 'মানবীয় কষ্ট ও পরীক্ষা',
      prompt: 'স্রষ্টা যদি দয়ালু হন, তবে দুনিয়াতে এতো রোগ-শোক ও নিষ্পাপ শিশুর কষ্ট কেন? সহজ বাস্তব উদাহরণ দিয়ে বুঝিয়ে বলুন।',
      explanationHint: 'পরীক্ষাকেন্দ্রের রূপক ও আখেরাতের অনন্ত সুবিচার',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'মহাবিশ্বের উৎপত্তি ও কুরআন',
      badge: 'বিজ্ঞান ও সত্যের প্রমাণ',
      prompt: 'আধুনিক বিজ্ঞানের বিগ ব্যাং ও মহাবিশ্ব সম্প্রসারণের সাথে কুরআনের আয়াতের কী বিস্ময়কর মিল রয়েছে? সহজ ভাষায় বলুন।',
      explanationHint: 'সূরা আম্বিয়া (২১:৩০) ও সূরা যারিয়াত (৫১:৪৭)-এর বৈজ্ঞানিক সমন্বয়',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: 'সহজ কথায় ইসলামের মূল বার্তা কী?',
      badge: 'সহজ ইসলাম পরিচিতি',
      prompt: 'কোনো অমুসলিম বা নতুন অনুসন্ধানকারীকে মাত্র ২ মিনিটে ইসলামের মূল বার্তা ও সৌন্দর্য সহজ ভাষায় কীভাবে বোঝাবেন?',
      explanationHint: 'স্রষ্টার সাথে সরাসরি সংযোগ, আত্মিক শান্তি ও মানবীয় ন্যায়বিচার',
    },
  ],
  en: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: 'Why Can’t We Physically See God?',
      badge: 'Atheism & Reason',
      prompt: 'If we cannot physically see the Creator with our biological eyes, how can we be rationally certain that God exists? Explain with simple daily logic.',
      explanationHint: 'Software/Programmer analogy & the foundational Law of Causality',
    },
    {
      id: 'tawheed-logic',
      category: 'hindu',
      title: 'Why Multiple Gods Are Logically Impossible',
      badge: 'Pure Monotheism',
      prompt: 'Why must the Creator be strictly One and Uncreated, rather than multiple deities or avatars? What would logically happen if there were many gods?',
      explanationHint: 'Single Sovereign principle & cosmic harmony (Surah Al-Anbiya 21:22)',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: 'Who Was Jesus in Islam?',
      badge: 'Inter-faith Dialogue',
      prompt: 'Christianity often refers to Jesus as the Son of God, whereas Islam honors him as a noble Prophet and Messenger. What is the logical and spiritual basis for this distinction?',
      explanationHint: 'The transcendence of the Creator vs the creature, and pure monotheism',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: 'Why Does Suffering Exist in the World?',
      badge: 'Problem of Pain',
      prompt: 'If God is All-Merciful, why is there disease, tragedy, and innocent suffering in this world? Explain with a relatable real-world metaphor.',
      explanationHint: 'The testing room metaphor and eternal cosmic justice in the Hereafter',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'Cosmic Expansion & The Quran',
      badge: 'Science & Revelation',
      prompt: 'How do the Quranic descriptions of cosmic expansion and the initial singularity align with modern cosmological discoveries in simple language?',
      explanationHint: 'Surah 21:30 (initial oneness) & Surah 51:47 (expanding universe)',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: 'The Core Essence of Islam in 2 Minutes',
      badge: 'Intro to Islam',
      prompt: 'How would you explain the fundamental beauty, peace, and purpose of Islam to a sincere seeker in just two minutes?',
      explanationHint: 'Direct connection to the Creator without intermediaries, inner peace & justice',
    },
  ],
  ar: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: 'لماذا لا نرى الخالق بأعيننا؟',
      badge: 'العقل والإيمان',
      prompt: 'إذا كنا لا نرى الخالق بأعيننا، فكيف نتيقن عقلياً من وجوده؟ اشرح بأسلوب منطقي ومبسط.',
      explanationHint: 'قانون السببية ونظام البرمجة الكوني',
    },
    {
      id: 'tawheed-logic',
      category: 'general',
      title: 'لماذا يستحيل تعدد الآلهة؟',
      badge: 'برهان التوحيد',
      prompt: 'لماذا لا يمكن أن يكون للكون إلا إله واحد مطلق؟ ماذا كان سيحدث لو تعددت الآلهة؟',
      explanationHint: 'برهان التمانع والتناسق الكوني البديع',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: 'مكانة المسيح عيسى عليه السلام في الإسلام',
      badge: 'حوار الأديان',
      prompt: 'كيف يكرم الإسلام نبي الله عيسى عليه السلام، وما هو الأساس العقلي للتوحيد الخالص؟',
      explanationHint: 'تنزيه الخالق ورفعة مقام النبوة',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: 'حكمة الابتلاء والآلام في الحياة',
      badge: 'الحكمة الإلهية',
      prompt: 'إذا كان الله رحيماً، فلماذا يوجد الألم والابتلاء في الدنيا؟ وضح بمثال من الواقع.',
      explanationHint: 'دار الامتحان والعدل الأخروي المطلق',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'نشأة الكون والإعجاز القرآني',
      badge: 'العلم والقرآن',
      prompt: 'كيف تتوافق آيات القرآن عن تمدد الكون ونشأته مع الاكتشافات العلمية المعاصرة؟',
      explanationHint: 'آيات سورة الأنبياء والذاريات',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: 'رسالة الإسلام في دقيقتين',
      badge: 'جوهر الإسلام',
      prompt: 'كيف تلخص جوهر الإسلام وسلامه لباحث عن الحقيقة في دقيقتين بأسلوب مؤثر؟',
      explanationHint: 'العبودية المباشرة للخالق وسلام النفس',
    },
  ],
  ur: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: 'خالق کو دیکھے بغیر یقین کیسے کریں؟',
      badge: 'الحاد اور شکوک',
      prompt: 'اگر خدا نظر نہیں آتا تو ہم عقلی طور پر کیسے یقین کر سکتے ہیں کہ ایک عظیم خالق موجود ہے؟ آسان مثالوں سے سمجھائیں۔',
      explanationHint: 'نظامِ کائنات اور علت و معلول کا قانون',
    },
    {
      id: 'tawheed-logic',
      category: 'hindu',
      title: 'ایک ہی خدا کیوں؟',
      badge: 'توحید بمقابلہ شرک',
      prompt: 'کائنات کا خالق صرف ایک ہی کیوں ہو سکتا ہے؟ اگر زیادہ خدا ہوتے تو کیا ہوتا؟',
      explanationHint: 'کائناتی نظم و ضبط اور وحدانیت کی دلیل',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: 'حضرت عیسیٰ (علیہ السلام) کا مقام',
      badge: 'تقابلِ ادیان',
      prompt: 'اسلام میں حضرت عیسیٰ (علیہ السلام) کی کیا حیثیت ہے اور عیسائیت کے عقیدۂ تثلیث کا عقلی جائزہ کیا ہے؟',
      explanationHint: 'خدا کی بے نیازی اور نبی کا برگزیدہ مقام',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: 'دنیا میں دکھ اور بیماریاں کیوں ہیں؟',
      badge: 'امتحان اور صبر',
      prompt: 'اگر خدا رحیم ہے تو دنیا میں مصائب اور تکالیف کیوں ہیں؟ آسان مثال سے سمجھائیں۔',
      explanationHint: 'امتحان گاہ کی مثال اور آخرت کا ابدی انصاف',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'تخلیقِ کائنات اور قرآن',
      badge: 'سائنس اور عقل',
      prompt: 'کائنات کی وسعت اور تخلیق کے متعلق قرآنی آیات کی سائنسی وضاحت آسان زبان میں کیجیے۔',
      explanationHint: 'سورۃ الانبیاء اور سورۃ الذاریات کی آیات',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: 'اسلام کا بنیادی پیغام ۲ منٹ میں',
      badge: 'تعارفِ اسلام',
      prompt: 'کسی غیر مسلم یا متلاشیِ حق کو ۲ منٹ میں اسلام کا حسن اور امن کیسے سمجھائیں؟',
      explanationHint: 'براہ راست تعلق، قلبی سکون اور اعلیٰ اخلاق',
    },
  ],
  tr: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: 'Gözle Göremediğimiz Yaratıcıya Nasıl İnanırız?',
      badge: 'Ateizm & Şüphecilik',
      prompt: 'Yaratıcıyı gözlerimizle göremiyorsak, O’nun varlığından aklen nasıl emin olabiliriz? Günlük hayat örnekleriyle açıklayın.',
      explanationHint: 'Yazılım/Programcı benzetmesi ve nedensellik ilkesi',
    },
    {
      id: 'tawheed-logic',
      category: 'general',
      title: 'Neden Tek Bir Yaratıcı?',
      badge: 'Tevhid Mantığı',
      prompt: 'Evrende birden fazla tanrı olması neden imkansızdır? Tek yaratıcı inancının akli temeli nedir?',
      explanationHint: 'Evrendeki kusursuz ahenk ve düzen',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: 'İslam’da Hz. İsa’nın Konumu',
      badge: 'Dinler Diyaloğu',
      prompt: 'Hristiyanlıktaki teslis inancına karşılık İslam’ın Hz. İsa’ya peygamber olarak verdiği değerin akli temelleri nelerdir?',
      explanationHint: 'Yaratıcının aşkınlığı ve elçilik vazifesi',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: 'Dünyadaki Kötülük ve Acıların Hikmeti Nedir?',
      badge: 'İmtihan Sırrı',
      prompt: 'Tanrı merhametliyse dünyada neden acı, hastalık ve adaletsizlikler var? Basit bir analojiyle anlatın.',
      explanationHint: 'İmtihan salonu benzetmesi ve ebedi ahiret adaleti',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'Kainatın Yaratılışı ve Kuran',
      badge: 'Bilim ve Kuran',
      prompt: 'Kuran’daki evrenin genişlemesi ve yaratılışıyla ilgili ayetlerin modern bilimle uyumu nasıldır?',
      explanationHint: 'Enbiya 30 ve Zariyat 47 ayetleri',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: '2 Dakikada İslam’ın Özü',
      badge: 'İslam’a Davet',
      prompt: 'Hakikati arayan birine 2 dakikada İslam’ın barış ve tevhid mesajını nasıl özetlersiniz?',
      explanationHint: 'Aracısız kulluk, vicdan huzuru ve adalet',
    },
  ],
  id: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: 'Mengapa Kita Tidak Bisa Melihat Tuhan?',
      badge: 'Ateisme & Keraguan',
      prompt: 'Jika kita tidak bisa melihat Sang Pencipta secara fisik, bagaimana kita bisa yakin secara rasional bahwa Tuhan itu ada? Jelaskan dengan analogi sederhana.',
      explanationHint: 'Analogi programer/software dan hukum sebab-akibat',
    },
    {
      id: 'tawheed-logic',
      category: 'general',
      title: 'Mengapa Hanya Ada Satu Tuhan?',
      badge: 'Logika Tauhid',
      prompt: 'Mengapa alam semesta ini hanya mungkin diatur oleh Satu Tuhan yang Maha Esa? Apa yang terjadi jika ada banyak tuhan?',
      explanationHint: 'Keteraturan kosmik dan prinsip satu kepemimpinan',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: 'Siapakah Nabi Isa (Yesus) dalam Islam?',
      badge: 'Dialog Agama',
      prompt: 'Bagaimana Islam memandang dan memuliakan Nabi Isa AS sebagai rasul agung, dan apa dasar rasional pandangan tauhid?',
      explanationHint: 'Kemurnian sifat ketuhanan dan kehormatan para nabi',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: 'Mengapa Ada Penderitaan di Dunia?',
      badge: 'Ujian & Hikmah',
      prompt: 'Jika Tuhan Maha Pengasih, mengapa ada rasa sakit dan penderitaan di dunia? Jelaskan dengan metafora nyata.',
      explanationHint: 'Metafora ruang ujian dan keadilan abadi di akhirat',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'Asal Usul Alam Semesta & Al-Quran',
      badge: 'Sains & Al-Quran',
      prompt: 'Bagaimana keselarasan ayat Al-Quran mengenai perluasan alam semesta dengan penemuan kosmologi modern?',
      explanationHint: 'Surah Al-Anbiya 21:30 & Adz-Dzariyat 51:47',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: 'Pesan Utama Islam dalam 2 Menit',
      badge: 'Pengenalan Islam',
      prompt: 'Bagaimana menjelaskan esensi kedamaian dan keindahan Islam kepada seorang pencari kebenaran dalam 2 menit?',
      explanationHint: 'Hubungan langsung dengan Pencipta, kedamaian jiwa, dan akhlak',
    },
  ],
  es: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: '¿Por Qué No Podemos Ver a Dios Físicamente?',
      badge: 'Ateísmo y Razón',
      prompt: 'Si no podemos ver físicamente al Creador con nuestros ojos, ¿cómo podemos estar racionalmente seguros de que Dios existe? Explique con lógica cotidiana.',
      explanationHint: 'Analogía del programador/software y ley de causalidad',
    },
    {
      id: 'tawheed-logic',
      category: 'general',
      title: '¿Por Qué Es Imposible la Multiplicidad de Dioses?',
      badge: 'Monoteísmo Puro',
      prompt: '¿Por qué el Creador debe ser estrictamente Uno y Único? ¿Qué sucedería lógicamente si hubiera muchos dioses?',
      explanationHint: 'Principio de autoridad soberana única y orden cósmico',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: '¿Quién Fue Jesús en el Islam?',
      badge: 'Diálogo Interreligioso',
      prompt: 'El cristianismo se refiere a Jesús como el Hijo de Dios, mientras que el Islam lo honra como un noble Profeta y Mensajero. ¿Cuál es la base lógica de esta distinción?',
      explanationHint: 'Trascendencia divina absoluta y dignidad profética',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: '¿Por Qué Hay Sufrimiento en el Mundo?',
      badge: 'Problema del Dolor',
      prompt: 'Si Dios es Todo-Misericordioso, ¿por qué existen enfermedades y dolor en este mundo? Explique con una metáfora clara.',
      explanationHint: 'Metáfora de la sala de examen y justicia eterna en la otra vida',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'El Origen del Cosmos y el Corán',
      badge: 'Ciencia y Revelación',
      prompt: '¿Cómo se alinean las descripciones coránicas sobre la expansión del universo con los descubrimientos modernos?',
      explanationHint: 'Suras 21:30 y 51:47',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: 'La Esencia del Islam en 2 Minutos',
      badge: 'Introducción al Islam',
      prompt: '¿Cómo explicaría la paz y el propósito del Islam a una persona sincera en solo 2 minutos?',
      explanationHint: 'Conexión directa con el Creador, paz interior y hermandad',
    },
  ],
  fr: [
    {
      id: 'creator-existence',
      category: 'atheist',
      title: 'Pourquoi Ne Peut-on Pas Voir Dieu ?',
      badge: 'Athéisme et Scepticisme',
      prompt: 'Si nous ne pouvons pas voir physiquement le Créateur, comment pouvons-nous être rationnellement certains de Son existence ? Expliquez avec une logique simple.',
      explanationHint: 'Analogie du programmeur/code et principe de causalité',
    },
    {
      id: 'tawheed-logic',
      category: 'general',
      title: 'Pourquoi l’Unicité Absolue de Dieu ?',
      badge: 'Logique du Tawhid',
      prompt: 'Pourquoi est-il rationnellement impossible qu’il y ait plusieurs dieux ? Quel serait le résultat s’il y avait plusieurs créateurs ?',
      explanationHint: 'Harmonie cosmique et autorité souveraine unique',
    },
    {
      id: 'jesus-prophet',
      category: 'christian',
      title: 'Qui Était Jésus dans l’Islam ?',
      badge: 'Dialogue Interreligieux',
      prompt: 'Comment l’Islam honore-t-il Jésus (paix sur lui) comme un éminent prophète et messager, et quelle est la vision coranique ?',
      explanationHint: 'Transcendance divine et dignité prophétique',
    },
    {
      id: 'why-suffering',
      category: 'general',
      title: 'Pourquoi la Souffrance dans le Monde ?',
      badge: 'Épreuve et Sagesse',
      prompt: 'Si Dieu est Tout-Miséricordieux, pourquoi y a-t-il des épreuves et de la douleur dans ce monde ? Expliquez avec une métaphore claire.',
      explanationHint: 'Métaphore de la salle d’examen et justice éternelle',
    },
    {
      id: 'science-cosmos',
      category: 'science',
      title: 'L’Origine du Cosmos et le Coran',
      badge: 'Science et Coran',
      prompt: 'Comment les versets coraniques sur l’expansion et l’origine du cosmos s’harmonisent-ils avec les données scientifiques modernes ?',
      explanationHint: 'Sourates 21:30 et 51:47',
    },
    {
      id: 'islam-in-2min',
      category: 'general',
      title: 'Le Cœur de l’Islam en 2 Minutes',
      badge: 'Introduction à l’Islam',
      prompt: 'Comment expliquer l’essence de paix et de foi de l’Islam à une personne en quête de vérité en seulement 2 minutes ?',
      explanationHint: 'Connexion directe au Créateur, paix intérieure et fraternité',
    },
  ],
};

export const LiveVoiceDawahModal: React.FC<LiveVoiceDawahModalProps> = ({
  isOpen,
  onClose,
  onSendMessage,
  initialTopic = '',
  activeDivision,
  isGenerating = false,
  lastAssistantResponse = '',
  currentLanguage = 'bn',
  onSelectLanguage,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState(initialTopic);
  const [selectedVoice, setSelectedVoice] = useState<DaeeVoiceOption>(DAEE_VOICE_PROFILES[0]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isSimpleMode, setIsSimpleMode] = useState(true);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [micError, setMicError] = useState<string | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);
  const [liveDaeeAnswer, setLiveDaeeAnswer] = useState<string | null>(null);
  const [audioStopFn, setAudioStopFn] = useState<(() => void) | null>(null);

  const recognitionRef = useRef<any>(null);
  const baseSpokenRef = useRef<string>('');

  const langConfig =
    SUPPORTED_LANGUAGES.find((l) => l.code === currentLanguage) ||
    SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (initialTopic) {
      setSpokenText(initialTopic);
    }
  }, [initialTopic]);

  // Clean up audio playback on modal close or unmount
  useEffect(() => {
    if (!isOpen) {
      stopCurrentAudio();
      setIsPlayingAudio(false);
      setIsSynthesizing(false);
    }
  }, [isOpen]);

  // Initialize Web Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = langConfig.voiceLang || 'bn-BD';

      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        const combined = baseSpokenRef.current
          ? `${baseSpokenRef.current} ${currentTranscript}`.trim()
          : currentTranscript.trim();
        if (combined) {
          setSpokenText(combined);
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        if (event.error === 'not-allowed') {
          setMicError('মাইক্রোফোনের অনুমতি দিন (Microphone Permission Required).');
        } else if (event.error === 'network') {
          setMicError('ইন্টারনেট সংযোগ চেক করুন (Check Internet Connection).');
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    } catch (err) {
      console.error('Speech initialization error:', err);
      setSpeechSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      stopCurrentAudio();
    };
  }, [langConfig.voiceLang]);

  const toggleListening = () => {
    if (!speechSupported || !recognitionRef.current) {
      setMicError('Speech recognition is not supported in this browser. You can type directly.');
      return;
    }

    setMicError(null);

    if (isListening) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    } else {
      try {
        stopCurrentAudio();
        setIsPlayingAudio(false);
        baseSpokenRef.current = spokenText.trim();
        recognitionRef.current.lang = langConfig.voiceLang;
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error('Error starting recognition:', err);
        setIsListening(false);
      }
    }
  };

  /**
   * Generates and plays the Realistic Da'ee Voice using Gemini TTS API with browser fallback
   */
  const handleSpeakText = async (textToSpeak: string) => {
    if (!textToSpeak.trim()) return;

    stopCurrentAudio();
    setIsSynthesizing(true);
    setIsPlayingAudio(false);

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textToSpeak,
          voiceName: selectedVoice.voiceName,
          tone: 'compassionate',
          language: currentLanguage,
        }),
      });

      if (!response.ok) {
        throw new Error(`TTS server responded with ${response.status}`);
      }

      const data = await response.json();
      if (!data.audioBase64) {
        throw new Error('No audio data received');
      }

      const stopFn = await playRealisticDaeeAudio(
        data.audioBase64,
        data.mimeType || 'audio/wav',
        data.sampleRate || 24000,
        () => {
          setIsSynthesizing(false);
          setIsPlayingAudio(true);
        },
        () => {
          setIsPlayingAudio(false);
          setIsSynthesizing(false);
        },
        (err) => {
          console.warn('Audio element error, falling back to speech synthesis:', err);
          fallbackBrowserSpeak(textToSpeak);
        }
      );

      setAudioStopFn(() => stopFn);
    } catch (err) {
      console.warn('Realistic Gemini TTS failed, using high-quality browser voice fallback:', err);
      setIsSynthesizing(false);
      fallbackBrowserSpeak(textToSpeak);
    }
  };

  const fallbackBrowserSpeak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const cleaned = text
      .replace(/[*_#`~]/g, '')
      .replace(/\[(.*?)\]\(.*?\)/g, '$1')
      .replace(/###\s*📖[\s\S]*$/i, '')
      .trim();

    if (!cleaned) return;

    const utterance = new SpeechSynthesisUtterance(cleaned.slice(0, 800));
    utterance.lang = langConfig.voiceLang;

    const voices = window.speechSynthesis.getVoices();
    const matchedVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(currentLanguage)
    );
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.rate = 0.94;
    utterance.pitch = 0.98;

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleStopAudio = () => {
    stopCurrentAudio();
    if (audioStopFn) {
      audioStopFn();
    }
    setIsPlayingAudio(false);
    setIsSynthesizing(false);
  };

  /**
   * Direct Conversational Voice Dawah Turn:
   * Generates a concise spoken response and plays the Da'ee's realistic voice in real-time
   */
  const handleLiveVoiceTurn = async (customPrompt?: string) => {
    const textToSend = customPrompt || spokenText;
    if (!textToSend.trim() || isSynthesizing) return;

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
    }

    setIsSynthesizing(true);
    setLiveDaeeAnswer(null);

    try {
      const res = await fetch('/api/voice-dawah-turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: textToSend,
          language: currentLanguage,
          voiceName: selectedVoice.voiceName,
          division: activeDivision,
        }),
      });

      if (!res.ok) {
        throw new Error(`Voice turn error ${res.status}`);
      }

      const data = await res.json();
      const reply = data.replyText || '';
      setLiveDaeeAnswer(reply);

      if (data.audioBase64) {
        const stopFn = await playRealisticDaeeAudio(
          data.audioBase64,
          data.mimeType || 'audio/wav',
          data.sampleRate || 24000,
          () => {
            setIsSynthesizing(false);
            setIsPlayingAudio(true);
          },
          () => {
            setIsPlayingAudio(false);
            setIsSynthesizing(false);
          },
          () => {
            fallbackBrowserSpeak(reply);
          }
        );
        setAudioStopFn(() => stopFn);
      } else if (reply) {
        setIsSynthesizing(false);
        fallbackBrowserSpeak(reply);
      }
    } catch (err) {
      console.error('Failed voice turn, routing to standard chat stream:', err);
      setIsSynthesizing(false);
      handleSendToFullChat(textToSend);
    }
  };

  const handleSendToFullChat = (customPrompt?: string) => {
    const textToSend = customPrompt || spokenText;
    if (!textToSend.trim() || isGenerating) return;

    let finalPrompt = textToSend.trim();
    if (isSimpleMode) {
      if (currentLanguage === 'bn') {
        finalPrompt = `[💡 সহজ ভাষায় ব্যাখ্যা মোড (Easy Explanation Mode)]:\n${finalPrompt}\n\n(অনুগ্রহ করে কোনো কঠিন পারিভাষিক জটিলতা ছাড়া, সহজ প্রাত্যহিক উদাহরণ দিয়ে যেকোনো সাধারণ মানুষ বা অমুসলিম যাতে সহজে বুঝতে পারে সেভাবে বুঝিয়ে বলুন)`;
      } else if (currentLanguage === 'ar') {
        finalPrompt = `[💡 وضع الشرح المبسط بالأمثلة الحية]:\n${finalPrompt}\n\n(يرجى الشرح بأسلوب واضح وميسر وبأمثلة من الواقع المعاش ليفهمه كل باحث عن الحقيقة بيسر وسهولة)`;
      } else {
        finalPrompt = `[💡 Easy Explanation & Real-World Metaphor Mode]:\n${finalPrompt}\n\n(Please explain clearly using everyday relatable metaphors and simple language, avoiding overly complex technical jargon so anyone or any non-Muslim seeker can easily understand)`;
      }
    }

    onSendMessage(finalPrompt, isSimpleMode);
    onClose();
  };

  if (!isOpen) return null;

  const activeScenarios =
    MULTILINGUAL_SCENARIOS[currentLanguage] || MULTILINGUAL_SCENARIOS.en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0F221C]/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#FAF7F0] border border-[#D5C6AC] rounded-3xl w-full max-w-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#14342B] via-[#1B4B3D] to-[#14342B] text-[#FAF7F0] p-4 sm:p-5 flex items-center justify-between border-b border-[#2A594B]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#234A3E] text-[#E0C9A6] flex items-center justify-center border border-[#376D5D] shadow-xs relative">
              <Radio className="w-5 h-5 text-[#E6D4B8] animate-pulse" />
              {isPlayingAudio && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#34D399] border-2 border-[#14342B] animate-ping" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold font-serif text-[#FAF7F0]">
                  {currentLanguage === 'bn'
                    ? 'লাইভ দাঈ ভয়েস ও প্রজ্ঞাপূর্ণ সংলাপ (Live Da\'ee Voice)'
                    : currentLanguage === 'ar'
                    ? 'حوار دعوي صوتي حي بالصوت الواقعي'
                    : 'Live Da\'ee Voice & Inter-faith Dialogue'}
                </h2>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#E0C9A6]/20 text-[#E0C9A6] border border-[#E0C9A6]/30 font-semibold flex items-center gap-1">
                  <span>{langConfig.flag}</span>
                  <span>{langConfig.nativeName}</span>
                </span>
              </div>
              <p className="text-xs text-[#B5D1C4] mt-0.5">
                {currentLanguage === 'bn'
                  ? 'বাস্তবধর্মী জেমিনাই ভয়েস মডেল — মানুষের সাথে শান্ত, প্রজ্ঞাময় ও হৃদয়গ্রাহী ইসলামিক সংলাপ'
                  : 'High-fidelity AI voice model for realistic, compassionate human-to-human Dawah'}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              handleStopAudio();
              onClose();
            }}
            className="p-2 rounded-xl text-[#B5D1C4] hover:text-white hover:bg-[#234A3E] transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Realistic Voice Model Persona Selector Bar */}
          <div className="bg-[#FFFFFF] border border-[#E2D7C3] rounded-2xl p-3.5 shadow-2xs">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#14342B]">
                <Headphones className="w-4 h-4 text-[#855D28]" />
                <span>
                  {currentLanguage === 'bn'
                    ? 'দাঈ-এর বাস্তবধর্মী কণ্ঠ নির্বাচন (Realistic Da\'ee Voice Profile):'
                    : 'Select Realistic Da\'ee Voice Persona:'}
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E5EFEA] text-[#1B4D36] border border-[#BFD5C6]">
                Gemini 3.8 Voice Model
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {DAEE_VOICE_PROFILES.map((voice) => {
                const isSelected = selectedVoice.id === voice.id;
                return (
                  <button
                    key={voice.id}
                    type="button"
                    onClick={() => {
                      setSelectedVoice(voice);
                      if (liveDaeeAnswer) {
                        handleSpeakText(liveDaeeAnswer);
                      }
                    }}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#14342B] text-[#FAF7F0] border-[#14342B] shadow-xs ring-2 ring-[#14342B]/20'
                        : 'bg-[#FAF8F3] hover:bg-[#F2ECE0] border-[#DFD4C0] text-[#2C2822]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className={`text-[11px] font-bold truncate ${isSelected ? 'text-[#E6D4B8]' : 'text-[#14342B]'}`}>
                          {voice.voiceName}
                        </span>
                        {isSelected && <CheckCircle2 className="w-3 h-3 text-[#34D399]" />}
                      </div>
                      <p className={`text-[10px] line-clamp-2 ${isSelected ? 'text-[#C9DDD3]' : 'text-[#6C6353]'}`}>
                        {voice.style}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Microphone & Spoken Dialogue Box */}
          <div className="bg-[#FFFFFF] border-2 border-[#DFD4C0] rounded-3xl p-5 text-center shadow-xs relative overflow-hidden">
            {isPlayingAudio && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#14342B] via-[#34D399] to-[#14342B] animate-pulse" />
            )}

            <div className="flex flex-col items-center justify-center gap-3">
              {/* Pulsing Mic Circle Button */}
              <button
                type="button"
                onClick={toggleListening}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer ${
                  isListening
                    ? 'bg-[#C53030] text-white scale-105 ring-8 ring-[#C53030]/20 animate-pulse'
                    : isPlayingAudio
                    ? 'bg-[#1E6942] text-white ring-8 ring-[#1E6942]/20 animate-bounce'
                    : 'bg-[#14342B] hover:bg-[#1C463A] text-[#E0C9A6] hover:scale-105 ring-4 ring-[#14342B]/10'
                }`}
                title={isListening ? 'Stop Listening' : 'Click to Speak with Da\'ee'}
              >
                {isListening ? (
                  <MicOff className="w-9 h-9" />
                ) : isPlayingAudio ? (
                  <Volume2 className="w-9 h-9 text-[#A7F3D0] animate-pulse" />
                ) : (
                  <Mic className="w-9 h-9 text-[#E6D4B8]" />
                )}
              </button>

              <div>
                <p className="text-sm font-bold text-[#14342B]">
                  {isListening
                    ? `🎙️ Listening in ${langConfig.nativeName}... (Speak clearly)`
                    : isPlayingAudio
                    ? `🔊 Da'ee ${selectedVoice.name} is speaking...`
                    : `Click mic to speak with the Da'ee in ${langConfig.nativeName} (${langConfig.flag})`}
                </p>
                <p className="text-xs text-[#7A7160] mt-0.5">
                  Ask any question about Islam, doubts, purpose of life, or inter-faith comparisons
                </p>
              </div>

              {micError && (
                <div className="text-xs text-[#9B2C2C] bg-[#FDE8E8] px-3 py-1.5 rounded-lg border border-[#F8B4B4]">
                  {micError}
                </div>
              )}
            </div>

            {/* Transcript & Text Box */}
            <div className="mt-4 text-left">
              <label className="block text-xs font-bold text-[#5C5546] mb-1">
                Your Spoken Inquiry / Question:
              </label>
              <textarea
                value={spokenText}
                onChange={(e) => setSpokenText(e.target.value)}
                placeholder="Your voice or typed query will appear here..."
                rows={2}
                className="w-full p-3 text-sm bg-[#FAF8F2] border border-[#D5C8B4] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14342B] text-[#22201D] resize-none"
              />
            </div>

            {/* Action Buttons for Spoken Turn */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    baseSpokenRef.current = '';
                    setSpokenText('');
                  }}
                  disabled={!spokenText}
                  className="px-3 py-1.5 text-xs text-[#7A7160] hover:text-[#14342B] hover:bg-[#EDE6D8] rounded-lg transition-colors cursor-pointer disabled:opacity-40"
                >
                  Clear
                </button>

                <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-[#14342B] ml-2">
                  <input
                    type="checkbox"
                    checked={isSimpleMode}
                    onChange={(e) => setIsSimpleMode(e.target.checked)}
                    className="w-3.5 h-3.5 rounded text-[#14342B] focus:ring-[#14342B] border-[#C8B89E]"
                  />
                  <span>সহজ ভাষায় রূপক মোড</span>
                </label>
              </div>

              <div className="flex items-center gap-2">
                {/* 1. Direct Voice Turn */}
                <button
                  type="button"
                  onClick={() => handleLiveVoiceTurn()}
                  disabled={!spokenText.trim() || isSynthesizing}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#14342B] to-[#1E4D3E] hover:from-[#1C463A] hover:to-[#286350] text-[#FAF7F0] text-xs font-bold shadow-xs transition-all cursor-pointer disabled:opacity-50"
                  title="Talk directly with realistic voice playback"
                >
                  {isSynthesizing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#E6D4B8]" />
                      <span>দাঈ কথা বলছেন...</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-[#E6D4B8]" />
                      <span>🎙️ লাইভ ভয়েস উত্তর শুনুন</span>
                    </>
                  )}
                </button>

                {/* 2. Full In-Depth Text Response */}
                <button
                  type="button"
                  onClick={() => handleSendToFullChat()}
                  disabled={!spokenText.trim() || isGenerating}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF4E6] text-[#7A541F] hover:bg-[#F2E8D2] border border-[#E0C9A6] text-xs font-bold transition-all cursor-pointer disabled:opacity-50"
                  title="Send to main research chat for full comprehensive text & citations"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>সম্পূর্ণ গবেষণায় পাঠান</span>
                </button>
              </div>
            </div>

            {/* Live Da'ee Spoken Reply Box */}
            {liveDaeeAnswer && (
              <div className="mt-4 p-4 rounded-2xl bg-[#F4EFE4] border border-[#DFD3BF] text-left animate-fade-in">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-[#14342B] text-[#E6D4B8] flex items-center justify-center">
                      <Volume2 className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-bold text-[#14342B]">
                      {selectedVoice.name} (Spoken Guidance):
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isPlayingAudio ? (
                      <button
                        type="button"
                        onClick={handleStopAudio}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDE8E8] text-[#9B2C2C] border border-[#F8B4B4] text-xs font-bold cursor-pointer animate-pulse"
                      >
                        <Pause className="w-3 h-3" />
                        <span>থামান (Stop)</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSpeakText(liveDaeeAnswer)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#14342B] text-[#FAF7F0] text-xs font-bold hover:bg-[#1E4D3E] cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>পুনরায় শুনুন (Replay)</span>
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#2D281E] leading-relaxed font-sans">
                  {liveDaeeAnswer}
                </p>

                {/* Animated Waveform Indicator */}
                {isPlayingAudio && (
                  <div className="mt-3 flex items-center gap-1.5 justify-center py-1 bg-[#14342B]/5 rounded-xl">
                    <div className="w-1.5 h-4 bg-[#14342B] rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-6 bg-[#14342B] rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-8 bg-[#14342B] rounded-full animate-bounce" />
                    <div className="w-1.5 h-5 bg-[#14342B] rounded-full animate-bounce [animation-delay:-0.2s]" />
                    <div className="w-1.5 h-3 bg-[#14342B] rounded-full animate-bounce [animation-delay:-0.4s]" />
                    <span className="text-[11px] font-bold text-[#14342B] ml-2">
                      Speaking with Hikmah Voice Cadence...
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Curated Interactive Dawah Dialogues */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#855D28]" />
                <h3 className="text-xs sm:text-sm font-bold text-[#14342B]">
                  {currentLanguage === 'bn'
                    ? 'বাস্তবধর্মী কণ্ঠে সরাসরি শুনুন (Curated Voice Dawah Dialogues):'
                    : 'Curated Spoken Inquiries for Non-Muslims & Seekers:'}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeScenarios.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSpokenText(item.prompt);
                    setSelectedScenario(item.id);
                    handleLiveVoiceTurn(item.prompt);
                  }}
                  className={`p-3.5 text-left rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    selectedScenario === item.id
                      ? 'bg-[#FFFFFF] border-[#14342B] ring-2 ring-[#14342B]/15 shadow-xs'
                      : 'bg-[#FAF6EF] hover:bg-[#FFFFFF] border-[#DFD4C0]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EDE4D2] text-[#6A5A3D]">
                        {item.badge}
                      </span>
                      <span className="text-[10px] font-bold text-[#14342B] flex items-center gap-1 bg-[#E2ECE5] px-2 py-0.5 rounded-md">
                        <Volume2 className="w-3 h-3" />
                        <span>Listen Live</span>
                      </span>
                    </div>
                    <div className="text-xs font-bold text-[#14342B]">{item.title}</div>
                    <p className="text-[11px] text-[#6B6456] mt-1 line-clamp-2">{item.prompt}</p>
                  </div>
                  <div className="mt-2.5 text-[10px] text-[#855D28] font-medium italic border-t border-[#EDE4D2] pt-1.5">
                    💡 Hikmah: {item.explanationHint}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 bg-[#EDE6D8] border-t border-[#DDD0BC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5548]">
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#1E6942]"></span>
            <span>
              {currentLanguage === 'bn'
                ? 'দাঈ নীতি: মানুষের সাথে তাদের বোধগম্যতার স্তরে, নম্র ও বাস্তবমুখী উপমায় কথা বলুন।'
                : 'Prophetic Dawah: Address people according to their level of understanding with gentle wisdom.'}
            </span>
          </div>
          <button
            onClick={() => {
              handleStopAudio();
              onClose();
            }}
            className="px-4 py-1.5 rounded-xl bg-[#FFFFFF] border border-[#D5C8B4] text-[#14342B] font-semibold hover:bg-[#F5EFE4] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
