import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { 
  Plane, Menu, X, Phone, Globe, ArrowRight, MapPin, 
  Star, Clock, Shield, Hotel, CreditCard, Headphones,
  Facebook, Instagram, Twitter, Youtube, Mail, Send, Bot, User, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { GoogleGenAI } from "@google/genai";

// --- UTILS ---
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// --- CONSTANTS ---

const translations = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      destinations: 'Yo\'nalishlar',
      services: 'Xizmatlar',
      about: 'Biz haqimizda',
      contact: 'Bog\'lanish',
    },
    hero: {
      badge: 'Dunyo bo\'ylab sayohat qiling',
      title: 'Orzuingizdagi',
      titleAccent: 'Sayohatni',
      titleEnd: 'Boshlang',
      description: 'Mubin Travel bilan dunyoning eng chiroyli burchaklarini kashf eting. Biz sizga unutilmas xotiralar va sifatli xizmatni kafolatlaymiz.',
      viewTours: 'Turlarni ko\'rish',
      contactUs: 'Biz bilan bog\'lanish',
    },
    destinations: {
      title: 'Ommabop',
      titleAccent: 'Yo\'nalishlar',
      description: 'Siz uchun eng sara va qulay sayohat paketlarini tayyorladik. Har bir yo\'nalish o\'ziga xos sarguzasht va dam olishni va\'da qiladi.',
      viewAll: 'Barcha yo\'nalishlar',
      from: 'dan',
      days: 'kun',
    },
    services: {
      title: 'Bizning',
      titleAccent: 'Xizmatlarimiz',
      description: 'Mubin Travel faqat sayohat emas, balki to\'liq xizmatlar majmuasini taklif etadi. Siz dam oling, qolgan barcha tashvishlarni bizga qo\'ying.',
      items: [
        { title: 'Aviachiptalar', desc: 'Dunyoning istalgan nuqtasiga eng arzon va qulay aviachiptalar.' },
        { title: 'Mehmonxonalar', desc: 'Sizning didingiz va hamyoningizga mos eng yaxshi mehmonxonalar.' },
        { title: 'Sayohat Sug\'urtasi', desc: 'Sayohat davomida xavfsizligingizni ta\'minlovchi sug\'urta xizmatlari.' },
        { title: 'Viza Ko\'magi', desc: 'Murakkab viza jarayonlarini biz bilan oson va tez hal qiling.' },
        { title: 'To\'lov Qulayligi', desc: 'Barcha turdagi to\'lov usullari va bo\'lib to\'lash imkoniyatlari.' },
        { title: '24/7 Qo\'llab-quvvatlash', desc: 'Sayohat davomida har qanday savollaringizga javob beramiz.' },
      ]
    },
    about: {
      title: 'Biz bilan',
      titleAccent: 'Sayohat',
      titleEnd: 'Yanada Osonroq',
      description: 'Mubin Travel - bu shunchaki sayohat agentligi emas, bu sizning ishonchli hamkoringiz. Biz har bir mijozga individual yondashamiz va ularning orzularini haqiqatga aylantiramiz.',
      experience: 'Yillik tajriba',
      customers: 'Mamnun mijozlar',
      routes: 'Sayohat yo\'nalishlari',
      more: 'Batafsil ma\'lumot',
    },
    newsletter: {
      title: 'Yangi turlardan xabardor bo\'ling',
      description: 'Elektron pochtangizni qoldiring va biz sizga eng so\'nggi chegirmalar va yangi yo\'nalishlar haqida xabar beramiz.',
      placeholder: 'Email manzilingiz',
      button: 'Obuna bo\'lish',
      success: 'Rahmat! Siz muvaffaqiyatli obuna bo\'ldingiz.',
    },
    footer: {
      description: 'Sizning sayohatlaringiz biz bilan yanada yorqinroq va xavfsizroq. Dunyo bo\'ylab unutilmas lahzalarni biz bilan kashf eting.',
      quickLinks: 'Tezkor Linklar',
      contact: 'Bog\'lanish',
      rights: 'Barcha huquqlar himoyalangan.',
      privacy: 'Maxfiylik siyosati',
      terms: 'Foydalanish shartlari',
    },
    ai: {
      button: 'AI Yordamchi',
      welcome: 'Assalomu alaykum! Men Mubin Travel AI yordamchisiman. Sizga qanday yordam bera olaman?',
      placeholder: 'Xabaringizni yozing...',
      error: 'Kechirasiz, xatolik yuz berdi.',
    }
  },
  en: {
    nav: {
      home: 'Home',
      destinations: 'Destinations',
      services: 'Services',
      about: 'About Us',
      contact: 'Contact',
    },
    hero: {
      badge: 'Travel around the world',
      title: 'Start Your',
      titleAccent: 'Dream',
      titleEnd: 'Journey',
      description: 'Discover the most beautiful corners of the world with Mubin Travel. We guarantee unforgettable memories and quality service.',
      viewTours: 'View Tours',
      contactUs: 'Contact Us',
    },
    destinations: {
      title: 'Popular',
      titleAccent: 'Destinations',
      description: 'We have prepared the best and most comfortable travel packages for you. Each destination promises a unique adventure and relaxation.',
      viewAll: 'All destinations',
      from: 'from',
      days: 'days',
    },
    services: {
      title: 'Our',
      titleAccent: 'Services',
      description: 'Mubin Travel offers not just travel, but a full range of services. You relax, leave all other worries to us.',
      items: [
        { title: 'Air Tickets', desc: 'The cheapest and most convenient air tickets to anywhere in the world.' },
        { title: 'Hotels', desc: 'The best hotels for your taste and budget.' },
        { title: 'Travel Insurance', desc: 'Insurance services that ensure your safety during the trip.' },
        { title: 'Visa Support', desc: 'Solve complex visa processes easily and quickly with us.' },
        { title: 'Payment Convenience', desc: 'All types of payment methods and installment options.' },
        { title: '24/7 Support', desc: 'We answer any of your questions during the trip.' },
      ]
    },
    about: {
      title: 'Travel is',
      titleAccent: 'Easier',
      titleEnd: 'With Us',
      description: 'Mubin Travel is not just a travel agency, it is your reliable partner. We approach each client individually and turn their dreams into reality.',
      experience: 'Years experience',
      customers: 'Happy customers',
      routes: 'Travel routes',
      more: 'More info',
    },
    newsletter: {
      title: 'Stay updated on new tours',
      description: 'Leave your email and we will notify you about the latest discounts and new destinations.',
      placeholder: 'Your email',
      button: 'Subscribe',
      success: 'Thank you! You have successfully subscribed.',
    },
    footer: {
      description: 'Your travels are brighter and safer with us. Discover unforgettable moments around the world with us.',
      quickLinks: 'Quick Links',
      contact: 'Contact',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    ai: {
      button: 'AI Assistant',
      welcome: 'Hello! I am Mubin Travel AI assistant. How can I help you?',
      placeholder: 'Type your message...',
      error: 'Sorry, an error occurred.',
    }
  },
  ru: {
    nav: {
      home: 'Главная',
      destinations: 'Направления',
      services: 'Услуги',
      about: 'О нас',
      contact: 'Связаться',
    },
    hero: {
      badge: 'Путешествуйте по всему миру',
      title: 'Начните',
      titleAccent: 'Путешествие',
      titleEnd: 'Мечты',
      description: 'Откройте для себя самые красивые уголки мира с Mubin Travel. Мы гарантируем незабываемые воспоминания и качественный сервис.',
      viewTours: 'Посмотреть туры',
      contactUs: 'Связаться с нами',
    },
    destinations: {
      title: 'Популярные',
      titleAccent: 'Направления',
      description: 'Мы подготовили для вас лучшие и самые комфортные туристические пакеты. Каждое направление обещает уникальное приключение и отдых.',
      viewAll: 'Все направления',
      from: 'от',
      days: 'дней',
    },
    services: {
      title: 'Наши',
      titleAccent: 'Услуги',
      description: 'Mubin Travel предлагает не просто путешествия, а полный спектр услуг. Вы отдыхаете, все остальные заботы оставьте нам.',
      items: [
        { title: 'Авиабилеты', desc: 'Самые дешевые и удобные авиабилеты в любую точку мира.' },
        { title: 'Отели', desc: 'Лучшие отели на ваш вкус и бюджет.' },
        { title: 'Страхование', desc: 'Страховые услуги, обеспечивающие вашу безопасность во время поездки.' },
        { title: 'Визовая поддержка', desc: 'Решайте сложные визовые процессы легко и быстро вместе с нами.' },
        { title: 'Удобство оплаты', desc: 'Все виды способов оплаты и варианты рассрочки.' },
        { title: 'Поддержка 24/7', desc: 'Мы ответим на любые ваши вопросы во время поездки.' },
      ]
    },
    about: {
      title: 'Путешествовать',
      titleAccent: 'Проще',
      titleEnd: 'С Нами',
      description: 'Mubin Travel — это не просто туристическое агентство, это ваш надежный партнер. Мы подходим к каждому клиенту индивидуально и превращаем его мечты в реальность.',
      experience: 'Лет опыта',
      customers: 'Счастливых клиентов',
      routes: 'Тур маршрутов',
      more: 'Подробнее',
    },
    newsletter: {
      title: 'Будьте в курсе новых туров',
      description: 'Оставьте свой email, и мы будем уведомлять вас о последних скидках и новых направлениях.',
      placeholder: 'Ваш email',
      button: 'Подписаться',
      success: 'Спасибо! Вы успешно подписались.',
    },
    footer: {
      description: 'Ваши путешествия с нами ярче и безопаснее. Откройте для себя незабываемые моменты по всему миру вместе с нами.',
      quickLinks: 'Быстрые ссылки',
      contact: 'Контакты',
      rights: 'Все права защищены.',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
    },
    ai: {
      button: 'AI Помощник',
      welcome: 'Здравствуйте! Я ИИ-помощник Mubin Travel. Чем я могу вам помочь?',
      placeholder: 'Введите сообщение...',
      error: 'Извините, произошла ошибка.',
    }
  }
};

