/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeftIcon, 
  ChevronRightIcon, 
  PencilSquareIcon, 
  CheckIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  RocketLaunchIcon,
  DevicePhoneMobileIcon,
  LanguageIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';

// --- Types ---

type Language = 'uz' | 'en' | 'ru';

interface SlideData {
  id: number;
  layout: 'title' | 'list' | 'split' | 'grid' | 'contact' | 'team' | 'roadmap';
  icon?: React.ElementType;
  // Content keys (will be translated)
  titleKey: string;
  subtitleKey: string;
  bulletsKey: string[]; // For team, this represents names/roles placeholders
}

// --- Content & Translations ---

const SLIDES_CONFIG: SlideData[] = [
  {
    id: 1,
    layout: 'title',
    icon: ShieldCheckIcon,
    titleKey: 'slide1_title',
    subtitleKey: 'slide1_subtitle',
    bulletsKey: ['slide1_b1', 'slide1_b2', 'slide1_b3']
  },
  {
    id: 2,
    layout: 'list',
    icon: GlobeAltIcon,
    titleKey: 'slide2_title',
    subtitleKey: 'slide2_subtitle',
    bulletsKey: ['slide2_b1', 'slide2_b2', 'slide2_b3', 'slide2_b4']
  },
  {
    id: 3,
    layout: 'split',
    icon: ShieldCheckIcon,
    titleKey: 'slide3_title',
    subtitleKey: 'slide3_subtitle',
    bulletsKey: ['slide3_b1', 'slide3_b2', 'slide3_b3', 'slide3_b4']
  },
  {
    id: 4,
    layout: 'grid',
    icon: UserGroupIcon,
    titleKey: 'slide4_title',
    subtitleKey: 'slide4_subtitle',
    bulletsKey: ['slide4_b1', 'slide4_b2', 'slide4_b3', 'slide4_b4']
  },
  {
    id: 5,
    layout: 'list',
    icon: ChartBarIcon,
    titleKey: 'slide5_title',
    subtitleKey: 'slide5_subtitle',
    bulletsKey: ['slide5_b1', 'slide5_b2', 'slide5_b3', 'slide5_b4']
  },
  {
    id: 6,
    layout: 'split',
    icon: DevicePhoneMobileIcon,
    titleKey: 'slide6_title',
    subtitleKey: 'slide6_subtitle',
    bulletsKey: ['slide6_b1', 'slide6_b2', 'slide6_b3', 'slide6_b4']
  },
  {
    id: 7,
    layout: 'grid',
    icon: CurrencyDollarIcon,
    titleKey: 'slide7_title',
    subtitleKey: 'slide7_subtitle',
    bulletsKey: ['slide7_b1', 'slide7_b2', 'slide7_b3', 'slide7_b4']
  },
  {
    id: 8,
    layout: 'roadmap',
    icon: RocketLaunchIcon,
    titleKey: 'slide8_title',
    subtitleKey: 'slide8_subtitle',
    bulletsKey: ['slide8_b1', 'slide8_b2', 'slide8_b3', 'slide8_b4']
  },
  {
    id: 9,
    layout: 'team',
    icon: UserGroupIcon,
    titleKey: 'slide9_title',
    subtitleKey: 'slide9_subtitle',
    bulletsKey: ['slide9_b1', 'slide9_b2', 'slide9_b3'] // Represents team members
  },
  {
    id: 10,
    layout: 'contact',
    icon: UserGroupIcon,
    titleKey: 'slide10_title',
    subtitleKey: 'slide10_subtitle',
    bulletsKey: ['slide10_b1', 'slide10_b2', 'slide10_b3', 'slide10_b4']
  }
];

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  uz: {
    slide1_title: "SafeChat",
    slide1_subtitle: "Kiberxavfsizlik va Rivojlanish Ekotizimi",
    slide1_b1: "Sun'iy Intellekt (AI) himoyasidagi xavfsiz messenjer",
    slide1_b2: "Phishing va viruslardan 100% himoya",
    slide1_b3: "Foydali kontent va professional networking platformasi",
    
    slide2_title: "Mavjud Muammolar",
    slide2_subtitle: "Raqamli xavfsizlik va axborot sifati inqirozi",
    slide2_b1: "Kiberhujumlar: Har kuni 300,000+ yangi zararli fayllar tarqaladi.",
    slide2_b2: "Axborot 'Musori': Ijtimoiy tarmoqlarda vaqtni o'g'irlovchi foydasiz kontent.",
    slide2_b3: "Professional Muloqot Yo'qligi: Startaplar va mutaxassislar uchun maxsus muhit yo'q.",
    slide2_b4: "Firibgarlik: Guruh va kanallarda nazoratsiz phishing havolalari.",

    slide3_title: "Bizning Yechim",
    slide3_subtitle: "SafeChat – Xavfsiz va Aqlli Ekotizim",
    slide3_b1: "🛡️ AI Security: Har bir fayl va havola neyron tarmoqlar orqali real vaqtda tekshiriladi.",
    slide3_b2: "🧠 Foydali Kontent: Algoritm faqat rivojlanishga xizmat qiluvchi materiallarni tavsiya qiladi.",
    slide3_b3: "💼 Smart Career: 'Mini-LinkedIn' – mutaxassislar va ish beruvchilar uchun professional profil.",
    slide3_b4: "🤝 Startup Hub: Investor va g'oya egalari uchrashadigan xavfsiz makon.",

    slide4_title: "Maqsadli Auditoriya",
    slide4_subtitle: "Kimlar uchun xizmat qilamiz?",
    slide4_b1: "🚀 O'zini Rivojlantiruvchilar: Vaqtini qadrlaydigan va sifatli bilim izlovchilar.",
    slide4_b2: "👨‍💻 IT va Biznes Sohasi: Dasturchilar, tadbirkorlar va frilanserlar.",
    slide4_b3: "👨‍👩‍👧‍👦 Xavfsizlikni O'ylovchi Ota-onalar: Farzandlari uchun 'toza' internet xohlovchilar.",
    slide4_b4: "🏢 Korporativ Sektor: Maxfiy ma'lumotlar almashinuvi uchun kompaniyalar.",

    slide5_title: "Bozor Tahlili (Market Size)",
    slide5_subtitle: "Global va Lokal Imkoniyatlar",
    slide5_b1: "TAM (Global): $52 Mrd – Kiberxavfsizlikka yo'naltirilgan kommunikatsiya bozori.",
    slide5_b2: "SAM (Markaziy Osiyo): $5.8 Mrd – Mintaqadagi raqamli xizmatlar bozori.",
    slide5_b3: "CAGR (O'sish): Yillik 15.6% o'sish sur'ati kutilmoqda.",
    slide5_b4: "SOM (Bizning Ulush): 2028 yilga borib mintaqaning 15% faol auditoriyasi.",

    slide6_title: "Raqobatchilar Tahlili",
    slide6_subtitle: "Nega SafeChat ustun?",
    slide6_b1: "Telegram: Tezkor, ammo spam va firibgarlikdan himoyasi past.",
    slide6_b2: "LinkedIn: Professional, lekin kundalik muloqot uchun noqulay.",
    slide6_b3: "SafeChat: Kundalik messenjer qulayligi + Bank darajasidagi himoya.",
    slide6_b4: "Qo'shimcha: O'zbek tilidagi AI yordamchi va mahalliy qonunchilikka moslik.",

    slide7_title: "Biznes Modeli",
    slide7_subtitle: "Daromad Oqimlari",
    slide7_b1: "💎 Premium Obuna ($3/oy): Kengaytirilgan bulut xotira va AI tahlilchi.",
    slide7_b2: "🏢 B2B Solutions ($15/xodim): Korporatsiyalar uchun yopiq shifrlangan tarmoq.",
    slide7_b3: "🔍 HR & Recruitment: Mutaxassislarni yollash uchun komissiya to'lovlari.",
    slide7_b4: "📢 Native Ads: Faqat tasdiqlangan va foydali mahsulotlar reklamasi.",

    slide8_title: "Rivojlanish Xaritasi",
    slide8_subtitle: "Strategik Reja 2026-2029",
    slide8_b1: "2026: MVP Launch. O'zbekiston bozoriga kirish. 500k foydalanuvchi. Asosiy AI himoya.",
    slide8_b2: "2027: Markaziy Osiyo ekspansiyasi. B2B Enterprise versiya ishga tushishi. 2M foydalanuvchi.",
    slide8_b3: "2028: Global 'Clean Web' tashabbusi. Yaqin Sharq va Yevropa bozorlari. 10M+ foydalanuvchi.",
    slide8_b4: "2029: To'liq Ekotizim (Payment, Education, Work). IPO yoki yirik texnologik integratsiya.",

    slide9_title: "Bizning Jamoa",
    slide9_subtitle: "Loyihani amalga oshiruvchilar",
    slide9_b1: "CEO & Founder|Jasurbek Jolonboyev|Loyiha arxitekturasi va Strategiya",
    slide9_b2: "CTO|Ism Familiya|Kiberxavfsizlik va AI",
    slide9_b3: "CMO|Ism Familiya|Marketing va Kommunikatsiya",

    slide10_title: "Bog'lanish",
    slide10_subtitle: "Hamkorlik uchun aloqa",
    slide10_b1: "+998 95 888 38 51",
    slide10_b2: "jasurbekjolonboyev970@gmail.com",
    slide10_b3: "Telegram: @serenaqu",
    slide10_b4: "Xavfsiz kelajakni birga quramiz!"
  },
  en: {
    slide1_title: "SafeChat",
    slide1_subtitle: "Cybersecurity & Growth Ecosystem",
    slide1_b1: "AI-Powered Secure Messenger",
    slide1_b2: "100% Protection from Phishing & Malware",
    slide1_b3: "Beneficial Content & Professional Networking",

    slide2_title: "The Problem",
    slide2_subtitle: "Crisis in Digital Safety & Information Quality",
    slide2_b1: "Cyber Attacks: 300,000+ new malicious files daily.",
    slide2_b2: "Information Noise: Social media filled with time-wasting, trash content.",
    slide2_b3: "Lack of Professional Space: No dedicated environment for startups & experts.",
    slide2_b4: "Fraud: Uncontrolled phishing links in groups and channels.",

    slide3_title: "Our Solution",
    slide3_subtitle: "SafeChat – Secure & Smart Ecosystem",
    slide3_b1: "🛡️ AI Security: Real-time neural network scanning of every file/link.",
    slide3_b2: "🧠 Useful Content: Algorithms recommending only growth-oriented material.",
    slide3_b3: "💼 Smart Career: 'Mini-LinkedIn' integrated into your daily messenger.",
    slide3_b4: "🤝 Startup Hub: A safe haven for investors and innovators.",

    slide4_title: "Target Audience",
    slide4_subtitle: "Who do we serve?",
    slide4_b1: "🚀 Self-Improvers: People who value time and quality knowledge.",
    slide4_b2: "👨‍💻 IT & Business: Developers, entrepreneurs, and freelancers.",
    slide4_b3: "👨‍👩‍👧‍👦 Safety-First Parents: Seeking a 'clean' internet for children.",
    slide4_b4: "🏢 Corporate Sector: Companies needing secure data exchange.",

    slide5_title: "Market Analysis",
    slide5_subtitle: "Global & Local Opportunities",
    slide5_b1: "TAM (Global): $52B – Secure Communication Market.",
    slide5_b2: "SAM (Central Asia): $5.8B – Regional Digital Services Market.",
    slide5_b3: "CAGR: Projected annual growth rate of 15.6%.",
    slide5_b4: "SOM (Our Share): 15% of active regional audience by 2028.",

    slide6_title: "Competitive Analysis",
    slide6_subtitle: "Why SafeChat?",
    slide6_b1: "Telegram: Fast, but low protection against spam/fraud.",
    slide6_b2: "LinkedIn: Professional, but inconvenient for daily chat.",
    slide6_b3: "SafeChat: Daily messenger convenience + Bank-grade security.",
    slide6_b4: "Extra: Localized AI assistant & Legal compliance.",

    slide7_title: "Business Model",
    slide7_subtitle: "Revenue Streams",
    slide7_b1: "💎 Premium Sub ($3/mo): Advanced cloud & AI analytics.",
    slide7_b2: "🏢 B2B Solutions ($15/user): Private encrypted networks.",
    slide7_b3: "🔍 HR & Recruitment: Commission on hiring top talent.",
    slide7_b4: "📢 Native Ads: Only verified, beneficial product ads.",

    slide8_title: "Roadmap",
    slide8_subtitle: "Strategic Plan 2026-2029",
    slide8_b1: "2026: MVP Launch. Enter Uzbekistan Market. 500k Users. Core AI Defense.",
    slide8_b2: "2027: Central Asia Expansion. B2B Enterprise Suite Launch. 2M Users.",
    slide8_b3: "2028: Global 'Clean Web' Initiative. MENA & Europe. 10M+ Users.",
    slide8_b4: "2029: Full Ecosystem (Payment, Edu, Work). IPO or Major Tech Integration.",

    slide9_title: "Our Team",
    slide9_subtitle: "The People Behind the Vision",
    slide9_b1: "CEO & Founder|Jasurbek Jolonboyev|Architecture & Strategy",
    slide9_b2: "CTO|Name Surname|Cybersecurity & AI",
    slide9_b3: "CMO|Name Surname|Marketing & Comms",

    slide10_title: "Contact",
    slide10_subtitle: "Let's Connect",
    slide10_b1: "+998 95 888 38 51",
    slide10_b2: "jasurbekjolonboyev970@gmail.com",
    slide10_b3: "Telegram: @serenaqu",
    slide10_b4: "Building a safer future together!"
  },
  ru: {
    slide1_title: "SafeChat",
    slide1_subtitle: "Экосистема Кибербезопасности и Развития",
    slide1_b1: "Защищенный мессенджер с Искусственным Интеллектом",
    slide1_b2: "100% защита от фишинга и вредоносных программ",
    slide1_b3: "Полезный контент и профессиональный нетворкинг",

    slide2_title: "Проблемы",
    slide2_subtitle: "Кризис цифровой безопасности и качества информации",
    slide2_b1: "Кибератаки: Ежедневно появляется 300,000+ вредоносных файлов.",
    slide2_b2: "Информационный шум: Соцсети полны бесполезного контента.",
    slide2_b3: "Нет проф. пространства: Отсутствие среды для стартапов в мессенджерах.",
    slide2_b4: "Мошенничество: Неконтролируемые фишинговые ссылки в группах.",

    slide3_title: "Наше Решение",
    slide3_subtitle: "SafeChat – Безопасная и Умная Экосистема",
    slide3_b1: "🛡️ AI Security: Сканирование всех файлов и ссылок нейросетью в реальном времени.",
    slide3_b2: "🧠 Полезный Контент: Алгоритмы рекомендуют только материалы для развития.",
    slide3_b3: "💼 Smart Career: 'Мини-LinkedIn' интегрированный в мессенджер.",
    slide3_b4: "🤝 Startup Hub: Безопасное место для инвесторов и новаторов.",

    slide4_title: "Целевая Аудитория",
    slide4_subtitle: "Для кого мы работаем?",
    slide4_b1: "🚀 Стремящиеся к развитию: Люди, ценящие время и качественные знания.",
    slide4_b2: "👨‍💻 IT и Бизнес: Разработчики, предприниматели и фрилансеры.",
    slide4_b3: "👨‍👩‍👧‍👦 Заботливые Родители: Ищущие 'чистый' интернет для детей.",
    slide4_b4: "🏢 Корпоративный Сектор: Компании, нуждающиеся в защите данных.",

    slide5_title: "Анализ Рынка",
    slide5_subtitle: "Глобальные и Локальные Возможности",
    slide5_b1: "TAM (Global): $52 Млрд – Рынок защищенных коммуникаций.",
    slide5_b2: "SAM (Central Asia): $5.8 Млрд – Рынок цифровых услуг региона.",
    slide5_b3: "CAGR: Ожидаемый ежегодный рост 15.6%.",
    slide5_b4: "SOM (Наша доля): 15% активной аудитории региона к 2028 году.",

    slide6_title: "Конкурентный Анализ",
    slide6_subtitle: "Почему SafeChat?",
    slide6_b1: "Telegram: Быстрый, но слабая защита от спама и мошенников.",
    slide6_b2: "LinkedIn: Профессиональный, но неудобен для общения.",
    slide6_b3: "SafeChat: Удобство мессенджера + Банковский уровень защиты.",
    slide6_b4: "Экстра: Локализованный AI ассистент и соответствие законам.",

    slide7_title: "Бизнес Модель",
    slide7_subtitle: "Источники Дохода",
    slide7_b1: "💎 Premium ($3/мес): Расширенное облако и AI аналитика.",
    slide7_b2: "🏢 B2B Решения ($15/чел): Закрытые корпоративные сети.",
    slide7_b3: "🔍 HR & Рекрутинг: Комиссия за найм специалистов.",
    slide7_b4: "📢 Native Ads: Реклама только проверенных и полезных продуктов.",

    slide8_title: "Дорожная Карта",
    slide8_subtitle: "Стратегический План 2026-2029",
    slide8_b1: "2026: MVP Запуск. Рынок Узбекистана. 500k пользователей. Базовая AI защита.",
    slide8_b2: "2027: Экспансия в ЦА. Запуск B2B Enterprise версии. 2M пользователей.",
    slide8_b3: "2028: Глобальная инициатива 'Чистый Веб'. MENA и Европа. 10M+ пользователей.",
    slide8_b4: "2029: Полная Экосистема (Платежи, Образование, Работа). IPO или слияние.",

    slide9_title: "Наша Команда",
    slide9_subtitle: "Люди стоящие за идеей",
    slide9_b1: "CEO & Founder|Жасурбек Жолонбоев|Архитектура и Стратегия",
    slide9_b2: "CTO|Имя Фамилия|Кибербезопасность и AI",
    slide9_b3: "CMO|Имя Фамилия|Маркетинг и Коммуникации",

    slide10_title: "Контакты",
    slide10_subtitle: "Давайте сотрудничать",
    slide10_b1: "+998 95 888 38 51",
    slide10_b2: "jasurbekjolonboyev970@gmail.com",
    slide10_b3: "Telegram: @serenaqu",
    slide10_b4: "Строим безопасное будущее вместе!"
  }
};

