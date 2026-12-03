import React, { useState } from 'react';
import { GlobalLanguage } from '../types';
import { SUPPORTED_LANGUAGES } from '../utils/i18n';
import {
  X,
  Globe2,
  Sparkles,
  Heart,
  BookOpen,
  Share2,
  Copy,
  Check,
  Scale,
  Compass,
  GraduationCap,
  Lightbulb,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  UserCheck,
  Award,
  Flame,
  ArrowRight,
} from 'lucide-react';

interface InternationalDawahModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPrompt: (prompt: string) => void;
  currentLanguage: GlobalLanguage;
  onSelectLanguage: (lang: GlobalLanguage) => void;
}

interface DawahCardData {
  id: string;
  topic: string;
  arabicAyah: string;
  reference: string;
  translations: Record<GlobalLanguage, { title: string; text: string; insight: string; prompt: string }>;
}

const GLOBAL_DAWAH_CARDS: DawahCardData[] = [
  {
    id: 'sanctity-of-life',
    topic: 'Sanctity of Life',
    arabicAyah: 'مَن قَتَلَ نَفْسًا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِي الْأَرْضِ فَكَأَنَّمَا قَتَلَ النَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
    reference: 'Surah Al-Ma\'idah (5:32)',
    translations: {
      en: {
        title: 'The Sanctity of Every Human Life',
        text: '"Whoever kills an innocent soul it is as if he had slain all of mankind, and whoever saves a life, it is as if he had saved all of mankind."',
        insight: 'Islam unequivocally defends human life. Every innocent human being, regardless of race, faith, or background, is inviolable under divine law.',
        prompt: 'Explain how Islam regards the sanctity of human life and refutes extremism and terrorism with Surah Al-Ma\'idah 5:32 and authentic prophetic traditions.',
      },
      bn: {
        title: 'প্রতিটি মানবজীবনের পবিত্রতা ও রক্ষা',
        text: '“যে ব্যক্তি অন্যায়ভাবে কোনো মানুষকে হত্যা করলো, সে যেন সমগ্র মানবজাতিকে হত্যা করলো। আর যে কারও জীবন রক্ষা করলো, সে যেন গোটা মানবজাতিকে রক্ষা করলো।”',
        insight: 'ইসলামে প্রতিটি নির্দোষ মানবজীবন পরম পবিত্র। বর্ণ, ধর্ম বা গোত্র নির্বিশেষে মানবহত্যা চরমতম মহাপাপ।',
        prompt: 'সূরা আল-মায়েদাহ ৫:৩২ ও সহীহ হাদীসের আলোকে ইসলামে মানবজীবনের পবিত্রতা এবং উগ্রবাদের বিরুদ্ধে ইসলামের দ্ব্যর্থহীন অবস্থান দলীলসহ বুঝিয়ে বলুন।',
      },
      ar: {
        title: 'حرمة النفس البشرية في الإسلام',
        text: '«من قتل نفساً بغير نفس أو فساد في الأرض فكأنما قتل الناس جميعاً ومن أحياها فكأنما أحيا الناس جميعاً»',
        insight: 'النفس الإنسانية معصومة في الشريعة الإسلامية، ولا يجوز المساس بأي بريء أياً كانت عقيدته أو عرقه.',
        prompt: 'اشرح حرمة النفس الإنسانية في الإسلام وموقف الشريعة الحاسم ضد الغلو والإرهاب استناداً لسورة المائدة والحديث الشريف.',
      },
      ur: {
        title: 'انسانی جان کی حرمت اور امن',
        text: '”جس نے کسی انسان کو ناحق قتل کیا گویا اس نے تمام انسانوں کو قتل کر دیا اور جس نے ایک جان کو بچایا اس نے پوری انسانیت کو بچا لیا۔“',
        insight: 'اسلام ہر بے گناہ انسانی جان کے تحفظ کا علمبردار ہے اور دہشت گردی و شدت پسندی کو سختی سے مسترد کرتا ہے۔',
        prompt: 'سورۃ المائدہ ۵:۳۲ کی روشنی میں انسانی جان کے تقدس اور انتہا پسندی کے خلاف اسلام کے واضح احکامات بیان کریں۔',
      },
      tr: {
        title: 'İnsan Hayatının Kutsallığı',
        text: '"Kim bir insanı haksız yere öldürürse bütün insanlığı öldürmüş gibi olur; kim de bir canı kurtarırsa bütün insanları kurtarmış gibi olur."',
        insight: 'İslam dini her masum insanın canını mukaddes sayar; ırk veya inanç ayrımı gözetmeksizin can güvenliğini garanti altına alır.',
        prompt: 'Maide Suresi 32. ayet ışığında İslam\'ın insan hayatına verdiği değeri ve terörizme karşı kesin tutumunu açıklayın.',
      },
      id: {
        title: 'Kesucian dan Kehormatan Jiwa Manusia',
        text: '"Barangsiapa membunuh seseorang bukan karena orang itu membunuh orang lain atau berbuat kerusakan di bumi, maka seakan-akan dia telah membunuh semua manusia."',
        insight: 'Islam menjunjung tinggi kehormatan setiap jiwa manusia. Membunuh orang yang tidak bersalah adalah dosa paling keji.',
        prompt: 'Jelaskan pandangan Islam tentang kesucian hidup manusia dan bantahan terhadap terorisme berdasarkan Surah Al-Maidah 5:32.',
      },
      es: {
        title: 'La Santidad de la Vida Humana',
        text: '"Quien matare a una persona inocente será como si hubiese matado a toda la humanidad, y quien salvare una vida será como si hubiese salvado a toda la humanidad."',
        insight: 'El Islam protege incondicionalmente la vida humana; ningún acto terrorista o violento contra inocentes tiene justificación.',
        prompt: 'Explique la santidad de la vida humana en el Islam y su rechazo categórico al terrorismo según la Sura Al-Ma\'idah 5:32.',
      },
      fr: {
        title: 'La Sacralité de la Vie Humaine',
        text: '"Quiconque tue une personne non coupable, c\'est comme s\'il avait tué tous les hommes; et quiconque lui fait don de la vie, c\'est comme s\'il faisait don de la vie à tous les hommes."',
        insight: 'L\'Islam garantit le caractère inviolable de chaque être humain sans distinction d\'origine ou de croyance.',
        prompt: 'Expliquez la sacralité de la vie humaine en Islam et la réfutation du terrorisme selon la Sourate Al-Ma\'idah 5:32.',
      },
    },
  },
  {
    id: 'pure-tawheed',
    topic: 'Pure Monotheism',
    arabicAyah: 'قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    reference: 'Surah Al-Ikhlas (112:1-4)',
    translations: {
      en: {
        title: 'Pure Monotheism: Direct Connection with the Creator',
        text: '"Say, He is Allah, [who is] One. Allah, the Eternal Refuge. He neither begets nor is born, Nor is there to Him any equivalent."',
        insight: 'Islam removes all intermediaries. Every human can pray directly to the Supreme Creator who needs no partners, family, or human sacrifice.',
        prompt: 'Explain the beauty of Islamic pure monotheism (Tawheed) from Surah Al-Ikhlas, showing why direct prayer to the uncreated Creator brings ultimate mental and spiritual peace.',
      },
      bn: {
        title: 'বিশুদ্ধ তাওহীদ: স্রষ্টার সাথে সরাসরি আত্মিক যোগাযোগ',
        text: '“বলুন, তিনিই আল্লাহ, একক। আল্লাহ কারও মুখাপেক্ষী নন, সকলেই তাঁর মুখাপেক্ষী। তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি। আর তাঁর সমকক্ষ কেউই নেই।”',
        insight: 'ইসলামে কোনো মধ্যস্থতাকারী বা মূর্তির প্রয়োজন নেই। যে কেউ সরাসরি এক স্রষ্টার কাছে ক্ষমা ও সাহায্য চাইতে পারে।',
        prompt: 'সূরা আল-ইখলাসের আলোকে ইসলামের বিশুদ্ধ তাওহীদ এবং মানুষের সাথে স্রষ্টার সরাসরি যোগাযোগের আত্মিক শান্তি ব্যাখ্যা করুন।',
      },
      ar: {
        title: 'التوحيد الخالص: صلة مباشرة بالخالق',
        text: '«قل هو الله أحد • الله الصمد • لم يلد ولم يولد • ولم يكن له كفواً أحد»',
        insight: 'الإسلام يحرر العقل البشري من عبادة المخلوقات إلى عبادة رب المخلوقات وحده بلا وسيط أو شريك.',
        prompt: 'اشرح جمال التوحيد الخالص في الإسلام من سورة الإخلاص وكيف يمنح العقل والروح السكينة واليقين المطلق.',
      },
      ur: {
        title: 'خالص توحید اور خالق سے براہ راست تعلق',
        text: '”کہہ دیجیے کہ وہ اللہ ایک ہے۔ اللہ بے نیاز ہے۔ نہ اس کی کوئی اولاد ہے اور نہ وہ کسی کی اولاد ہے۔ اور کوئی اس کا ہمسر نہیں۔“',
        insight: 'اسلام تمام واسطوں کو ختم کر کے انسان کا براہِ راست رشتہ اس کے رحیم و کریم خالق سے جوڑتا ہے۔',
        prompt: 'سورۃ الاخلاص کی روشنی میں توحیدِ خالص کی عقلی و روحانی عظمت بیان کریں۔',
      },
      tr: {
        title: 'Saf Tevhid: Yaratıcı ile Doğrudan Bağ',
        text: '"De ki: O, Allah birdir. Allah Samed\'dir. O doğurmamış ve doğmamıştır. O\'nun hiçbir dengi yoktur."',
        insight: 'İslam, insan ile Yaratıcı arasındaki bütün aracıları kaldırır; herkes doğrudan Allah\'a dua eder.',
        prompt: 'İhlas Suresi temelinde saf tevhid inancının mantıksal ve manevi güzelliğini açıklayın.',
      },
      id: {
        title: 'Tauhid Murni: Hubungan Langsung dengan Sang Pencipta',
        text: '"Katakanlah (Muhammad), Dialah Allah Yang Maha Esa. Allah tempat meminta segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia."',
        insight: 'Islam menghapus semua perantara; setiap manusia dapat berdoa langsung kepada Allah Yang Maha Pengasih.',
        prompt: 'Jelaskan konsep Tauhid yang murni dalam Surah Al-Ikhlas dan mengapa hubungan langsung dengan Tuhan membawa ketenangan jiwa.',
      },
      es: {
        title: 'Monoteísmo Puro: Conexión Directa con Dios',
        text: '"Di: Él es Al-lah, Uno. Al-lah, el Refugio Eterno. No ha engendrado ni ha sido engendrado, y no hay nadie semejante a Él."',
        insight: 'El Islam prescinde de intermediarios; cada alma puede suplicar directamente al Creador Supremo.',
        prompt: 'Explique la belleza del monoteísmo puro (Tawheed) en el Islam y la paz espiritual que brinda la oración directa a Dios.',
      },
      fr: {
        title: 'Le Monothéisme Pur : Lien Direct avec le Créateur',
        text: '"Dis : Il est Allah, Unique. Allah, Le Seul à être imploré. Il n\'a jamais engendré, n\'a pas été engendré non plus. Et nul n\'est égal à Lui."',
        insight: 'L\'Islam élimine tout intermédiaire humain; chaque croyant s\'adresse directement à son Créateur.',
        prompt: 'Expliquez la doctrine du Tawhid (Monothéisme pur) dans la Sourate Al-Ikhlas et la paix intérieure qu\'elle procure.',
      },
    },
  },
  {
    id: 'racial-equality',
    topic: 'Racial Equality & Brotherhood',
    arabicAyah: 'يَا أَيُّهَا النَّاسُ إِنَّا خَلَقْنَاكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا ۚ إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ',
    reference: 'Surah Al-Hujurat (49:13)',
    translations: {
      en: {
        title: 'Universal Equality & The End of Racism',
        text: '"O mankind, We created you from male and female and made you peoples and tribes that you may know one another. Indeed, the most noble of you in the sight of Allah is the most righteous of you."',
        insight: '1,400 years ago, Prophet Muhammad ﷺ proclaimed: "No white person is superior to a black person, nor an Arab over a non-Arab, except by piety." Islam established radical universal human equality.',
        prompt: 'Discuss how Islam dismantled racism, tribalism, and caste hierarchies through Surah Al-Hujurat 49:13 and the Prophet\'s Farewell Sermon.',
      },
      bn: {
        title: 'সার্বজনীন সাম্য ও বর্ণবাদের চির অবসান',
        text: '“হে মানুষ! আমি তোমাদের এক পুরুষ ও নারী থেকে সৃষ্টি করেছি এবং তোমাদের বিভিন্ন জাতি ও গোত্রে বিভক্ত করেছি যাতে তোমরা পরস্পরকে চিনতে পারো। নিশ্চয়ই আল্লাহর কাছে তোমাদের মধ্যে সবচেয়ে সম্মানিত সেই ব্যক্তি, যে সবচেয়ে বেশি পরহেযগার।”',
        insight: '১৪০০ বছর আগে বিদায় হজের ভাষণে রাসূলুল্লাহ ﷺ ঘোষণা করেছিলেন: কৃষ্ণাঙ্গের উপর শ্বেতাঙ্গের কোনো শ্রেষ্ঠত্ব নেই, শ্রেষ্ঠত্বের একমাত্র মাপকাঠি তাকওয়া ও চরিত্র।',
        prompt: 'সূরা হুজুরাত ৪৯:১৩ ও বিদায় হজের ঐতিহাসিক ঘোষণার আলোকে ইসলামে বর্ণবাদ ও জাতপাতহীন সার্বজনীন সাম্য আলোচনা করুন।',
      },
      ar: {
        title: 'المساواة الإنسانية ونبذ العنصرية',
        text: '«يا أيها الناس إنا خلقناكم من ذكر وأنثى وجعلناكم شعوباً وقبائل لتعارفوا إن أكرمكم عند الله أتقاكم»',
        insight: 'قضى الإسلام على كل أشكال التمييز العنصري والطبقي، وجعل ميزان التفاضل الوحيد هو التقوى والعمل الصالح.',
        prompt: 'وضح كيف أرسى الإسلام مبدأ المساواة المطلقة بين البشر وحارب العنصرية من خلال سورة الحجرات وخطبة الوداع.',
      },
      ur: {
        title: 'انسانی مساوات اور نسل پرستی کا خاتمہ',
        text: '”اے لوگو! ہم نے تمہیں ایک مرد اور عورت سے پیدا کیا اور تمہیں قوموں اور قبیلوں میں تقسیم کیا تاکہ تم ایک دوسرے کو پہچانو۔ بے شک اللہ کے نزدیک تم میں سب سے عزت والا وہ ہے جو سب سے زیادہ پرہیزگار ہے۔“',
        insight: 'اسلام نے خطبہ حجۃ الوداع میں رنگ و نسل کے تمام بتوں کو پاش پاش کر کے تقویٰ کو عظمت کا معیار قرار دیا۔',
        prompt: 'سورۃ الحجرات اور خطبہ حجۃ الوداع کی روشنی میں نسلی امتیاز کے خاتمے اور عالمگیر مساوات پر تفصیلی روشنی ڈالیں۔',
      },
      tr: {
        title: 'Evrensel Eşitlik ve Irkçılığın Reddi',
        text: '"Ey insanlar! Şüphe yok ki, biz sizi bir erkek ve bir dişiden yarattık ve birbirinizi tanımanız için sizi milletlere ve kabilelere ayırdık. Allah katında en değerli olanınız, O\'na karşı en çok takva sahibi olanınızdır."',
        insight: 'Veda Hutbesi\'nde Hz. Muhammed (sav): "Arabın Aceme, beyazın siyaha takva dışında üstünlüğü yoktur" buyurarak evrensel eşitliği ilan etmiştir.',
        prompt: 'Hucurat Suresi 13. ayet ve Veda Hutbesi ışığında İslam\'ın ırkçılığı nasıl ortadan kaldırdığını açıklayın.',
      },
      id: {
        title: 'Kesetaraan Universal dan Anti Rasisme',
        text: '"Wahai manusia! Sungguh, Kami telah menciptakan kamu dari seorang laki-laki dan seorang perempuan, kemudian Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal. Sesungguhnya yang paling mulia di antara kamu di sisi Allah ialah orang yang paling bertakwa."',
        insight: 'Islam menolak diskriminasi rasial; kemuliaan sejati di hadapan Tuhan hanya diukur dari ketakwaan dan kebaikan budi pekerti.',
        prompt: 'Jelaskan bagaimana Islam menghapuskan rasisme dan diskriminasi suku melalui Surah Al-Hujurat 49:13 dan Khotbah Wada.',
      },
      es: {
        title: 'Igualdad Universal y Erradicación del Racismo',
        text: '"¡Oh, humanos! Os hemos creado a partir de un varón y de una mujer, y os hemos constituido en pueblos y tribus para que os reconozcáis. En verdad, el más noble de vosotros ante Al-lah es el más piadoso."',
        insight: 'El Profeta proclamó en su Sermón de Despedida la igualdad absoluta: ningún blanco es superior a un negro ni ningún árabe sobre un no árabe.',
        prompt: 'Describa cómo el Islam abolió el racismo y las castas a través de la Sura Al-Huyurat 49:13 y el Sermón de Despedida.',
      },
      fr: {
        title: 'Égalité Universelle et Refus du Racisme',
        text: '"Ô hommes ! Nous vous avons créés d\'un mâle et d\'une femelle, et Nous avons fait de vous des nations et des tribus, pour que vous vous entre-connaissiez. Le plus noble d\'entre vous, auprès d\'Allah, est le plus pieux."',
        insight: 'L\'Islam a proclamé dès le 7ème siècle l\'égalité parfaite de toutes les races humaines sans distinction de couleur.',
        prompt: 'Expliquez comment l\'Islam a éradiqué le racisme et les hiérarchies ethniques selon la Sourate Al-Hujurat 49:13.',
      },
    },
  },
  {
    id: 'cosmic-expansion',
    topic: 'Science & Cosmic Fine-Tuning',
    arabicAyah: 'وَالسَّمَاءَ بَنَيْنَاهَا بِأَيْدٍ وَإِنَّا لَمُوسِعُونَ • أَوَلَمْ يَرَ الَّذِينَ كَفَرُوا أَنَّ السَّمَاوَاتِ وَالْأَرْضَ كَانَتَا رَتْقًا فَفَتَقْنَاهُمَا',
    reference: 'Surah Adh-Dhariyat (51:47) & Al-Anbiya (21:30)',
    translations: {
      en: {
        title: 'The Expanding Universe & Primordial Origin',
        text: '"And the heaven We constructed with strength, and indeed, We are expanding it." (51:47) / "The heavens and the earth were a joined entity, and We separated them." (21:30)',
        insight: 'Centuries before Edwin Hubble discovered galactic redshift and modern astrophysics confirmed the Big Bang and cosmic acceleration, the Qur\'an described cosmic expansion and primordial singularity.',
        prompt: 'Present a scholarly breakdown of the Quranic descriptions of cosmic singularity (21:30) and expanding space (51:47) in dialogue with modern astrophysics.',
      },
      bn: {
        title: 'মহাবিশ্বের সম্প্রসারণ ও আদি মহাবিস্ফোরণ',
        text: '“আমি নিজ শক্তিতে আকাশমণ্ডল সৃষ্টি করেছি এবং নিশ্চয়ই আমি একে নিরন্তর সম্প্রসারিত করছি।” (৫১:৪৭) / “আকাশমণ্ডল ও পৃথিবী একত্রে সংলগ্ন ছিল, অতঃপর আমি উভয়কে পৃথক করে দিলাম।” (২১:৩০)',
        insight: 'এডউইন হাবল ও আধুনিক জ্যোতির্বিজ্ঞান মহাবিশ্বের সম্প্রসারণ আবিষ্কার করার ১৪০০ বছর আগেই কুরআনে সুস্পষ্টভাবে মহাজাগতিক সম্প্রসারণের বর্ণনা দেওয়া হয়েছিল।',
        prompt: 'মহাবিশ্বের আদি মহাবিস্ফোরণ (২১:৩০) ও মহাশূন্যের নিরন্তর সম্প্রসারণ (৫১:৪৭) নিয়ে আধুনিক পদার্থবিজ্ঞানের সাথে আল-কুরআনের নিখুঁত সামঞ্জস্য ব্যাখ্যা করুন।',
      },
      ar: {
        title: 'تمدد الكون والنشأة الأولى في القرآن',
        text: '«والسماء بنيناها بأيد وإنا لموسعون» (الذاريات: 47) • «أولم ير الذين كفروا أن السماوات والأرض كانتا رتقاً ففتقناهما» (الأنبياء: 30)',
        insight: 'وصف القرآن الكريم حقيقة تمدد الكون والانفجار الكوني العظيم قبل قرون طويلة من اكتشافات علم الفلك والفيزياء الحديثة.',
        prompt: 'اشرح الإعجاز الكوني في تمدد الكون ونشأته من الرتق إلى الفتق استناداً للآيات الكريمة والفيزياء الفلكية المعاصرة.',
      },
      ur: {
        title: 'کائنات کی وسعت اور ابتدائی تخلیق',
        text: '”اور آسمان کو ہم نے اپنے ہاتھوں سے بنایا اور ہم ہی اسے وسعت دینے والے ہیں۔“ (۵۱:۴۷)',
        insight: 'جدید فلکیات کی دریافت سے صدیوں قبل قرآن مجید نے کائنات کے مسلسل پھیلنے کی واضح خبر دی تھی۔',
        prompt: 'سورۃ الذاریات ۵۱:۴۷ اور سورۃ الانبیاء ۲۱:۳۰ کے تناظر میں کائنات کی توسیع اور بگ بینگ پر سائنسی و قرآنی تجزیہ پیش کریں۔',
      },
      tr: {
        title: 'Genişleyen Evren ve Kozmik Yaratılış',
        text: '"Göğü kendi ellerimizle biz kurduk ve biz onu elbette genişletmekteyiz." (Zariyat: 47)',
        insight: 'Modern astrofiziğin evrenin genişlediğini keşfetmesinden 14 asır önce Kur\'an-ı Kerim bu kozmolojik gerçeği bildirmiştir.',
        prompt: 'Zariyat 47 ve Enbiya 30 ayetleri ışığında Kur\'an\'ın kozmolojik ve bilimsel mucizelerini açıklayın.',
      },
      id: {
        title: 'Alam Semesta yang Mengembang',
        text: '"Dan langit itu Kami bangun dengan kekuasaan (Kami) dan sesungguhnya Kami benar-benar meluaskannya." (Az-Zariyat: 47)',
        insight: 'Al-Qur\'an telah menjelaskan perluasan alam semesta jauh sebelum teleskop modern dan astronomi menemukan pergeseran merah galaksi.',
        prompt: 'Jelaskan kesesuaian antara penemuan astrofisika modern tentang pemuaian alam semesta dan ayat-ayat Al-Qur\'an.',
      },
      es: {
        title: 'La Expansión del Universo y la Ciencia',
        text: '"Y el cielo lo construimos con poder, y por cierto que lo estamos expandiendo continuamente." (51:47)',
        insight: 'El Corán describió la expansión del cosmos catorce siglos antes de los descubrimientos astronómicos modernos.',
        prompt: 'Explique la asombrosa concordancia entre la astrofísica moderna de la expansión cósmica y las aleyas del Corán.',
      },
      fr: {
        title: 'L\'Expansion de l\'Univers et la Science',
        text: '"Le ciel, Nous l\'avons construit par Notre puissance et Nous l\'étendons constamment dans l\'immensité." (51:47)',
        insight: 'Le Coran a mentionné l\'expansion constante de l\'univers bien avant la découverte du décalage vers le rouge par Hubble.',
        prompt: 'Présentez les correspondances scientifiques entre l\'astrophysique moderne et les versets coraniques sur l\'univers.',
      },
    },
  },
  {
    id: 'jesus-in-islam',
    topic: 'Jesus (Isa AS) in Islam',
    arabicAyah: 'إِذْ قَالَتِ الْمَلَائِكَةُ يَا مَرْيَمُ إِنَّ اللَّهَ يُبَشِّرُكِ بِكَلِمَةٍ مِّنْهُ اسْمُهُ الْمَسِيحُ عِيسَى ابْنُ مَرْيَمَ وَجِيهًا فِي الدُّنْيَا وَالْآخِرَةِ',
    reference: 'Surah Ali \'Imran (3:45)',
    translations: {
      en: {
        title: 'Jesus (Isa AS): Honored Messiah & Noble Prophet',
        text: '"[And mention] when the angels said, \'O Mary, indeed Allah gives you good tidings of a word from Him, whose name will be the Messiah, Jesus, the son of Mary - distinguished in this world and the Hereafter.\'"',
        insight: 'Muslims love and revere Jesus (peace be upon him) as one of the greatest Messengers of God, born miraculously of the virgin Mary, performing miracles by God\'s leave, and preaching pure devotion to the One Creator.',
        prompt: 'How does Islam honor Jesus (Isa AS) and Mary (Maryam AS), and how can Muslims and Christians bridge understanding around monotheism with love and respect?',
      },
      bn: {
        title: 'হযরত ঈসা (আ.): সম্মানিত মসীহ ও মহান নবী',
        text: '“ফেরেশতারা যখন বললো: হে মারইয়াম! নিশ্চয় আল্লাহ তোমাকে তাঁর পক্ষ থেকে একটি বাণীর সুসংবাদ দিচ্ছেন, যাঁর নাম মসীহ ঈসা ইবনে মারইয়াম; যিনি ইহকাল ও পরকালে মহা সম্মানিত এবং আল্লাহর সান্নিধ্যপ্রাপ্তদের একজন।”',
        insight: 'মুসলমানগণ হযরত ঈসা (আ.) ও কুমারী মারইয়াম (আ.)-কে হৃদয়ের গভীর থেকে ভালোবাসেন ও শ্রদ্ধা করেন। ইসলামে ঈসা (আ.) আল্লাহর অন্যতম শ্রেষ্ঠ রাসূল ও মসীহ।',
        prompt: 'ইসলাম কীভাবে হযরত ঈসা (আ.) ও মা মারইয়ামকে সর্বোচ্চ শ্রদ্ধা করে এবং খ্রিস্টান ভাই-বোনদের সাথে তাওহীদের সেতুবন্ধন কীভাবে তৈরি করা যায় তা বুঝিয়ে বলুন।',
      },
      ar: {
        title: 'عيسى عليه السلام: المسيح ورسول الله المعظم',
        text: '«إذ قالت الملائكة يا مريم إن الله يبشرك بكلمة منه اسمه المسيح عيسى ابن مريم وجيهاً في الدنيا والآخرة ومن المقربين»',
        insight: 'يؤمن المسلمون بعيسى عليه السلام نبياً ورسولاً عظيماً ولد من العذراء البتول مريم بمعجزة إلهية، ودعا إلى عبادة الله وحده.',
        prompt: 'وضح منزلة المسيح عيسى ابن مريم وأمه البتول في القرآن الكريم وكيف يبني الإسلام جسور الحوار مع المسيحيين بالمحبة والحكمة.',
      },
      ur: {
        title: 'حضرت عیسیٰ علیہ السلام: اللہ کے برگزیدہ رسول و مسیح',
        text: '”جب فرشتوں نے کہا: اے مریم! اللہ تجھے اپنے ایک کلمے کی خوشخبری دیتا ہے جس کا نام مسیح عیسیٰ ابن مریم ہے، وہ دنیا اور آخرت میں معزز ہوگا۔“',
        insight: 'مسلمان حضرت عیسیٰ علیہ السلام کو اللہ کا عظیم الشان رسول اور مسیح مانتے ہیں جو خالص توحید کی دعوت لے کر آئے۔',
        prompt: 'قرآن مجید میں حضرت عیسیٰ اور بی بی مریم کے مقام اور مسیحی احباب سے بامقصد و محترمانہ گفتگو کے اصول بیان کریں۔',
      },
      tr: {
        title: 'Hz. İsa (as): Saygın Mesih ve Yüce Peygamber',
        text: '"Melekler şöyle demişti: Ey Meryem! Allah sana kendisinden bir kelimeyi müjdeliyor ki, adı Meryem oğlu İsa Mesih\'tir; dünyada da ahirette de itibarlıdır."',
        insight: 'Müslümanlar Hz. İsa\'ya ve Hz. Meryem\'e derin bir sevgi ve hürmetle inanır; onun Allah\'ın ulu\'l-azm bir peygamberi olduğunu tasdik ederler.',
        prompt: 'İslam\'da Hz. İsa ve Hz. Meryem\'in yeri ile Hristiyanlarla saygı temelinde diyalog kurma yollarını anlatın.',
      },
      id: {
        title: 'Nabi Isa AS: Al-Masih yang Mulia dan Rasul Allah',
        text: '"(Ingatlah), ketika para malaikat berkata, \'Wahai Maryam! Sesungguhnya Allah menyampaikan kabar gembira kepadamu tentang sebuah kalimat dari-Nya, namanya Al-Masih Isa putra Maryam, seorang terkemuka di dunia dan di akhirat.\'"',
        insight: 'Umat Islam mencintai dan mengimani Nabi Isa AS sebagai salah satu rasul terbesar yang lahir secara mukjizat dari Maryam yang suci.',
        prompt: 'Jelaskan kedudukan Nabi Isa AS dan ibunya Maryam dalam Islam serta bagaimana berdialog penuh hikmah dengan umat Kristen.',
      },
      es: {
        title: 'Jesús (Isa AS): El Mesías Honrado y Noble Profeta',
        text: '"Cuando los ángeles dijeron: \'¡Oh, María! Al-lah te albricia con una palabra Suya; su nombre será el Mesías, Jesús hijo de María, noble en esta vida y en la otra.\'"',
        insight: 'Los musulmanes aman y veneran a Jesús como un gran profeta y el Mesías nacido milagrosamente de la virgen María.',
        prompt: 'Explique cómo el Islam honra a Jesús (Isa) y María (Maryam) y cómo tender puentes de comprensión con la comunidad cristiana.',
      },
      fr: {
        title: 'Jésus (Issa AS) : Le Messie Honoré et Noble Prophète',
        text: '"(Rappelle-toi) quand les Anges dirent : \'Ô Marie, voilà qu\'Allah t\'annonce une parole de Sa part : son nom sera le Messie, Issa, fils de Marie, illustre ici-bas comme dans l\'au-delà.\'"',
        insight: 'Les musulmans aiment et respectent profondément Jésus comme un des plus éminents Messagers de Dieu.',
        prompt: 'Comment l\'Islam honore-t-il Jésus (Issa) et Marie (Maryam), et comment dialoguer avec respect et amour avec les chrétiens?',
      },
    },
  },
  {
    id: 'infinite-mercy',
    topic: 'Overcoming Despair & Infinite Mercy',
    arabicAyah: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا',
    reference: 'Surah Az-Zumar (39:53)',
    translations: {
      en: {
        title: 'Never Despair: The Boundless Ocean of Divine Mercy',
        text: '"Say, \'O My servants who have transgressed against themselves [by sinning], do not despair of the mercy of Allah. Indeed, Allah forgives all sins. Indeed, it is He who is the Forgiving, the Merciful.\'"',
        insight: 'No matter what past mistakes or guilt a person carries, the door of repentance is always wide open. God\'s mercy encompasses all things.',
        prompt: 'Explain the boundless mercy of Allah from Surah Az-Zumar 39:53, offering hope, healing, and guidance for anyone burdened with guilt or spiritual anxiety.',
      },
      bn: {
        title: 'কখনও নিরাশ হবেন না: আল্লাহর অসীম ক্ষমার দরজা',
        text: '“বলুন: হে আমার বান্দাগণ, যারা নিজেদের প্রতি অবিচার করেছ! তোমরা আল্লাহর রহমত থেকে কখনো নিরাশ হয়ো না। নিশ্চয়ই আল্লাহ সমস্ত গুনাহ ক্ষমা করে দেন। নিশ্চয়ই তিনি পরম ক্ষমাশীল, পরম দয়ালু।”',
        insight: 'অতীতের ভুল বা গুনাহ যতই হোক না কেন, অনুতাপের মাধ্যমে আল্লাহর ক্ষমাশীলতার মহাসমুদ্রে ফেরা সবসময় সম্ভব।',
        prompt: 'সূরা যুমার ৩৯:৫৩-এর আলোকে আল্লাহর অসীম রহমত, ক্ষমা এবং অন্তরের হতাশা দূর করার আত্মিক পথনির্দেশ ব্যাখ্যা করুন।',
      },
      ar: {
        title: 'لا تقنطوا: سعة رحمة الله ومغفرته لكل ذنب',
        text: '«قل يا عبادي الذين أسرفوا على أنفسهم لا تقنطوا من رحمة الله إن الله يغفر الذنوب جميعاً إنه هو الغفور الرحيم»',
        insight: 'باب التوبة مفتوح دائماً لكل إنسان، ورحمة الله وسعت كل شيء ولا ييأس من روح الله إلا القوم الكافرون.',
        prompt: 'اشرح معاني الرحمة الإلهية الواسعة في سورة الزمر 53 وكيف تبث الطمأنينة والأمل في قلوب المذنبين والتائبين.',
      },
      ur: {
        title: 'اللہ کی رحمت سے کبھی مایوس نہ ہوں',
        text: '”فرما دیجیے: اے میرے بندو جنہوں نے اپنی جانوں پر زیادتی کی ہے! اللہ کی رحمت سے ناامید نہ ہو، بے شک اللہ تمام گناہوں کو معاف فرما دیتا ہے۔“',
        insight: 'انسان کتنے ہی گناہوں کا بوجھ تلے دبا ہو، سچی توبہ کے ساتھ اللہ کی رحمت کا دروازہ ہمیشہ کھلا رہتا ہے۔',
        prompt: 'سورۃ الزمر ۳۹:۵۳ کی روشنی میں اللہ تعالیٰ کی بے پایاں رحمت اور توبہ و استغفار کی برکات پر روشنی ڈالیں۔',
      },
      tr: {
        title: 'Asla Ümitsizliğe Düşmeyin: İlahi Rahmetin Sonsuzluğu',
        text: '"De ki: Ey kendi nefisleri aleyhine haddi aşan kullarım! Allah\'ın rahmetinden ümit kesmeyin. Çünkü Allah bütün günahları bağışlar."',
        insight: 'İslam\'da geçmişteki hatalar ne olursa olsun tövbe kapısı her an açıktır; Allah\'ın rahmeti her şeyi kuşatmıştır.',
        prompt: 'Zümer Suresi 53. ayet temelinde Allah\'ın sonsuz merhametini ve ümitsizlikten kurtulma yollarını anlatın.',
      },
      id: {
        title: 'Jangan Berputus Asa dari Rahmat Allah',
        text: '"Katakanlah, \'Wahai hamba-hamba-Ku yang melampaui batas terhadap diri mereka sendiri! Janganlah kamu berputus asa dari rahmat Allah. Sesungguhnya Allah mengampuni dosa-dosa semuanya.\'"',
        insight: 'Pintu tobat selalu terbuka lebar bagi siapa pun; rahmat Allah jauh lebih luas daripada dosa-dosa manusia.',
        prompt: 'Jelaskan luasnya ampunan dan rahmat Allah dalam Surah Az-Zumar 39:53 bagi mereka yang sedang mencari ketenangan hati.',
      },
      es: {
        title: 'Nunca Desesperes: La Infinita Misericordia de Dios',
        text: '"Di: ¡Oh, siervos míos que os habéis excedido en contra de vosotros mismos! No desesperéis de la misericordia de Al-lah; en verdad, Al-lah perdona todos los pecados."',
        insight: 'Sin importar los errores pasados, la puerta del perdón está siempre abierta para el corazón sincero.',
        prompt: 'Explique la inmensa misericordia de Dios según la Sura Az-Zumar 39:53 y cómo sanar la culpa espiritual.',
      },
      fr: {
        title: 'Ne Désespérez Jamais : L\'Infinie Miséricorde Divine',
        text: '"Dis : \'Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde d\'Allah. Car Allah pardonne tous les péchés.\'"',
        insight: 'La porte du repentir reste constamment ouverte; la miséricorde de Dieu surpasse toute faute humaine.',
        prompt: 'Expliquez la portée de la miséricorde divine dans la Sourate Az-Zumar 39:53 pour surmonter le désespoir.',
      },
    },
  },
];