// --- SERVICES ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function getTravelAdvice(prompt) {
  if (!GEMINI_API_KEY) throw new Error("Gemini API key is missing");
  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
  const model = "gemini-3-flash-preview";
  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction: `Siz "Mubin Travel" sayohat agentligining aqlli yordamchisiz. 
      Sizning vazifangiz foydalanuvchilarga sayohatlar, turlar, viza masalalari va dunyo bo'ylab diqqatga sazovor joylar haqida ma'lumot berish.
      Javoblaringizni o'zbek tilida, xushmuomala va professional tarzda bering. 
      Mubin Travel quyidagi xizmatlarni taklif etadi:
      - Umra va Haj ziyoratlari
      - Dubay, Turkiya, Misr, Tailand va Yevropa turlari
      - Aviachiptalar va mehmonxonalar band qilish
      - Viza ko'magi
      
      Agar foydalanuvchi narxlar haqida so'rasa, "Narxlar mavsumga qarab o'zgarishi mumkin, aniq ma'lumot uchun biz bilan bog'laning" deb ayting.`,
    },
  });
  return response.text;
}

// --- CONTEXT ---

const LanguageContext = createContext(undefined);

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'uz';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}

// --- COMPONENTS ---

function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-primary flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="bg-accent p-6 rounded-[2rem] mb-8 shadow-2xl shadow-accent/20"
            >
              <Plane className="text-white w-16 h-16" />
            </motion.div>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight">
                Mubin <span className="text-accent">Travel</span>
              </h1>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1, duration: 1 }}
                className="h-1 bg-accent mt-4 rounded-full mx-auto"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t.nav.home, href: '#' },
    { name: t.nav.destinations, href: '#destinations' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.about, href: '#about' },
  ];

  const languages = [
    { code: 'uz', label: 'UZ' },
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-accent p-2 rounded-lg">
              <Plane className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight">
              Mubin <span className="text-accent">Travel</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-sm font-medium hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-full">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    language === lang.code ? 'bg-white text-accent shadow-sm' : 'text-gray-500 hover:text-primary'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            <a href="tel:+998901234567" className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-primary/90 transition-all">
              <Phone size={16} />
              {t.nav.contact}
            </a>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-full">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2 py-1 rounded-full text-[10px] font-bold transition-all ${
                    language === lang.code ? 'bg-white text-accent shadow-sm' : 'text-gray-500'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-primary hover:text-accent transition-colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="block px-3 py-4 text-base font-medium hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a href="tel:+998901234567" className="w-full mt-4 bg-primary text-white px-6 py-3 rounded-xl text-center font-medium flex items-center justify-center gap-2">
                <Phone size={18} />
                {t.nav.contact}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  const { t } = useLanguage();
  const scrollToDestinations = () => document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToContact = () => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=2000" alt="Landscape" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-black/40" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6">
            <MapPin size={16} className="text-accent" />
            {t.hero.badge}
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight mb-6">
            {t.hero.title} <br />
            <span className="text-accent italic">{t.hero.titleAccent}</span> {t.hero.titleEnd}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light">{t.hero.description}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={scrollToDestinations} className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-full font-semibold flex items-center justify-center gap-2 transition-all group">
              {t.hero.viewTours} <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={scrollToContact} className="w-full sm:w-auto glass hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all">
              {t.hero.contactUs}
            </button>
          </div>
        </motion.div>
      </div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 cursor-pointer" onClick={scrollToDestinations}>
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

const destinationsData = [
  { id: 1, title: { uz: 'Umra Ziyorati', en: 'Umrah Pilgrimage', ru: 'Паломничество Умра' }, location: { uz: 'Saudiya Arabistoni', en: 'Saudi Arabia', ru: 'Саудовская Аравия' }, image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&q=80&w=800', price: '1200$', rating: 5.0, duration: { uz: '14 kun', en: '14 days', ru: '14 дней' } },
  { id: 2, title: { uz: 'Antalya Sohili', en: 'Antalya Coast', ru: 'Побережье Анталии' }, location: { uz: 'Turkiya', en: 'Turkey', ru: 'Турция' }, image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&q=80&w=800', price: '650$', rating: 4.8, duration: { uz: '7 kun', en: '7 days', ru: '7 дней' } },
  { id: 3, title: { uz: 'Dubay Shahri', en: 'Dubai City', ru: 'Город Дубай' }, location: { uz: 'BAA', en: 'UAE', ru: 'ОАЭ' }, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800', price: '800$', rating: 4.9, duration: { uz: '6 kun', en: '6 days', ru: '6 дней' } },
  { id: 4, title: { uz: 'Sharm El-Sheikh', en: 'Sharm El-Sheikh', ru: 'Шарм-эль-Шейх' }, location: { uz: 'Misr', en: 'Egypt', ru: 'Египет' }, image: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&q=80&w=800', price: '550$', rating: 4.7, duration: { uz: '8 kun', en: '8 days', ru: '8 дней' } },
];

function Destinations() {
  const { language, t } = useLanguage();
  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t.destinations.title} <span className="text-accent italic">{t.destinations.titleAccent}</span></h2>
            <p className="text-gray-600">{t.destinations.description}</p>
          </div>
          <button className="text-accent font-semibold hover:underline">{t.destinations.viewAll} →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinationsData.map((dest, index) => (
            <motion.div key={dest.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-4">
                <img src={dest.image} alt={dest.title[language]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star size={12} className="text-yellow-500 fill-yellow-500" /> {dest.rating}
                </div>
                <div className="absolute bottom-4 left-4 right-4 glass p-4 rounded-2xl">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500 font-medium">{dest.duration[language]}</span>
                    <span className="text-accent font-bold">{dest.price} {t.destinations.from}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1 group-hover:text-accent transition-colors">{dest.title[language]}</h3>
              <div className="flex items-center gap-1 text-gray-500 text-sm"><MapPin size={14} /> {dest.location[language]}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const serviceIcons = [Plane, Hotel, Shield, Globe, CreditCard, Headphones];
function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="py-24 bg-warm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t.services.title} <span className="text-accent italic">{t.services.titleAccent}</span></h2>
          <p className="text-gray-600">{t.services.description}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <motion.div key={service.title} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="bg-white p-8 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  <Icon size={28} className="text-accent group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed">{service.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AIAssistant() {
  const { language, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => { setMessages([{ role: 'assistant', content: t.ai.welcome }]); }, [language]);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    try {
      const prompt = `User language: ${language}. User message: ${userMessage}`;
      const response = await getTravelAdvice(prompt);
      setMessages(prev => [...prev, { role: 'assistant', content: response || t.ai.error }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: t.ai.error }]);
    } finally { setIsLoading(false); }
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="fixed bottom-6 right-6 z-40 bg-accent text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center gap-2">
        <Sparkles size={24} /> <span className="hidden md:inline font-medium">{t.ai.button}</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[400px] h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-100">
            <div className="bg-primary p-6 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="bg-accent p-2 rounded-xl"><Bot size={24} /></div>
                <div><h3 className="font-bold">Mubin AI</h3><p className="text-xs text-white/60">Onlayn yordamchi</p></div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-lg transition-colors"><X size={20} /></button>
            </div>
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-warm/30">
              {messages.map((msg, i) => (
                <div key={i} className={cn("flex gap-3 max-w-[85%]", msg.role === 'user' ? "ml-auto flex-row-reverse" : "")}>
                  <div className={cn("w-8 h-8 rounded-full flex items-center justify-center shrink-0", msg.role === 'user' ? "bg-accent text-white" : "bg-primary text-white")}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={cn("p-4 rounded-2xl text-sm", msg.role === 'user' ? "bg-accent text-white rounded-tr-none" : "bg-white shadow-sm border border-gray-100 rounded-tl-none")}>
                    <div className="markdown-body"><Markdown>{msg.content}</Markdown></div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center"><Bot size={16} /></div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder={t.ai.placeholder} className="flex-1 bg-warm/50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-accent outline-none" />
                <button onClick={handleSend} disabled={isLoading} className="bg-accent text-white p-3 rounded-xl hover:bg-accent/90 active:scale-95 transition-all disabled:opacity-50"><Send size={20} /></button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Footer() {
  const { t } = useLanguage();
  return (
    <footer id="footer" className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-accent p-2 rounded-lg"><Plane className="text-white w-6 h-6" /></div>
              <span className="text-2xl font-serif font-bold tracking-tight">Mubin <span className="text-accent">Travel</span></span>
            </div>
            <p className="text-gray-400 leading-relaxed">{t.footer.description}</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Twitter size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors"><Youtube size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">{t.footer.quickLinks}</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-accent transition-colors">{t.nav.home}</a></li>
              <li><a href="#destinations" onClick={(e) => { e.preventDefault(); document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-accent transition-colors">{t.nav.destinations}</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-accent transition-colors">{t.nav.services}</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-accent transition-colors">{t.nav.about}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">{t.nav.services}</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-accent transition-colors">Umra Ziyorati</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Yevropa Turlari</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Viza Ko'magi</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Aviachiptalar</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Mehmonxonalar</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">{t.footer.contact}</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3"><MapPin size={20} className="text-accent shrink-0" /><span>Toshkent sh., Chilonzor tumani, 1-mavze</span></li>
              <li className="flex items-center gap-3"><Phone size={20} className="text-accent shrink-0" /><span>+998 90 123 45 67</span></li>
              <li className="flex items-center gap-3"><Mail size={20} className="text-accent shrink-0" /><span>info@mubintravel.uz</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 Mubin Travel. {t.footer.rights}</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// --- MAIN APP CONTENT ---
function AppContent() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <div className="min-h-screen">
      <SplashScreen />
      <Navbar />
      <main>
        <Hero />
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}>
          <Destinations />
          <Services />
          <section id="about" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative">
                  <div className="aspect-square rounded-3xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000" alt="Team" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="absolute -bottom-10 -right-10 bg-accent text-white p-10 rounded-3xl hidden md:block">
                    <p className="text-4xl font-serif font-bold mb-2">10+</p>
                    <p className="text-sm font-medium opacity-80">{t.about.experience}</p>
                  </div>
                </div>
                <div className="space-y-8">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">{t.about.title} <span className="text-accent italic">{t.about.titleAccent}</span> <br />{t.about.titleEnd}</h2>
                  <p className="text-gray-600 leading-relaxed text-lg">{t.about.description}</p>
                  <div className="grid grid-cols-2 gap-8">
                    <div><h4 className="text-2xl font-serif font-bold text-accent mb-2">5000+</h4><p className="text-sm text-gray-500">{t.about.customers}</p></div>
                    <div><h4 className="text-2xl font-serif font-bold text-accent mb-2">100+</h4><p className="text-sm text-gray-500">{t.about.routes}</p></div>
                  </div>
                  <button className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all">{t.about.more}</button>
                </div>
              </div>
            </div>
          </section>
          <section className="py-24 bg-accent/5">
            <div className="max-w-7xl mx-auto px-4">
              <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />
                <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">{t.newsletter.title}</h2>
                  <p className="text-gray-400 mb-10">{t.newsletter.description}</p>
                  {subscribed ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-accent/20 border border-accent/30 p-6 rounded-2xl text-accent font-bold">{t.newsletter.success}</motion.div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                      <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.newsletter.placeholder} className="flex-1 bg-white/10 border border-white/20 rounded-full px-8 py-4 focus:outline-none focus:ring-2 focus:ring-accent" />
                      <button type="submit" className="bg-accent hover:bg-accent/90 text-white px-10 py-4 rounded-full font-bold transition-all">{t.newsletter.button}</button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </motion.div>
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