// --- Matrix Background Component ---

const MatrixBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const binary = "10";
        const fontSize = 14;
        const columns = canvas.width / fontSize;

        const drops: number[] = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        const draw = () => {
            ctx.fillStyle = "rgba(0, 0, 0, 0.05)"; // Black trail
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#0F0"; // Green text
            ctx.font = fontSize + "px monospace";

            for (let i = 0; i < drops.length; i++) {
                const text = binary.charAt(Math.floor(Math.random() * binary.length));
                
                // Randomly vary the color slightly for depth
                ctx.fillStyle = Math.random() > 0.95 ? "#FFF" : "#00FF41";
                
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const interval = setInterval(draw, 33);

        const handleResize = () => {
             canvas.width = window.innerWidth;
             canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none opacity-40" />;
};

// --- Main Component ---

export const Presentation: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [lang, setLang] = useState<Language>('uz');
  // State for content modifications (allows overriding translations)
  const [customContent, setCustomContent] = useState<Record<string, string>>({});
  // State for team images
  const [teamImages, setTeamImages] = useState<Record<number, string>>({});

  const currentSlideData = SLIDES_CONFIG[currentSlideIndex];

  // Helper to get text (either custom or translated)
  const t = (key: string) => customContent[key] || TRANSLATIONS[lang][key] || key;

  const nextSlide = () => {
    if (currentSlideIndex < SLIDES_CONFIG.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  const handleTextChange = (key: string, value: string) => {
    setCustomContent(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const imageUrl = URL.createObjectURL(file);
        setTeamImages(prev => ({...prev, [index]: imageUrl}));
    }
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isEditing) return;
      if (e.key === 'ArrowRight' || e.key === 'Space') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, isEditing]);

  const SlideIcon = currentSlideData.icon || GlobeAltIcon;

  return (
    <div className="w-full h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      
      {/* Matrix Animation Background */}
      <MatrixBackground />
      
      {/* Additional Ambient Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-green-900/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      {/* Header: Controls & Language */}
      <div className="absolute top-6 right-6 z-20 flex items-center space-x-4">
        {/* Language Switcher */}
        <div className="flex bg-zinc-900/80 rounded-full p-1 border border-zinc-700">
            {(['uz', 'en', 'ru'] as Language[]).map((l) => (
                <button 
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-colors ${lang === l ? 'bg-blue-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
                >
                    {l}
                </button>
            ))}
        </div>

        <div className="text-zinc-500 text-sm font-mono">
           {currentSlideIndex + 1} / {SLIDES_CONFIG.length}
        </div>
        
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all ${isEditing ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-zinc-800 text-zinc-400 border border-zinc-700 hover:bg-zinc-700'}`}
        >
          {isEditing ? <CheckIcon className="w-4 h-4" /> : <PencilSquareIcon className="w-4 h-4" />}
          <span className="text-xs font-bold uppercase">{isEditing ? 'Save' : 'Edit'}</span>
        </button>
      </div>

      {/* Main Slide Container */}
      <div className="relative w-full max-w-6xl aspect-video bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-500">
        
        {/* Slide Content */}
        <div className="flex-1 p-8 md:p-16 flex flex-col relative z-10 overflow-y-auto">
          
          {/* Header Section of Slide */}
          <div className="mb-8 border-b border-zinc-800 pb-4 flex items-start justify-between shrink-0">
            <div className="flex-1 mr-8">
                {isEditing ? (
                    <input 
                        value={t(currentSlideData.titleKey)}
                        onChange={(e) => handleTextChange(currentSlideData.titleKey, e.target.value)}
                        className="w-full bg-zinc-800/50 text-3xl md:text-5xl font-bold text-white border-b border-blue-500 focus:outline-none px-2 py-1 rounded"
                    />
                ) : (
                    <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                        {t(currentSlideData.titleKey)}
                    </h1>
                )}
                
                {currentSlideData.subtitleKey && (
                    <div className="mt-2">
                        {isEditing ? (
                            <input 
                                value={t(currentSlideData.subtitleKey)}
                                onChange={(e) => handleTextChange(currentSlideData.subtitleKey, e.target.value)}
                                className="w-full bg-zinc-800/50 text-lg md:text-xl text-blue-400 font-medium border-b border-zinc-600 focus:outline-none px-2 py-1 rounded mt-2"
                            />
                        ) : (
                            <h2 className="text-lg md:text-xl text-blue-400 font-medium">{t(currentSlideData.subtitleKey)}</h2>
                        )}
                    </div>
                )}
            </div>
            <div className="p-3 bg-zinc-800/50 rounded-2xl border border-zinc-700/50 hidden md:block shadow-[0_0_15px_rgba(0,255,65,0.2)]">
                <SlideIcon className="w-10 h-10 text-green-400" />
            </div>
          </div>

          {/* Body Section */}
          <div className={`flex-1 ${currentSlideData.layout === 'title' ? 'flex items-center justify-center' : ''}`}>
            
            {/* --- LAYOUT: TITLE --- */}
            {currentSlideData.layout === 'title' && (
                 <div className="text-center max-w-3xl">
                    <div className="w-24 h-24 mx-auto mb-8 bg-zinc-900/80 border border-green-500/50 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(0,255,65,0.2)] animate-pulse">
                        <ShieldCheckIcon className="w-14 h-14 text-green-400" />
                    </div>
                    <div className="space-y-4">
                        {currentSlideData.bulletsKey.map((key, idx) => (
                            <div key={idx}>
                                {isEditing ? (
                                    <textarea
                                        value={t(key)}
                                        onChange={(e) => handleTextChange(key, e.target.value)}
                                        className="w-full bg-zinc-800/50 text-zinc-300 text-center border-b border-zinc-600 focus:outline-none p-2 rounded"
                                    />
                                ) : (
                                    <p className="text-xl md:text-2xl text-zinc-100 font-light">{t(key)}</p>
                                )}
                            </div>
                        ))}
                    </div>
                 </div>
            )}

            {/* --- LAYOUT: TEAM --- */}
            {currentSlideData.layout === 'team' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-center">
                    {currentSlideData.bulletsKey.map((key, idx) => {
                        const rawText = t(key);
                        const [role, name, desc] = rawText.includes('|') ? rawText.split('|') : ["Role", rawText, "Description"];
                        
                        return (
                            <div key={idx} className="bg-zinc-800/40 border border-zinc-700 p-6 rounded-xl flex flex-col items-center text-center hover:bg-zinc-800/60 transition-colors group">
                                <label className="relative cursor-pointer w-24 h-24 mb-4 rounded-full overflow-hidden bg-zinc-700 border-2 border-blue-500/50 group-hover:border-blue-400 transition-all shadow-lg">
                                    {teamImages[idx] ? (
                                        <img src={teamImages[idx]} alt="Team" className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-zinc-500">
                                            <PhotoIcon className="w-8 h-8" />
                                        </div>
                                    )}
                                    <input type="file" className="hidden" accept="image/*" onChange={(e) => handleImageUpload(idx, e)} />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <PencilSquareIcon className="w-6 h-6 text-white" />
                                    </div>
                                </label>
                                
                                {isEditing ? (
                                    <input 
                                        value={rawText}
                                        onChange={(e) => handleTextChange(key, e.target.value)}
                                        className="w-full bg-transparent text-center border-b border-zinc-600 focus:outline-none text-sm"
                                        placeholder="Role|Name|Desc"
                                    />
                                ) : (
                                    <>
                                        <h3 className="text-blue-400 font-bold text-sm tracking-widest uppercase mb-1">{role}</h3>
                                        <h4 className="text-xl text-white font-bold mb-2">{name}</h4>
                                        <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}

            {/* --- LAYOUT: ROADMAP --- */}
            {currentSlideData.layout === 'roadmap' && (
                <div className="relative h-full flex flex-col justify-center space-y-8 pl-8 md:pl-0">
                    <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-green-500 to-transparent"></div>
                    {currentSlideData.bulletsKey.map((key, idx) => {
                         const raw = t(key);
                         // Expecting format "Year: Description"
                         const splitIndex = raw.indexOf(':');
                         const year = splitIndex !== -1 ? raw.substring(0, splitIndex) : "20XX";
                         const desc = splitIndex !== -1 ? raw.substring(splitIndex + 1) : raw;

                        return (
                        <div key={idx} className={`relative flex items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} md:justify-between w-full group`}>
                             {/* Dot */}
                            <div className="absolute left-0 md:left-1/2 w-6 h-6 bg-zinc-900 border-2 border-green-500 rounded-full -translate-x-[11px] md:-translate-x-1/2 z-10 group-hover:scale-125 transition-transform shadow-[0_0_10px_rgba(0,255,65,0.5)]"></div>
                            
                            {/* Content Card */}
                            <div className={`ml-8 md:ml-0 w-full md:w-[45%] bg-zinc-800/40 border border-zinc-700 p-4 rounded-xl hover:border-green-500/50 transition-colors`}>
                                {isEditing ? (
                                     <textarea
                                        value={t(key)}
                                        onChange={(e) => handleTextChange(key, e.target.value)}
                                        className="w-full bg-transparent border-b border-zinc-600 focus:outline-none text-sm text-zinc-300"
                                    />
                                ) : (
                                    <>
                                        <span className="text-green-400 font-mono font-bold text-lg block mb-1">{year}</span>
                                        <span className="text-zinc-200 text-sm md:text-base">{desc}</span>
                                    </>
                                )}
                            </div>
                        </div>
                    )})}
                </div>
            )}

            {/* --- LAYOUT: CONTACT --- */}
            {currentSlideData.layout === 'contact' && (
                <div className="flex flex-col items-center justify-center space-y-6 h-full">
                     {currentSlideData.bulletsKey.map((key, idx) => (
                        <div key={idx} className="flex items-center space-x-4 bg-zinc-800/30 px-8 py-4 rounded-xl border border-zinc-700/50 w-full max-w-xl hover:bg-zinc-800/50 transition-colors">
                            <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(0,255,65,0.8)]"></div>
                             {isEditing ? (
                                <input
                                    value={t(key)}
                                    onChange={(e) => handleTextChange(key, e.target.value)}
                                    className="flex-1 bg-zinc-900 text-lg text-white border-b border-zinc-600 focus:outline-none p-1"
                                />
                            ) : (
                                <span className="text-lg md:text-xl text-zinc-200 font-mono">{t(key)}</span>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* --- LAYOUT: STANDARD (GRID/LIST/SPLIT) --- */}
            {['grid', 'list', 'split'].includes(currentSlideData.layout) && (
                <div className={`grid gap-6 ${currentSlideData.layout === 'grid' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
                    {currentSlideData.bulletsKey.map((key, idx) => (
                        <div key={idx} className={`relative group ${currentSlideData.layout === 'list' ? 'pl-8' : 'bg-zinc-800/30 p-6 rounded-xl border border-zinc-700/50 hover:bg-zinc-800/50 transition-colors'}`}>
                            {currentSlideData.layout === 'list' && (
                                <div className="absolute left-0 top-3 w-2 h-2 bg-blue-500 rounded-full group-hover:bg-green-400 transition-colors shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                            )}
                            {isEditing ? (
                                <textarea
                                    value={t(key)}
                                    onChange={(e) => handleTextChange(key, e.target.value)}
                                    className="w-full h-full bg-zinc-900/50 text-lg text-zinc-300 border border-zinc-700 focus:border-blue-500 focus:outline-none p-2 rounded resize-none"
                                    rows={currentSlideData.layout === 'grid' ? 4 : 2}
                                />
                            ) : (
                                <p className="text-lg text-zinc-300 leading-relaxed">
                                    {t(key)}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            )}

          </div>

        </div>
        
        {/* Progress Bar */}
        <div className="h-1 w-full bg-zinc-900">
            <div 
                className="h-full bg-gradient-to-r from-blue-500 to-green-500 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(0,255,65,0.5)]"
                style={{ width: `${((currentSlideIndex + 1) / SLIDES_CONFIG.length) * 100}%` }}
            ></div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-8 flex items-center space-x-6 z-20">
        <button 
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            className="p-3 rounded-full bg-zinc-900/80 text-white hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-zinc-900 transition-all shadow-lg border border-zinc-700 backdrop-blur"
        >
            <ChevronLeftIcon className="w-6 h-6" />
        </button>
        
        <div className="flex space-x-2">
            {SLIDES_CONFIG.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentSlideIndex ? 'bg-green-500 w-8 shadow-[0_0_10px_rgba(0,255,65,0.6)]' : 'bg-zinc-700 hover:bg-zinc-600'}`}
                />
            ))}
        </div>

        <button 
            onClick={nextSlide}
            disabled={currentSlideIndex === SLIDES_CONFIG.length - 1}
            className="p-3 rounded-full bg-zinc-900/80 text-white hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-zinc-900 transition-all shadow-lg border border-zinc-700 backdrop-blur"
        >
            <ChevronRightIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};