export function InternationalDawahModal({
  isOpen,
  onClose,
  onSelectPrompt,
  currentLanguage,
  onSelectLanguage,
}: InternationalDawahModalProps) {
  const [activeTab, setActiveTab] = useState<'principles' | 'gorap' | 'shahada' | 'cards' | 'misconceptions'>('principles');
  const [copiedCardId, setCopiedCardId] = useState<string | null>(null);
  const [copiedShahada, setCopiedShahada] = useState(false);

  if (!isOpen) return null;

  const handleCopyCard = (card: DawahCardData) => {
    const cardLang = card.translations[currentLanguage] || card.translations.en;
    const textToCopy = `✨ ${cardLang.title}\n\n📖 ${card.arabicAyah}\n[${card.reference}]\n\n"${cardLang.text}"\n\n💡 ${cardLang.insight}\n\n🕊️ Shared via The AI Da'ee Global Dawah Portal`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedCardId(card.id);
    setTimeout(() => setCopiedCardId(null), 2500);
  };

  const getWhatsAppShareUrl = (card: DawahCardData) => {
    const cardLang = card.translations[currentLanguage] || card.translations.en;
    const textToShare = encodeURIComponent(
      `✨ *${cardLang.title}*\n\n📖 ${card.arabicAyah}\n_${card.reference}_\n\n"${cardLang.text}"\n\n💡 *${cardLang.insight}*\n\n🕊️ Discover the Peace of Islam: ${window.location.href}`
    );
    return `https://api.whatsapp.com/send?text=${textToShare}`;
  };

  const getTwitterShareUrl = (card: DawahCardData) => {
    const cardLang = card.translations[currentLanguage] || card.translations.en;
    const textToShare = encodeURIComponent(
      `🕊️ ${cardLang.title}\n\n"${cardLang.text}" — ${card.reference}\n\n#Islam #Peace #Tawheed #Dawah`
    );
    return `https://twitter.com/intent/tweet?text=${textToShare}&url=${encodeURIComponent(window.location.href)}`;
  };

  const handleCopyShahada = () => {
    const shahadaText = `أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ ٱللَّٰهِ\n\n"Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan rasulullah"\n\n"I bear witness that there is no god worthy of worship except Allah, and I bear witness that Muhammad is the Messenger of Allah."`;
    navigator.clipboard.writeText(shahadaText);
    setCopiedShahada(true);
    setTimeout(() => setCopiedShahada(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-[#FFFFFF] rounded-2xl sm:rounded-3xl shadow-2xl border border-[#D5C7AD] flex flex-col max-h-[92vh] overflow-hidden text-[#2D281E]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#102B23] via-[#16382E] to-[#102B23] text-white p-4 sm:p-6 flex items-start justify-between relative overflow-hidden border-b border-[#234F42]">
          <div className="flex items-start gap-3.5 relative z-10">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#E6D4B8]/15 border border-[#E6D4B8]/30 flex items-center justify-center text-[#E6D4B8] shrink-0 shadow-inner">
              <Globe2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-2xl font-serif font-bold text-[#F5EDE0] tracking-tight">
                  Global International Dawah & Shahada Portal
                </h2>
                <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-[#E6D4B8] text-[#14342B]">
                  Surah An-Nahl 16:125
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#B4C9BE] mt-1 font-sans max-w-2xl">
                Spreading the pristine message of Islam with wisdom (الحكمة), beautiful counsel (الموعظة الحسنة), and authentic proofs to humanity worldwide.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-xl text-[#DFD7C8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 z-10"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Global Language Selector Bar */}
        <div className="bg-[#0C241D] px-4 sm:px-6 py-2 border-b border-[#1E453A] flex items-center justify-between gap-2 overflow-x-auto text-xs">
          <div className="flex items-center gap-1.5 shrink-0 text-[#B7CAC0] font-medium">
            <Globe2 className="w-3.5 h-3.5 text-[#E6D4B8]" />
            <span>Active Dawah Language:</span>
          </div>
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
                      : 'bg-white/10 text-[#DDD4C4] hover:bg-white/20'
                  }`}
                >
                  <span>{langItem.flag}</span>
                  <span>{langItem.nativeName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#E8DEC8] bg-[#FAF6F0] px-3 sm:px-6 pt-3 gap-1 sm:gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('principles')}
            className={`px-3 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer border-t border-x shrink-0 ${
              activeTab === 'principles'
                ? 'bg-white text-[#14342B] border-[#E8DEC8] border-b-transparent shadow-xs -mb-px'
                : 'text-[#6B6252] hover:text-[#14342B] border-transparent hover:bg-white/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#9A7338]" />
            <span>Prophetic Dawah Code</span>
          </button>

          <button
            onClick={() => setActiveTab('gorap')}
            className={`px-3 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer border-t border-x shrink-0 ${
              activeTab === 'gorap'
                ? 'bg-white text-[#14342B] border-[#E8DEC8] border-b-transparent shadow-xs -mb-px'
                : 'text-[#6B6252] hover:text-[#14342B] border-transparent hover:bg-white/50'
            }`}
          >
            <Compass className="w-4 h-4 text-[#183B2B]" />
            <span>GORAP Framework</span>
          </button>

          <button
            onClick={() => setActiveTab('shahada')}
            className={`px-3 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer border-t border-x shrink-0 ${
              activeTab === 'shahada'
                ? 'bg-white text-[#14342B] border-[#E8DEC8] border-b-transparent shadow-xs -mb-px'
                : 'text-[#6B6252] hover:text-[#14342B] border-transparent hover:bg-white/50'
            }`}
          >
            <Heart className="w-4 h-4 text-[#A84828]" />
            <span>Shahada & Embracing Islam</span>
          </button>

          <button
            onClick={() => setActiveTab('cards')}
            className={`px-3 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer border-t border-x shrink-0 ${
              activeTab === 'cards'
                ? 'bg-white text-[#14342B] border-[#E8DEC8] border-b-transparent shadow-xs -mb-px'
                : 'text-[#6B6252] hover:text-[#14342B] border-transparent hover:bg-white/50'
            }`}
          >
            <Share2 className="w-4 h-4 text-[#18483B]" />
            <span>Global Dawah Cards</span>
          </button>

          <button
            onClick={() => setActiveTab('misconceptions')}
            className={`px-3 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer border-t border-x shrink-0 ${
              activeTab === 'misconceptions'
                ? 'bg-white text-[#14342B] border-[#E8DEC8] border-b-transparent shadow-xs -mb-px'
                : 'text-[#6B6252] hover:text-[#14342B] border-transparent hover:bg-white/50'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#655848]" />
            <span>Clear Misconceptions</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 bg-white">
          {/* TAB 1: PROPHETIC DAWAH CODE */}
          {activeTab === 'principles' && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FAF5EC] to-[#F3ECE0] border border-[#E4D7C2]">
                <div className="flex items-center gap-2 text-[#855D28] font-bold text-xs uppercase tracking-wider mb-2">
                  <Award className="w-4 h-4" />
                  <span>The 5 Divine Pillars of Spreading Islam</span>
                </div>
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#14342B]">
                  How the Qur’an Guides International Dawah
                </h3>
                <p className="text-xs sm:text-sm text-[#5B5446] mt-1 leading-relaxed">
                  In Surah An-Nahl (16:125), Allah defines the absolute gold standard for calling humanity to the truth: with <span className="font-semibold text-[#14342B]">Hikmah (Wisdom & Reason)</span>, <span className="font-semibold text-[#14342B]">Maw’izah Hasanah (Good Counsel & Sincere Empathy)</span>, and <span className="font-semibold text-[#14342B]">Mujadalah bil-Lati hiya Ahsan (Excellence in Dialogue)</span>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8FAF9] border border-[#D5E5DC] space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#14342B] text-sm">
                    <Sparkles className="w-4 h-4 text-[#B88728]" />
                    <span>1. Al-Hikmah (Wisdom & First Principles)</span>
                  </div>
                  <p className="text-xs text-[#52625A] leading-relaxed">
                    Never use circular logic ("It is true because the Qur'an says so") with someone who does not yet believe in the Qur'an. Establish truth first through universal logic, causality, fine-tuning, and intuitive everyday analogies.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FDF9F5] border border-[#EBDCCB] space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#14342B] text-sm">
                    <Heart className="w-4 h-4 text-[#A84828]" />
                    <span>2. Al-Maw’izah Al-Hasanah (Gentle Compassion)</span>
                  </div>
                  <p className="text-xs text-[#63574A] leading-relaxed">
                    Treat non-Muslims as brothers and sisters in humanity (الإخوة في الإنسانية). Speak with warmth, humility, and sincerity; never with arrogance, harshness, or triumphalism.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FBF9F6] border border-[#E8DEC8] space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#14342B] text-sm">
                    <Scale className="w-4 h-4 text-[#655848]" />
                    <span>3. Al-Mujadalah bil-Lati Hiya Ahsan</span>
                  </div>
                  <p className="text-xs text-[#5A5344] leading-relaxed">
                    Always address the argument, never attack or insult the person. Steel-man the skeptic's concerns with honesty, acknowledge difficult questions, and refute fallacies with calm intellectual dignity.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F5F9FB] border border-[#D1E5EE] space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#14342B] text-sm">
                    <ShieldCheck className="w-4 h-4 text-[#285873]" />
                    <span>4. No Compulsion in Religion (2:256)</span>
                  </div>
                  <p className="text-xs text-[#475C68] leading-relaxed">
                    "La Ikraha fid-Deen" — Dawah is solely an invitation and clear conveyance (Balagh). Hearts cannot be coerced; ultimate guidance (Hidayah) belongs exclusively to Allah.
                  </p>
                </div>
              </div>

              {/* Action Prompt */}
              <div className="p-4 rounded-xl bg-[#14342B] text-white flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <h4 className="font-serif font-bold text-sm text-[#F0E4D2]">
                    Explore the Comprehensive Dawah Charter with AI
                  </h4>
                  <p className="text-xs text-[#A8C2B6] mt-0.5">
                    Learn the 11 pillars of Hikmah Dawah Mode for inter-faith dialogue.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onSelectPrompt(
                      'সূরা আন-নাহল ১৬:১২৫-এর আলোকে ইসলামে আন্তর্জাতিক দাওয়াহর মূল নীতিমালা (হিকমাহ, উত্তম উপদেশ ও সুন্দরতম বিতর্ক) এবং অমুসলিমদের সাথে প্রজ্ঞাপূর্ণ ও মানবিক আচরণের বিধান দলীলসহ ব্যাখ্যা করুন।'
                    );
                    onClose();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#E6D4B8] hover:bg-[#F2E4CD] text-[#14342B] font-bold text-xs transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 shadow-xs"
                >
                  <span>Explore in Chat</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: GORAP FRAMEWORK */}
          {activeTab === 'gorap' && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-4 rounded-2xl bg-[#F6F9F7] border border-[#D5E5DC]">
                <div className="flex items-center gap-2 text-[#183B2B] font-bold text-xs uppercase tracking-wider mb-1">
                  <Compass className="w-4 h-4" />
                  <span>The Universal 5-Step Dawah Framework</span>
                </div>
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#14342B]">
                  GORAP: From Zero to Full Certainty
                </h3>
                <p className="text-xs sm:text-sm text-[#4E6157] mt-1 leading-relaxed">
                  Used by the world’s leading international Dawah educators to systematically guide any open-minded seeker through logic, history, and spiritual reflection.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    step: 'G',
                    title: 'God’s Existence (স্রষ্টার অনিবার্যতা)',
                    desc: 'Causality ($0 \neq 1$), cosmic fine-tuning of universal constants, and biological software code (DNA) proving an uncaused, supreme First Cause.',
                    prompt: 'Explain Step 1 of GORAP (God\'s Existence) using first principles, cosmological contingency, and fine-tuning without circular scripture citations.',
                  },
                  {
                    step: 'O',
                    title: 'Oneness / Tawheed (তাওহীদ ও একত্ববাদ)',
                    desc: 'Occam\'s razor, the unity of cosmic physical laws, and the logical impossibility of multiple competing deities (Surah Al-Anbiya 21:22).',
                    prompt: 'Explain Step 2 of GORAP (Oneness/Tawheed) demonstrating why the Creator must be strictly One, indivisible, and free from partners.',
                  },
                  {
                    step: 'R',
                    title: 'Revelation / Al-Qur’an (পবিত্র কুরআন)',
                    desc: 'Textual preservation across 1,400 years, inimitable literary challenge, profound psychological impact, and historical/cosmic corroborations.',
                    prompt: 'Explain Step 3 of GORAP (Revelation) presenting the unshakeable evidence of the Quran\'s divine origin and manuscript preservation.',
                  },
                  {
                    step: 'A',
                    title: 'And Prophethood / Muhammad ﷺ (নবুওয়াত)',
                    desc: 'The flawless moral character (Al-Amin), lack of material worldly ambition, fulfilled prophecies, and historical corroborations of Prophet Muhammad ﷺ.',
                    prompt: 'Explain Step 4 of GORAP (Prophethood) presenting the triple-dilemma (Liar, Deluded, or Truthful Messenger) regarding Muhammad ﷺ.',
                  },
                  {
                    step: 'P',
                    title: 'Purpose of Life & Afterlife (আখেরাত ও উদ্দেশ্য)',
                    desc: 'Human moral accountability, why suffering exists as an exam hall, and the necessity of ultimate divine justice in the Hereafter.',
                    prompt: 'Explain Step 5 of GORAP (Purpose and Afterlife) resolving the problem of suffering and showing why accountability gives life meaning.',
                  },
                ].map((item, idx) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-xl bg-white border border-[#E3DCCE] hover:border-[#183B2B]/40 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#14342B] text-[#E6D4B8] font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#14342B]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#635E52] mt-0.5 leading-relaxed max-w-xl">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        onSelectPrompt(item.prompt);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF4E6] hover:bg-[#F2E6CD] text-[#855D28] border border-[#E0C9A6] text-xs font-semibold transition-colors cursor-pointer shrink-0 flex items-center gap-1 self-end sm:self-center"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SHAHADA & EMBRACING ISLAM */}
          {activeTab === 'shahada' && (
            <div className="space-y-6 animate-fade-in">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#102B23] to-[#1B4B3D] text-white text-center space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6D4B8]/20 text-[#E6D4B8] text-xs font-semibold border border-[#E6D4B8]/30">
                  <Heart className="w-3.5 h-3.5 fill-[#E6D4B8]/30" />
                  <span>Declaration of Faith (الشهادة)</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-serif font-bold text-[#F8EFE4]">
                  Embracing Islam: The Declaration of Truth
                </h3>
                <div className="p-4 rounded-xl bg-white/10 border border-white/15 my-2">
                  <p className="text-base sm:text-2xl font-arabic font-bold text-[#F5EDE0] leading-loose">
                    أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ ٱللَّٰهِ
                  </p>
                  <p className="text-xs sm:text-sm text-[#D8E6DF] italic mt-2">
                    "Ash-hadu an la ilaha illallah, wa ash-hadu anna Muhammadan rasulullah"
                  </p>
                  <p className="text-xs sm:text-sm text-[#F5EDE0] font-medium mt-1">
                    "I bear witness that there is no god worthy of worship except Allah, and I bear witness that Muhammad is the Messenger of Allah."
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2 pt-2">
                  <button
                    onClick={handleCopyShahada}
                    className="px-4 py-2 rounded-xl bg-[#E6D4B8] hover:bg-[#F2E4CD] text-[#14342B] font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                  >
                    {copiedShahada ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-700" />
                        <span>Shahada Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Shahada Text & Transliteration</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Steps for New Muslims */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#E4D7C0] space-y-1.5">
                  <span className="text-xs font-bold text-[#8A6328] uppercase">Step 1</span>
                  <h4 className="text-sm font-bold text-[#14342B]">Sincere Intention (Niyyah)</h4>
                  <p className="text-xs text-[#5F5849] leading-relaxed">
                    Belief in your heart that the Creator is One and Muhammad is His final messenger. All past sins are completely wiped clean.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F6F9F7] border border-[#D2E4DA] space-y-1.5">
                  <span className="text-xs font-bold text-[#1E523C] uppercase">Step 2</span>
                  <h4 className="text-sm font-bold text-[#14342B]">Purification & Prayer</h4>
                  <p className="text-xs text-[#4F6156] leading-relaxed">
                    Take a shower (Ghusl) with joy, and begin learning the 5 daily prayers at a comfortable, gentle pace without pressure.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FAF4F2] border border-[#E9D5CF] space-y-1.5">
                  <span className="text-xs font-bold text-[#A84828] uppercase">Step 3</span>
                  <h4 className="text-sm font-bold text-[#14342B]">Gradual Growth (Tadrij)</h4>
                  <p className="text-xs text-[#67544F] leading-relaxed">
                    Islam is a lifelong journey of peace. Learn gradually, embrace community brotherhood/sisterhood, and stay close to wise mentors.
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  onSelectPrompt(
                    'আমি ইসলাম সম্পর্কে আগ্রহী এবং সত্য অনুসন্ধান করছি। একজন নতুন মানুষ হিসেবে ইসলাম গ্রহণের প্রক্রিয়া, মূল বিশ্বাস, শাহাদাহ পাঠ এবং প্রথম পদক্ষেপগুলো কীভাবে সহজে পালন করব তা দয়া ও প্রজ্ঞার সাথে বুঝিয়ে বলুন।'
                  );
                  onClose();
                }}
                className="w-full py-3 rounded-xl bg-[#14342B] hover:bg-[#1B453A] text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Start New Muslim AI Journey & Mentorship</span>
                <ArrowRight className="w-4 h-4 text-[#E6D4B8]" />
              </button>
            </div>
          )}

          {/* TAB 4: GLOBAL DAWAH CARDS */}
          {activeTab === 'cards' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-2 border-b border-[#EAE2D0]">
                <div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#14342B]">
                    One-Click Multilingual Dawah Cards
                  </h3>
                  <p className="text-xs text-[#635E52]">
                    Ready to share with non-Muslim colleagues, international friends, and social communities.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {GLOBAL_DAWAH_CARDS.map((card) => {
                  const cardLang = card.translations[currentLanguage] || card.translations.en;
                  const isCopied = copiedCardId === card.id;

                  return (
                    <div
                      key={card.id}
                      className="p-4 rounded-2xl bg-gradient-to-br from-[#FCFBF8] to-[#F7F3EB] border border-[#E2D8C6] hover:border-[#14342B]/40 transition-all flex flex-col justify-between space-y-3 shadow-xs"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#E8DFC8] text-[#554C3C]">
                            {card.topic}
                          </span>
                          <span className="text-[10px] text-[#7A705E] font-medium">
                            {card.reference}
                          </span>
                        </div>

                        <h4 className="text-sm font-serif font-bold text-[#14342B]">
                          {cardLang.title}
                        </h4>

                        <div className="p-2.5 rounded-xl bg-white border border-[#EADFCF]">
                          <p className="text-xs font-arabic text-[#24211A] leading-relaxed text-right">
                            {card.arabicAyah}
                          </p>
                          <p className="text-xs text-[#3E382E] italic mt-1.5 leading-normal">
                            {cardLang.text}
                          </p>
                        </div>

                        <p className="text-[11px] text-[#5C5546] leading-relaxed">
                          💡 {cardLang.insight}
                        </p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-[#EAE2D2]">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleCopyCard(card)}
                            className="p-1.5 rounded-lg bg-white hover:bg-[#F2ECE0] border border-[#D8CDBC] text-[#4A4234] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
                            title="Copy Dawah Card Text"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-[11px] text-emerald-700">Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span className="text-[11px]">Copy</span>
                              </>
                            )}
                          </button>

                          <a
                            href={getWhatsAppShareUrl(card)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#128C7E] text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1"
                            title="Share on WhatsApp"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>

                          <a
                            href={getTwitterShareUrl(card)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-black/5 hover:bg-black/10 border border-black/15 text-[#333333] text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1"
                            title="Share on X (Twitter)"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            <span>X</span>
                          </a>
                        </div>

                        <button
                          onClick={() => {
                            onSelectPrompt(cardLang.prompt);
                            onClose();
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-[#14342B] hover:bg-[#1C463A] text-white text-[11px] font-semibold transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                          title="Ask AI in Chat"
                        >
                          <span>Ask AI</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: CLEAR MISCONCEPTIONS */}
          {activeTab === 'misconceptions' && (
            <div className="space-y-4 animate-fade-in">
              <div className="p-4 rounded-2xl bg-[#FBF9F5] border border-[#E5DEC9]">
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#14342B]">
                  Dismantling Global Misconceptions with Truth & Evidence
                </h3>
                <p className="text-xs sm:text-sm text-[#5B5547] mt-1">
                  Equip yourself with the strongest scholarly and rational answers to top global doubts.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    title: '1. "Is Islam Spread by the Sword or Coercion?"',
                    answer: 'Surah Al-Baqarah 2:256 explicitly forbids forced conversion: "There is no compulsion in religion." Historical records prove the largest Muslim populations (Indonesia, Malaysia, West Africa) embraced Islam purely through merchants, ethics, and peaceful Dawah.',
                    prompt: 'কীভাবে প্রমাণ করা যায় যে ইসলাম তলোয়ারের জোরে নয় বরং চরিত্র, নৈতিকতা ও প্রজ্ঞার মাধ্যমে প্রসারিত হয়েছে? ইতিহাস ও কুরআনের দলীলসহ ব্যাখ্যা দিন।',
                  },
                  {
                    title: '2. "What is the True Status of Women in Islam?"',
                    answer: 'Islam gave women independent financial property ownership, inheritance rights, marriage consent, and educational dignity 1,400 years ago when European and world legal codes treated women as chattels.',
                    prompt: 'ইসলামে নারীর প্রকৃত মর্যাদা, অর্থনৈতিক স্বাধীনতা ও অধিকার সম্পর্কে পাশ্চাত্য ও অমুসলিমদের ভুল ধারণা খণ্ডন করে যুক্তি ও দলীলসহ আলোচনা করুন।',
                  },
                  {
                    title: '3. "Why Does God Allow Suffering and Evil in the World?"',
                    answer: 'Earth is not Jannah (Paradise)—it is an exam hall designed with moral free will and temporary tests. Without challenges, patience (Sabr), compassion, and justice have no meaning.',
                    prompt: 'আল্লাহ দয়াময় হলে দুনিয়ায় এত দুঃখ-কষ্ট ও অন্যায় কেন? ইসলামিক দর্শন ও থিওডিসির আলোকে এই সংশয়ের গভীর উত্তর দিন।',
                  },
                  {
                    title: '4. "Is the Holy Qur’an Truly Preserved Unchanged?"',
                    answer: 'The Quran is the only scripture memorized cover-to-cover by millions in its original Arabic language, matching 7th-century Birmingham and Topkapi manuscripts with zero textual variation.',
                    prompt: 'কুরআন যে গত ১৪০০ বছর ধরে সম্পূর্ণ অবিকৃত রয়েছে তার পাণ্ডুলিপি ও ঐতিহাসিক মুখস্থকরণের অকাট্য প্রমাণগুলো তুলে ধরুন।',
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white border border-[#E6DEC8] hover:border-[#14342B]/40 transition-all space-y-2 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#14342B]">
                        {item.title}
                      </h4>
                      <button
                        onClick={() => {
                          onSelectPrompt(item.prompt);
                          onClose();
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF4E6] hover:bg-[#F2E6CD] text-[#855D28] border border-[#E0C9A6] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        <span>Deep Dive</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                    <p className="text-xs text-[#5D5546] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#FAF7F2] px-4 sm:px-6 py-3 border-t border-[#E8DFC8] flex items-center justify-between text-xs text-[#6B6353]">
          <div className="flex items-center gap-1.5 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#855D28]" />
            <span>Dedicated to spreading authentic Islamic Dawah with wisdom & compassion worldwide.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-[#EDE6D8] hover:bg-[#E0D7C4] text-[#2C271E] font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
