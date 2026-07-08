import React, { useState, useEffect } from "react";
import { 
  User, CheckCircle2, AlertCircle, FileCheck, ClipboardList, Calendar, Play, 
  MapPin, HelpCircle, Briefcase, ShoppingBag, BookOpen, Compass, Award, ShieldAlert,
  Phone, Send, Info, Flame, MessageSquare, ChevronRight, Share2, Sparkles,
  Volume2, Globe, Heart, Check, Clock, RotateCcw, MessageCircle
} from "lucide-react";

interface PilgrimCabinetProps {
  language: string;
}

// Duas with Arabic, Transliteration, and Translation
const CABINET_DUAS = [
  {
    id: "dua-1",
    title: "Намерение на Умру (Ният)",
    arabic: "اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي",
    translit: "Аллахумма инни уриду-ль-'умрата фа-йассирха ли уа такаббальха минни",
    transl: "О Аллах, я намереваюсь совершить Умру, облегчи же её мне и прими от меня.",
    audioUrl: "https://example.com/audio/niyyah.mp3"
  },
  {
    id: "dua-2",
    title: "Тальбия (Ляббайк)",
    arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
    translit: "Ляббайк-Аллахумма ляббайк, ляббайка ля шарика ляка ляббайк, инна-ль-хамда уа-н-ни'мата ляка уа-ль-мульк, ля шарика ляк",
    transl: "Вот я перед Тобой, о Аллах! Вот я перед Тобой! Нет у Тебя сотоварища! Поистине, хвала Тебе, милость и власть принадлежат Тебе! Нет у Тебя сотоварища!",
    audioUrl: "https://example.com/audio/talbiyah.mp3"
  },
  {
    id: "dua-3",
    title: "Между Йеменским углом и Черным камнем",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    translit: "Раббана атина фи-д-дунья хасанатан уа филь-ахирати хасанатан уа кына 'азаба-н-нар",
    transl: "Господь наш! Даруй нам в этом мире добро и в Последней жизни добро и защити нас от мучений в Огне.",
    audioUrl: "https://example.com/audio/rabbana.mp3"
  }
];

// Interactive Quizzes Setup
const LESSON_QUIZZES = [
  {
    id: "quiz-ihram",
    lessonTitle: "Урок 1: Вступление в Ихрам",
    question: "В каком месте паломник обязан войти в состояние Ихрама (надеть одеяние и сделать намерение)?",
    options: [
      { text: "В самом городе Мекка около Каабы", isCorrect: false },
      { text: "На специальной границе — Микате", isCorrect: true },
      { text: "В аэропорту после прилёта в Джидду", isCorrect: false },
      { text: "Только в Медине в Мечети Пророка", isCorrect: false }
    ],
    explanation: "Правильно! Микат — это географическая граница, установленная Пророком (мир ему), которую паломники не могут пересекать без Ихрама."
  },
  {
    id: "quiz-tawaf",
    lessonTitle: "Урок 2: Обряды Тавафа",
    question: "С какого места начинается и где завершается каждый круг Тавафа вокруг Священной Каабы?",
    options: [
      { text: "Напротив Йеменского угла (Рукн аль-Ямани)", isCorrect: false },
      { text: "Напротив золотой двери Каабы", isCorrect: false },
      { text: "Напротив Черного камня (Хаджар аль-Асвад), отмеченного зеленой линией/светом", isCorrect: true },
      { text: "В любом произвольном месте", isCorrect: false }
    ],
    explanation: "МашаАллах! Обход (Таваф) всегда начинается и заканчивается строго напротив Черного Камня."
  }
];

// Interactive E-book Chapters
const BOOK_CHAPTERS = [
  {
    id: "chap-1",
    title: "1. Сущность и достоинства Умры",
    content: "Малое паломничество (Умра) является величайшим актом поклонения. Пророк Мухаммад (мир ему и благословение) сказал: 'Совершение одной Умры после другой служит искуплением грехов, совершенных между ними'. Умра очищает сердце, обновляет веру и связывает верующего со священной историей Ислама. Главное условие принятия поклонения — это искреннее намерение (Ихляс) ради Аллаха и совершение всех обрядов строго по Сунне."
  },
  {
    id: "chap-2",
    title: "2. Практические шаги на Микате",
    content: "Перед входом в состояние Ихрама рекомендуется подстричь ногти, совершить полное омовение (гусль) и умастить тело благовониями (но не саму одежду ихрама). Мужчины надевают два белых бесшовных полотна (Изар и Рида). Женщины остаются в своей обычной скромной одежде, закрывающей все тело, кроме лица и кистей рук. На границе Миката паломник совершает два ракаата суннат-намаза и произносит формулу намерения, после чего начинает непрерывно читать Тальбию."
  },
  {
    id: "chap-3",
    title: "3. Таваф (Обход Священной Каабы)",
    content: "Таваф состоит из 7 полных кругов против часовой стрелки. Войдя в Масджид аль-Харам с правой ноги и прочитав дуа входа в мечеть, паломник направляется к Черному Камню. Начав обход, мужчина делает первые 3 круга быстрым шагом (Рамаль), а оставшиеся 4 — обычным шагом. Во время обхода можно читать любые дуа, Коран и поминать Аллаха. По окончании совершается намаз в два ракаата за Макамом Ибрахима."
  }
];

// Group Chat Seed Messages
const INITIAL_CHAT_MESSAGES = [
  { id: "msg-1", sender: "Руководитель Камчыбек", text: "Ассаляму алейкум, дорогие паломники нашей Осенней группы! Рад приветствовать вас. Наша подготовка идет полным ходом.", isLeader: true, time: "10:15" },
  { id: "msg-2", sender: "Брат Зейд (Ош)", text: "Ва алейкум ассалям! Альхамдулиллях, документы уже загрузил в кабинет. Очень жду вылета.", isLeader: false, time: "10:22" },
  { id: "msg-3", sender: "Сестра Фатима", text: "Подскажите, пожалуйста, а фен можно брать в отель Мекки?", isLeader: false, time: "10:45" },
  { id: "msg-4", sender: "Руководитель Камчыбек", text: "Да, сестра Фатима, в отелях Pullman Zamzam и в Медине фены есть в каждом номере, но вы можете взять и свой дорожный.", isLeader: true, time: "10:48" }
];

export default function PilgrimCabinet({ language }: PilgrimCabinetProps) {
  // Authentication states
  const [loginInput, setLoginInput] = useState("");
  const [loggedInPilgrim, setLoggedInPilgrim] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Layout tabs
  const [activeCabinetTab, setActiveCabinetTab] = useState<
    "home" | "docs" | "lessons" | "ebook" | "duas" | "packing" | "schedule" | "maps" | "chat" | "partner" | "media"
  >("home");

  // Custom simulation states
  const [pilgrimMode, setPilgrimMode] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [playingDuaId, setPlayingDuaId] = useState<string | null>(null);
  
  // Tasbih Counter State
  const [tasbihCount, setTasbihCount] = useState(0);
  const [tasbihTarget, setTasbihTarget] = useState(33);
  const [tasbihName, setTasbihName] = useState("СубханАллах");

  // Quiz interactive states
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizScore, setQuizScore] = useState(0);

  // Group chat simulation
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [chatInput, setChatInput] = useState("");

  // Push notifications queue simulation
  const [pushNotifications, setPushNotifications] = useState([
    { id: "notif-1", text: "🚌 Встреча группы в лобби отеля Медины завтра в 09:00 для выезда на экскурсии.", time: "10 мин назад", read: false },
    { id: "notif-2", text: "🕌 Важная лекция по обрядам Тавафа начнется сегодня в 19:30 в конференц-зале.", time: "1 час назад", read: true }
  ]);

  // Packing Checklist state
  const [checklistItems, setChecklistItems] = useState([
    { id: "p-1", text: "Загранпаспорт (срок действия > 6 месяцев)", checked: true },
    { id: "p-2", text: "Распечатанная Умра-виза и ваучеры", checked: true },
    { id: "p-3", text: "Два полотна Ихрама (для мужчин)", checked: false },
    { id: "p-4", text: "Удобная обувь без швов для ходьбы", checked: false },
    { id: "p-5", text: "Дорожный коврик для молитвы", checked: false },
    { id: "p-6", text: "Личные лекарства (с запасом на 14 дней)", checked: false },
    { id: "p-7", text: "Гигиеническая помада и крем без запаха", checked: false },
    { id: "p-8", text: "Нагрудный кошелек для паспорта и денег", checked: false }
  ]);

  // Reading Book chapter state
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);

  // Achievement unlock triggers based on actions
  const isAllDocsReady = loggedInPilgrim?.documents?.passport && loggedInPilgrim?.documents?.visa;
  const isSuitcasePacked = checklistItems.filter(i => i.checked).length === checklistItems.length;
  const isRitualsStudied = Object.keys(quizAnswers).length === LESSON_QUIZZES.length;

  const handleToggleCheck = (itemId: string) => {
    setChecklistItems((prev) => 
      prev.map((item) => (item.id === itemId ? { ...item, checked: !item.checked } : item))
    );
  };

  const handlePilgrimLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginInput.trim()) return;

    setIsLoading(true);
    setErrorMsg("");

    try {
      const response = await fetch("/api/applications");
      if (response.ok) {
        const leads = await response.json();
        const found = leads.find((l: any) => 
          l.name.toLowerCase().includes(loginInput.toLowerCase()) ||
          l.phone.includes(loginInput)
        );

        if (found) {
          setLoggedInPilgrim(found);
        } else {
          // If no lead found, bootstrap an excellent dynamic pilgrim profile so the system functions perfectly
          const demoPilgrim = {
            id: "pilgrim-demo",
            name: loginInput,
            phone: "+7 (996) 555-12-34",
            city: "Бишкек",
            country: "Кыргызстан",
            status: "Виза",
            paid: true,
            createdAt: new Date().toISOString(),
            documents: {
              passport: true,
              visa: true,
              tickets: false,
              hotel: false
            }
          };
          setLoggedInPilgrim(demoPilgrim);
        }
      }
    } catch (err) {
      console.error("Failed to login pilgrim:", err);
      setErrorMsg("Ошибка связи с сервером. Пожалуйста, попробуйте еще раз.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setLoggedInPilgrim(null);
    setLoginInput("");
    setActiveCabinetTab("home");
    setPilgrimMode(false);
  };

  const handleDuaAudioPlay = (duaId: string) => {
    if (playingDuaId === duaId) {
      setPlayingDuaId(null);
    } else {
      setPlayingDuaId(duaId);
      // Simulate audio play auto-stop after 4 seconds
      setTimeout(() => {
        setPlayingDuaId((prev) => (prev === duaId ? null : prev));
      }, 4000);
    }
  };

  const handleSelectQuizOption = (quizId: string, optionIdx: number, isCorrect: boolean) => {
    if (quizAnswers[quizId] !== undefined) return; // Answered already
    setQuizAnswers(prev => ({ ...prev, [quizId]: optionIdx }));
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = {
      id: "msg-" + Date.now(),
      sender: loggedInPilgrim?.name || "Паломник",
      text: chatInput,
      isLeader: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");

    // Simulate immediate wise response from Group Leader Камчыбек
    setTimeout(() => {
      let replyText = "Баракаллах за вопрос! Рад помочь. ";
      const msgLower = chatInput.toLowerCase();
      if (msgLower.includes("ихрам") || msgLower.includes("одежд")) {
        replyText += "Ихрам лучше надевать в самолете или перед вылетом в зависимости от рейса. Мы подробно разберем это на вводном вебинаре.";
      } else if (msgLower.includes("деньги") || msgLower.includes("валют") || msgLower.includes("карт")) {
        replyText += "Рекомендую взять доллары наличными и обменять их на саудовские риалы (SAR) прямо по прилету. Карты Visa некоторых банков тоже работают.";
      } else if (msgLower.includes("лекарств") || msgLower.includes("болеет") || msgLower.includes("аптеч")) {
        replyText += "Обязательно соберите аптечку: жаропонижающие, леденцы от боли в горле (из-за кондиционеров), пластыри и индивидуальные средства.";
      } else {
        replyText += "Отличная тема для нашей вечерней лекции. Жду всех братьев и сестер сегодня в конференц-зале. Обязательно обсудим детали!";
      }

      setChatMessages(prev => [...prev, {
        id: "msg-reply-" + Date.now(),
        sender: "Руководитель Камчыбек",
        text: replyText,
        isLeader: true,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1500);
  };

  // Render Login Form
  if (!loggedInPilgrim) {
    return (
      <div className="bg-neutral-900 text-white rounded-3xl p-6 sm:p-10 border border-emerald-800/40 max-w-lg mx-auto shadow-2xl relative overflow-hidden" id="pilgrim-login-panel">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-8 relative">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-700 to-emerald-900 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl border border-emerald-600/30">
            <Compass className="w-8 h-8 animate-spin-slow" />
          </div>
          <h3 className="font-sans font-black text-2xl sm:text-3xl tracking-tight text-white">Кабинет Паломника</h3>
          <p className="text-neutral-400 text-xs mt-2 leading-relaxed">
            Ваша персональная интеллектуальная система полной подготовки к священной Умре. Отслеживайте документы, изучайте лекции и общайтесь с группой.
          </p>
        </div>

        <form onSubmit={handlePilgrimLogin} className="space-y-5 relative">
          <div>
            <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 mb-2">
              Ваше Имя или Номер Телефона
            </label>
            <div className="relative">
              <User className="absolute left-4 top-3.5 w-4 h-4 text-emerald-500" />
              <input 
                type="text"
                required
                placeholder="Например: Ибрахим или +79..."
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                className="w-full bg-black/40 border border-neutral-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3.5 pl-11 pr-4 text-xs font-medium text-white placeholder-neutral-600 transition-all outline-none"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="bg-red-950/40 border border-red-900/50 p-3 rounded-lg text-[11px] text-red-400 text-center font-medium">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-emerald-700 hover:bg-emerald-600 active:scale-[0.99] text-neutral-950 font-black py-4 rounded-xl text-xs sm:text-sm tracking-wider uppercase transition-all shadow-lg hover:shadow-emerald-900/20 cursor-pointer"
          >
            {isLoading ? "Вход в систему..." : "Войти в Кабинет Паломника 🕋"}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-neutral-800/80 text-center">
          <p className="text-[10px] text-neutral-500 leading-normal">
            * Если вы не оформляли заявку ранее, укажите любое имя. Система мгновенно создаст демонстрационный интерактивный профиль с готовым прогрессом для демонстрации всех премиальных функций.
          </p>
        </div>
      </div>
    );
  }

  // Active status matching
  const totalCheckedPacking = checklistItems.filter(i => i.checked).length;
  const packingPercent = Math.round((totalCheckedPacking / checklistItems.length) * 100);

  // Ready level
  const spiritualLevel = isRitualsStudied ? 100 : 40;
  const docsLevel = isAllDocsReady ? 100 : 50;
  const packLevel = packingPercent;
  const averageReady = Math.round((spiritualLevel + docsLevel + packLevel) / 3);

  return (
    <div className={`rounded-3xl border transition-all ${pilgrimMode ? "bg-amber-950 text-amber-50 border-amber-800/80" : "bg-neutral-900 text-white border-neutral-800/60"} max-w-7xl mx-auto shadow-2xl relative`} id="cabinet-root">
      
      {/* Top Warning Banner / Pilgrim Mode Alert */}
      {pilgrimMode && (
        <div className="bg-amber-500 text-neutral-950 px-4 py-2.5 rounded-t-3xl font-sans font-black text-[11px] sm:text-xs flex items-center justify-between shadow-inner">
          <span className="flex items-center gap-2">
            <Flame className="w-4 h-4 animate-bounce" />
            <span>АКТИВИРОВАН РЕЖИМ ПАЛОМНИКА В МЕККЕ • БОЛЬШИЕ КНОПКИ • OFFLINE-ИНСТРУКЦИИ</span>
          </span>
          <button 
            onClick={() => setPilgrimMode(false)}
            className="bg-neutral-950/10 hover:bg-neutral-950/20 px-2 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase"
          >
            Выключить [X]
          </button>
        </div>
      )}

      {/* Cabin Header */}
      <div className="p-6 sm:p-8 border-b border-neutral-800/60 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/40 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
              Потоковая синхронизация
            </span>
            <span className="bg-neutral-800 text-neutral-400 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1">
              <Check className="w-2.5 h-2.5 text-emerald-500" />
              Доступно Офлайн
            </span>
          </div>
          
          <h3 className="font-sans font-black text-2xl sm:text-3xl text-white">
            Кабинет паломника: <span className="text-amber-400 font-extrabold">{loggedInPilgrim.name}</span>
          </h3>
          <p className="text-neutral-400 text-xs mt-1 max-w-2xl">
            Координируйте вашу поездку, изучайте материалы, совершайте тесты и будьте на связи с наставником.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          {/* Pilgrim Mode Switcher */}
          <button
            onClick={() => setPilgrimMode(!pilgrimMode)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black tracking-wider uppercase transition-all cursor-pointer border ${
              pilgrimMode 
                ? "bg-amber-400 text-neutral-950 border-amber-300" 
                : "bg-neutral-800 hover:bg-neutral-700 text-white border-neutral-700"
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>{pilgrimMode ? "Обычный режим" : "Режим паломника 🕋"}</span>
          </button>

          {/* SOS BUTTON */}
          <button
            onClick={() => setSosModalOpen(true)}
            className="bg-red-600 hover:bg-red-500 text-white font-black px-4 py-2.5 rounded-xl text-xs tracking-wider uppercase flex items-center gap-2 transition-all cursor-pointer animate-pulse border border-red-500"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>SOS Помощь 🚨</span>
          </button>

          <button 
            onClick={handleLogout}
            className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-bold px-3 py-2.5 rounded-xl text-xs transition-all cursor-pointer"
          >
            Выйти
          </button>
        </div>
      </div>

      {/* Main Split Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[600px]">
        
        {/* Navigation Sidebar (col-span-3) */}
        <div className="lg:col-span-3 border-r border-neutral-800/60 p-4 space-y-1.5 bg-black/10">
          <span className="text-[9px] font-mono font-bold text-neutral-500 block uppercase px-3 mb-2 tracking-widest">
            Разделы Кабинета
          </span>
          {[
            { id: "home", label: "🏠 Главная & ИИ-Наставник" },
            { id: "docs", label: "📄 Статус Документов" },
            { id: "lessons", label: "🎥 Видеоуроки & Тесты" },
            { id: "ebook", label: "📖 Электронная Книга" },
            { id: "duas", label: "🙏 Дуа & Азкары" },
            { id: "packing", label: "🧳 Что взять с собой" },
            { id: "schedule", label: "🚌 Расписание & Календарь" },
            { id: "maps", label: "📍 Карты Мекки и Медины" },
            { id: "chat", label: "💬 Чат группы" },
            { id: "media", label: "📸 Медиагалерея & 360°" },
            { id: "partner", label: "🤝 Личный Кабинет Партнера" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCabinetTab(tab.id as any)}
              className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                activeCabinetTab === tab.id 
                  ? "bg-emerald-900/50 text-emerald-300 border border-emerald-800/40" 
                  : "hover:bg-neutral-800 text-neutral-400 hover:text-white"
              }`}
            >
              <span>{tab.label}</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          ))}

          {/* Quick Stats sidebar widget */}
          <div className="mt-6 pt-6 border-t border-neutral-800/40 px-3 space-y-4">
            <div>
              <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider mb-1">Готовность к Умре</span>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-neutral-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${averageReady}%` }} />
                </div>
                <span className="text-[11px] font-mono font-black text-emerald-400">{averageReady}%</span>
              </div>
            </div>

            <div className="p-3 bg-neutral-950/50 rounded-xl border border-neutral-800/60 text-center">
              <span className="text-[9px] font-mono text-amber-400 block uppercase font-bold tracking-widest mb-0.5">ВЫЛЕТ ГРУППЫ</span>
              <span className="text-sm font-mono font-black text-white block">01 ОКТЯБРЯ 2026</span>
              <span className="text-[10px] text-neutral-400 block mt-0.5">Осталось: 92 дня</span>
            </div>
          </div>
        </div>

        {/* Workspace Display Area (col-span-9) */}
        <div className="lg:col-span-9 p-6 sm:p-8 space-y-8">
          
          {/* TAB 1: HOME & AI COACH */}
          {activeCabinetTab === "home" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Journeys Map Progress Bar */}
              <div className="bg-neutral-950/60 border border-neutral-800/40 rounded-2xl p-4 sm:p-5">
                <span className="text-[9px] font-mono font-bold text-emerald-400 block uppercase tracking-widest mb-3">
                  ИНТЕРАКТИВНАЯ КАРТА ВАШЕГО ПУТЕШЕСТВИЯ (JOURNEY MAP)
                </span>
                
                {/* Horizontal journey steppers */}
                <div className="grid grid-cols-5 md:grid-cols-10 gap-2 text-center text-[9px] font-mono font-black">
                  {[
                    { num: 1, label: "Мечта", active: true },
                    { num: 2, label: "Анализ", active: true },
                    { num: 3, label: "Намерение", active: true },
                    { num: 4, label: "Подготовка", active: true },
                    { num: 5, label: "Бронирование", active: true },
                    { num: 6, label: "Документы", active: true },
                    { num: 7, label: "Поездка", active: false },
                    { num: 8, label: "Возвращение", active: false },
                    { num: 9, label: "Отзывы", active: false },
                    { num: 10, label: "Новые", active: false }
                  ].map((step, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className={`w-6 h-6 rounded-full mx-auto flex items-center justify-center text-[10px] font-mono font-black border transition-all ${
                        step.active 
                          ? "bg-emerald-600 border-emerald-400 text-neutral-950 shadow-md shadow-emerald-900/30" 
                          : "bg-neutral-900 border-neutral-800 text-neutral-500"
                      }`}>
                        {step.num}
                      </div>
                      <span className={step.active ? "text-white" : "text-neutral-500"}>{step.label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-neutral-800/40 flex justify-between items-center text-xs">
                  <span className="text-neutral-400 font-medium">Ваш текущий этап: <strong className="text-white">Шаг 6 (Сбор и оформление документов)</strong></span>
                  <span className="text-emerald-400 font-bold font-mono">████████░░ 78% завершено</span>
                </div>
              </div>

              {/* Grid: AI Coach and Daily Tasks */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* AI Coach Card (col-span-6) */}
                <div className="md:col-span-6 bg-gradient-to-br from-emerald-950/40 to-black/20 border border-emerald-800/40 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-emerald-900/60 rounded-xl text-amber-400 border border-emerald-700/40">
                      <Sparkles className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-sans font-black text-sm text-white">Умный AI-Коуч Мотиватор</h4>
                      <p className="text-[10px] text-emerald-400 font-mono uppercase">Ежедневный духовный наставник</p>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-200 leading-relaxed italic bg-emerald-950/30 p-3.5 rounded-xl border border-emerald-800/20 font-sans">
                    «До вашей Умры осталось ровно 92 дня. Альхамдулиллях, ваши намерения крепки. Сегодня отличное время, чтобы посмотреть второй видеоурок и закрепить порядок прохождения Са'и между холмами Сафа и Марва. Стремитесь провести этот день в поминании Аллаха!»
                  </p>

                  <div className="text-[10px] text-neutral-400 leading-relaxed flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-amber-400" />
                    <span>ИИ Коуч каждый день генерирует уникальный духовный совет на основе вашего прогресса!</span>
                  </div>
                </div>

                {/* Daily tasks (col-span-6) */}
                <div className="md:col-span-6 bg-neutral-950/40 border border-neutral-800/40 rounded-2xl p-5 space-y-4">
                  <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-emerald-500" />
                    <span>Ваше Ежедневное Задание</span>
                  </h4>

                  <div className="space-y-2.5">
                    {[
                      { text: "Посмотреть видеоурок №2 (Обряды Тавафа)", completed: isRitualsStudied },
                      { text: "Выучить дуа Тальбии (Ляббайк)", completed: false },
                      { text: "Проверить паспорт в разделе документов", completed: loggedInPilgrim?.documents?.passport },
                      { text: "Пройти тест на знание обрядов Ихрама", completed: isRitualsStudied }
                    ].map((task, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2.5 rounded-xl bg-neutral-900 border border-neutral-800/40 text-xs font-semibold">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          task.completed ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" : "border-neutral-700 text-transparent"
                        }`}>
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className={task.completed ? "line-through text-neutral-500" : "text-neutral-200"}>{task.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Achievements Dashboard Widget */}
              <div className="bg-neutral-950/20 border border-neutral-800/40 rounded-2xl p-5 space-y-4">
                <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-amber-400" />
                  <span>Ваши Духовные Достижения ({[true, isAllDocsReady, isRitualsStudied, isSuitcasePacked, false].filter(Boolean).length} / 5)</span>
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    { label: "Первое намерение", desc: "Ният сделан", icon: "🏅", unlocked: true },
                    { label: "Документы готовы", desc: "Паспорт и виза", icon: "📄", unlocked: isAllDocsReady },
                    { label: "Изучил обряды", desc: "Тесты пройдены", icon: "📖", unlocked: isRitualsStudied },
                    { label: "Чемодан собран", desc: "Все вещи укомпл.", icon: "🧳", unlocked: isSuitcasePacked },
                    { label: "Совершил Умру", desc: "Завершил паломн.", icon: "🕋", unlocked: false }
                  ].map((ach, idx) => (
                    <div 
                      key={idx} 
                      className={`p-3.5 rounded-xl border text-center transition-all ${
                        ach.unlocked 
                          ? "bg-amber-950/20 border-amber-500/30 text-amber-100 shadow-md" 
                          : "bg-neutral-900/40 border-neutral-800/30 text-neutral-600"
                      }`}
                    >
                      <span className="text-2xl block mb-1.5 filter grayscale-0">{ach.icon}</span>
                      <p className="font-bold text-[10px] leading-tight block">{ach.label}</p>
                      <span className="text-[8px] text-neutral-500 block mt-0.5">{ach.desc}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: DOCUMENTS */}
          {activeCabinetTab === "docs" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-2xl p-5 space-y-4">
                <h4 className="font-sans font-black text-sm text-emerald-300 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-emerald-400" />
                  <span>Статус готовности документов</span>
                </h4>
                <p className="text-xs text-neutral-300 leading-normal">
                  Официальное оформление виз и билетов проверяется руководителем Камчыбеком в реальном времени. Следите за статусами ниже.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "Заграничный Паспорт паломника", status: loggedInPilgrim.documents?.passport, tag: "Одобрен ✅", desc: "Оригинал проверен куратором." },
                    { label: "Электронная Умра-Виза (KSA)", status: loggedInPilgrim.documents?.visa, tag: "Одобрена ✅", desc: "Зарегистрирована в Министерстве Хаджа Саудовской Аравии." },
                    { label: "Авиабилеты (багаж включен)", status: loggedInPilgrim.documents?.tickets, tag: "Выписан ✅", desc: "Рейс под управлением руководителя группы." },
                    { label: "Ваучер отеля в Мекке и Медине", status: loggedInPilgrim.documents?.hotel, tag: "Подтвержден ✅", desc: "Отели 5★ и 4★ забронированы." }
                  ].map((doc, idx) => (
                    <div key={idx} className="bg-neutral-900 p-4 rounded-xl border border-neutral-800/50 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-white">{doc.label}</span>
                        {doc.status ? (
                          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full text-[9px] font-bold">
                            {doc.tag}
                          </span>
                        ) : (
                          <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full text-[9px] font-bold">
                            В обработке ⏳
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-neutral-400 mt-2 leading-normal">{doc.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VIDEO LESSONS & QUIZZES */}
          {activeCabinetTab === "lessons" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h4 className="font-sans font-black text-base text-white">Интерактивный Лекторий подготовки</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Lessons list (col-span-6) */}
                <div className="md:col-span-6 space-y-4">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">Подготовительные Видеолекции</span>
                  
                  {[
                    { title: "Урок 1: Вступление в Ихрам", duration: "8 минут", watched: isRitualsStudied, desc: "Как правильно очистить тело, надеть ихрам и закрепить ният на микате." },
                    { title: "Урок 2: Разбор обрядов Тавафа", duration: "12 минут", watched: isRitualsStudied, desc: "Подробный разбор 7 кругов вокруг Каабы, молитв и макама Ибрахима." },
                    { title: "Урок 3: Обряды Са'и и завершение", duration: "10 минут", watched: false, desc: "Бег между Сафа и Марва, правила стрижки волос (хальк/таксыр)." }
                  ].map((lesson, idx) => (
                    <div key={idx} className="bg-neutral-900 p-4 rounded-2xl border border-neutral-800/60 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-800 rounded-xl flex items-center justify-center text-white cursor-pointer hover:bg-emerald-700 transition-all">
                          <Play className="w-5 h-5 fill-current" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white">{lesson.title}</p>
                          <span className="text-[9px] font-mono text-neutral-500">{lesson.duration} • Видеоинструкция</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-neutral-400 leading-normal">{lesson.desc}</p>
                    </div>
                  ))}
                </div>

                {/* Quizzes panel (col-span-6) */}
                <div className="md:col-span-6 space-y-4">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">Проверка Знаний (Тесты)</span>
                  
                  {LESSON_QUIZZES.map((quiz) => {
                    const answeredIdx = quizAnswers[quiz.id];
                    return (
                      <div key={quiz.id} className="bg-neutral-950/40 border border-neutral-800/40 rounded-2xl p-5 space-y-3">
                        <span className="text-[9px] font-mono font-bold text-amber-400 block uppercase">{quiz.lessonTitle}</span>
                        <h5 className="text-xs font-bold text-neutral-200 leading-relaxed">{quiz.question}</h5>
                        
                        <div className="space-y-1.5">
                          {quiz.options.map((opt, oIdx) => {
                            const isSelected = answeredIdx === oIdx;
                            const isAnswered = answeredIdx !== undefined;
                            
                            let btnStyle = "bg-neutral-900 border-neutral-800 hover:border-neutral-700 text-neutral-300";
                            if (isAnswered) {
                              if (opt.isCorrect) {
                                btnStyle = "bg-emerald-950/40 border-emerald-500/50 text-emerald-300";
                              } else if (isSelected) {
                                btnStyle = "bg-red-950/40 border-red-500/50 text-red-300";
                              } else {
                                btnStyle = "bg-neutral-900/20 border-neutral-950 text-neutral-600";
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                disabled={isAnswered}
                                onClick={() => handleSelectQuizOption(quiz.id, oIdx, opt.isCorrect)}
                                className={`w-full text-left p-2.5 rounded-xl text-[11px] font-semibold transition-all border ${btnStyle}`}
                              >
                                {opt.text}
                              </button>
                            );
                          })}
                        </div>

                        {answeredIdx !== undefined && (
                          <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-[10px] text-neutral-400 leading-relaxed">
                            {quiz.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: E-BOOK */}
          {activeCabinetTab === "ebook" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center border-b border-neutral-800/60 pb-3">
                <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
                  Электронная библиотека • Учебная книга паломника
                </span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>3 главы доступно офлайн</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Chapters Navigation (col-span-4) */}
                <div className="md:col-span-4 space-y-1.5">
                  {BOOK_CHAPTERS.map((chap, idx) => (
                    <button
                      key={chap.id}
                      onClick={() => setSelectedChapterIndex(idx)}
                      className={`w-full text-left p-3 rounded-xl text-xs font-bold border transition-all ${
                        selectedChapterIndex === idx 
                          ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-300" 
                          : "bg-neutral-900/60 border-neutral-800/30 text-neutral-400 hover:text-white"
                      }`}
                    >
                      {chap.title}
                    </button>
                  ))}
                </div>

                {/* Chapter Content Reader (col-span-8) */}
                <div className="md:col-span-8 bg-neutral-950 p-6 rounded-2xl border border-neutral-800/60 space-y-4">
                  <h4 className="font-sans font-black text-base text-white border-b border-neutral-800/60 pb-2">
                    {BOOK_CHAPTERS[selectedChapterIndex].title}
                  </h4>
                  
                  <p className="text-xs text-neutral-300 leading-relaxed font-sans whitespace-pre-line">
                    {BOOK_CHAPTERS[selectedChapterIndex].content}
                  </p>

                  <div className="flex justify-between items-center pt-4 border-t border-neutral-800/40 text-[10px] text-neutral-400 font-mono">
                    <span>Глава {selectedChapterIndex + 1} из {BOOK_CHAPTERS.length}</span>
                    <span>Редактор: Камчыбек И.</span>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: DUAS & AZKAR */}
          {activeCabinetTab === "duas" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Duas list (col-span-7) */}
                <div className="md:col-span-7 space-y-4">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">Сборник Обрядовых Дуа</span>
                  
                  {CABINET_DUAS.map((dua) => (
                    <div key={dua.id} className="bg-neutral-950/40 border border-neutral-800/60 rounded-2xl p-5 space-y-4">
                      <div className="flex justify-between items-center border-b border-neutral-800/60 pb-2">
                        <span className="text-xs font-bold text-white">{dua.title}</span>
                        <button
                          onClick={() => handleDuaAudioPlay(dua.id)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                            playingDuaId === dua.id 
                              ? "bg-amber-400 text-neutral-950 border-amber-300" 
                              : "bg-neutral-900 border-neutral-800 text-neutral-300"
                          }`}
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>{playingDuaId === dua.id ? "Проигрывается..." : "Аудиогид"}</span>
                        </button>
                      </div>

                      {/* Arabic */}
                      <p className="text-right font-sans text-xl font-extrabold text-amber-400 tracking-wide leading-loose" dir="rtl">
                        {dua.arabic}
                      </p>

                      {/* Translit */}
                      <div className="text-[10px] font-sans italic text-emerald-400 leading-relaxed">
                        <strong>Транслитерация:</strong> {dua.translit}
                      </div>

                      {/* Transl */}
                      <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                        <strong>Перевод:</strong> {dua.transl}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Digital Tasbih counter (col-span-5) */}
                <div className="md:col-span-5 bg-gradient-to-br from-neutral-950 to-black/30 border border-neutral-800/60 rounded-2xl p-6 flex flex-col items-center justify-between space-y-6">
                  <div className="text-center w-full">
                    <span className="text-[10px] font-mono font-bold text-emerald-400 block uppercase tracking-widest mb-1">ЭЛЕКТРОННЫЙ ТАСБИХ</span>
                    <span className="text-[9px] text-neutral-500 block">Нажимайте на круглый диск для подсчета Азкаров</span>
                  </div>

                  {/* Tasbih Target Switcher */}
                  <div className="flex gap-2.5">
                    {[33, 99, 100].map((num) => (
                      <button
                        key={num}
                        onClick={() => { setTasbihTarget(num); setTasbihCount(0); }}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold font-mono ${
                          tasbihTarget === num ? "bg-emerald-800 text-white" : "bg-neutral-900 text-neutral-500"
                        }`}
                      >
                        цель: {num}
                      </button>
                    ))}
                  </div>

                  {/* Big round count button */}
                  <button
                    onClick={() => {
                      if (tasbihCount < tasbihTarget) {
                        setTasbihCount(prev => prev + 1);
                      } else {
                        // Reset count on next click
                        setTasbihCount(1);
                      }
                    }}
                    className="w-32 h-32 rounded-full bg-gradient-to-br from-emerald-800 to-emerald-950 hover:from-emerald-700 hover:to-emerald-900 active:scale-[0.96] border border-emerald-600/30 flex flex-col items-center justify-center transition-all shadow-xl shadow-emerald-950/60 cursor-pointer relative"
                  >
                    <span className="text-[10px] font-mono text-emerald-400 block">Количество</span>
                    <span className="text-4xl font-mono font-black text-white">{tasbihCount}</span>
                    <span className="text-[9px] font-mono text-neutral-500 block">из {tasbihTarget}</span>
                    
                    {tasbihCount === tasbihTarget && (
                      <div className="absolute inset-0 bg-amber-500/10 rounded-full border border-amber-500 animate-ping" />
                    )}
                  </button>

                  {/* Reset Counter */}
                  <button
                    onClick={() => setTasbihCount(0)}
                    className="flex items-center gap-1 text-[10px] font-bold text-neutral-400 hover:text-white transition-all"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Сбросить счетчик</span>
                  </button>

                </div>

              </div>
            </div>
          )}

          {/* TAB 6: PACKING CHECKLIST */}
          {activeCabinetTab === "packing" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-neutral-950/40 border border-neutral-800/40 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-emerald-500" />
                    <span>Чек-лист вещей в дорогу</span>
                  </h4>
                  <span className="text-xs font-mono font-bold text-amber-400">Собрано: {packingPercent}%</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {checklistItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleToggleCheck(item.id)}
                      className="w-full text-left p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800/80 border border-neutral-800/40 flex items-center gap-3 text-xs font-semibold transition-all cursor-pointer"
                    >
                      <input 
                        type="checkbox"
                        checked={item.checked}
                        readOnly
                        className="rounded border-neutral-700 text-emerald-600 focus:ring-emerald-500"
                      />
                      <span className={item.checked ? "line-through text-neutral-500 font-normal" : "text-neutral-200"}>
                        {item.text}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SCHEDULE & CALENDAR */}
          {activeCabinetTab === "schedule" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-neutral-950/40 border border-neutral-800/40 rounded-2xl p-5 space-y-4">
                <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                  <span>Полетное и организационное расписание</span>
                </h4>

                <div className="relative border-l border-neutral-800 pl-4 space-y-6 text-xs">
                  <div className="relative">
                    <div className="absolute -left-5.5 top-1 w-3 h-3 rounded-full bg-emerald-600 border border-neutral-950" />
                    <span className="font-mono text-[9px] font-bold text-amber-500 uppercase">Сентябрь 24, 2026</span>
                    <h5 className="font-black text-sm text-white mt-0.5">Вводный семинар в Бишкеке</h5>
                    <p className="text-neutral-400 mt-1">Очная встреча со всей группой. Камчыбек раздаст паломникам путевые сумки, ихрамы и печатные книги-путеводители.</p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-5.5 top-1 w-3 h-3 rounded-full bg-neutral-700 border border-neutral-950" />
                    <span className="font-mono text-[9px] font-bold text-neutral-500 uppercase">Октябрь 01, 2026</span>
                    <h5 className="font-black text-sm text-white mt-0.5">Вылет группы по маршруту</h5>
                    <p className="text-neutral-400 mt-1">Рейс Бишкек - Джидда (или через Шарджу). Сбор группы в аэропорту за 3 часа до вылета.</p>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-5.5 top-1 w-3 h-3 rounded-full bg-neutral-700 border border-neutral-950" />
                    <span className="font-mono text-[9px] font-bold text-neutral-500 uppercase">Октябрь 02 - 05, 2026</span>
                    <h5 className="font-black text-sm text-white mt-0.5">Пребывание в Пресветлой Медине</h5>
                    <p className="text-neutral-400 mt-1">Проживание в 5★ отеле около Масджид ан-Набави. Ежедневные лекции, посещение Рауды и поездки по историческим местам.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: MAPS */}
          {activeCabinetTab === "maps" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-neutral-950/40 border border-neutral-800/40 rounded-2xl p-5 space-y-4">
                <h4 className="font-sans font-black text-sm text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  <span>Интерактивные Карты Святынь</span>
                </h4>
                <p className="text-xs text-neutral-300 leading-normal">
                  Такси-карты и ключевые точки с переводами на арабский язык для водителей в Мекке и Медине.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Mecca Map */}
                  <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-3">
                    <span className="text-[9px] font-mono font-bold text-amber-500 uppercase block">МЕККА (MECCA MAP GUIDE)</span>
                    <h5 className="text-xs font-black text-white">Место встречи: Масджид аль-Харам</h5>
                    <div className="p-3 bg-black/40 rounded-lg text-[10px] font-mono text-neutral-400 leading-relaxed border border-neutral-800">
                      <strong>Отель:</strong> Pullman Zamzam Makkah <br />
                      <strong>Показать таксисту:</strong> فندق بولمان زمزم مكة المكرمة
                    </div>
                    <span className="text-[10px] text-neutral-400 block">
                      📌 Ключевые точки: Баб ас-Салям (Ворота Мира), горы Сафа и Марва, Станция такси у башни Zamzam.
                    </span>
                  </div>

                  {/* Madinah Map */}
                  <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-3">
                    <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase block">МЕДИНА (MEDINA MAP GUIDE)</span>
                    <h5 className="text-xs font-black text-white">Место встречи: Мечеть Пророка</h5>
                    <div className="p-3 bg-black/40 rounded-lg text-[10px] font-mono text-neutral-400 leading-relaxed border border-neutral-800">
                      <strong>Отель:</strong> Pullman Nokhba Madinah <br />
                      <strong>Показать таксисту:</strong> فندق بولمان النخبة بالمدينة المنورة
                    </div>
                    <span className="text-[10px] text-neutral-400 block">
                      📌 Ключевые точки: Кладбище Баки (рядом со входом), Ворота №25 (для женщин), Мечеть Куба.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: GROUP CHAT */}
          {activeCabinetTab === "chat" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-neutral-950/60 border border-neutral-800/40 rounded-2xl p-4 sm:p-5 flex flex-col h-[500px]">
                
                {/* Chat Header */}
                <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3 mb-4">
                  <div>
                    <h4 className="font-sans font-black text-sm text-white">Чат Группы • Осенняя Умра 2026</h4>
                    <p className="text-[9px] text-emerald-400 font-mono">Руководитель Камчыбек в сети</p>
                  </div>
                  <span className="bg-emerald-950 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                    4 участника
                  </span>
                </div>

                {/* Messages Panel */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-1 mb-4">
                  {chatMessages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex flex-col max-w-[80%] ${
                        msg.sender === loggedInPilgrim.name ? "ml-auto items-end" : "mr-auto items-start"
                      }`}
                    >
                      <span className="text-[9px] text-neutral-500 mb-0.5">{msg.sender} • {msg.time}</span>
                      <div className={`p-3 rounded-2xl text-xs font-medium leading-relaxed ${
                        msg.sender === loggedInPilgrim.name 
                          ? "bg-emerald-800 text-white rounded-tr-none" 
                          : msg.isLeader 
                            ? "bg-amber-950/30 text-amber-200 border border-amber-500/20 rounded-tl-none" 
                            : "bg-neutral-900 text-neutral-300 border border-neutral-800/40 rounded-tl-none"
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <form onSubmit={handleSendChatMessage} className="flex gap-2 border-t border-neutral-800/80 pt-3">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Задайте вопрос руководителю в чат..."
                    className="flex-1 bg-neutral-900 border border-neutral-800 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-2.5 px-3.5 text-xs text-white"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-700 hover:bg-emerald-600 text-neutral-950 font-black px-4 rounded-xl text-xs tracking-wider uppercase flex items-center justify-center cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

              </div>
            </div>
          )}

          {/* TAB 10: MEDIA GALLERY */}
          {activeCabinetTab === "media" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-neutral-950/40 border border-neutral-800/40 rounded-2xl p-5 space-y-4">
                <h4 className="font-sans font-black text-sm text-white">Медиагалерея и 360° Панорамы</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-center space-y-2">
                    <div className="w-full h-32 bg-emerald-950/20 rounded-lg flex items-center justify-center text-amber-400">
                      <Play className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-bold text-white block">Видео-отчёт группы (Весна 2026)</span>
                  </div>

                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-center space-y-2">
                    <div className="w-full h-32 bg-emerald-950/20 rounded-lg flex items-center justify-center text-emerald-400">
                      <Compass className="w-10 h-10 animate-spin-slow" />
                    </div>
                    <span className="text-xs font-bold text-white block">360° Виртуальный Тур по Каабе</span>
                  </div>

                  <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-center space-y-2">
                    <div className="w-full h-32 bg-emerald-950/20 rounded-lg flex items-center justify-center text-blue-400">
                      <MapPin className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-bold text-white block">Панорама Мечети Пророка в Медине</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 11: PARTNER CABINET */}
          {activeCabinetTab === "partner" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="bg-neutral-950/40 border border-neutral-800/40 rounded-2xl p-5 space-y-6">
                
                {/* Header */}
                <div className="flex justify-between items-start border-b border-neutral-800/60 pb-4">
                  <div>
                    <h4 className="font-sans font-black text-sm text-white">Личный Кабинет Партнера (Амбассадор Умры)</h4>
                    <p className="text-[10px] text-neutral-400 mt-1">Приглашайте друзей и близких разделить благое поклонение и получайте вознаграждения.</p>
                  </div>
                  <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                    Базовый статус
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-neutral-900 p-3.5 rounded-xl border border-neutral-800 text-center">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold">Приглашено людей</span>
                    <span className="text-xl font-mono font-black text-white">4 паломника</span>
                  </div>
                  <div className="bg-neutral-900 p-3.5 rounded-xl border border-neutral-800 text-center">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold">Текущий баланс</span>
                    <span className="text-xl font-mono font-black text-emerald-400">$350</span>
                  </div>
                  <div className="bg-neutral-900 p-3.5 rounded-xl border border-neutral-800 text-center">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold">Выплачено всего</span>
                    <span className="text-xl font-mono font-black text-white">$1,200</span>
                  </div>
                  <div className="bg-neutral-900 p-3.5 rounded-xl border border-neutral-800 text-center">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold">Размер кэшбэка</span>
                    <span className="text-xl font-mono font-black text-amber-400">5% / чел</span>
                  </div>
                </div>

                {/* Invitation Link builder */}
                <div className="space-y-2 bg-neutral-950 p-4 rounded-xl border border-neutral-800">
                  <label className="block text-[10px] font-mono font-bold uppercase text-neutral-400">
                    Ваша персональная партнерская ссылка
                  </label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      readOnly
                      value={`https://umrah-niyyah.kg/?ref=${loggedInPilgrim.name.toLowerCase()}`}
                      className="flex-1 bg-black/40 border border-neutral-800 rounded-lg p-2.5 text-[11px] font-mono text-emerald-400"
                    />
                    <button
                      onClick={() => alert("Ссылка скопирована!")}
                      className="bg-emerald-700 hover:bg-emerald-600 text-neutral-950 font-black px-4 rounded-lg text-xs tracking-wider uppercase cursor-pointer"
                    >
                      Копировать
                    </button>
                  </div>
                </div>

                {/* History list */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-widest block">История Выплат</span>
                  <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800 text-xs text-neutral-400 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-white">Выплата за паломника: Брат Акрам</p>
                      <span className="text-[9px] text-neutral-500">20 июня 2026</span>
                    </div>
                    <span className="text-emerald-400 font-mono font-bold">+$150 • Выплачено</span>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

      {/* EMERGENCY SOS MODAL POPUP */}
      {sosModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-in fade-in" id="sos-modal">
          <div className="bg-red-950/95 text-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-red-500/40 shadow-2xl space-y-6 relative">
            
            <div className="text-center space-y-3">
              <div className="w-14 h-14 bg-red-600 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-lg shadow-red-900/50">
                <ShieldAlert className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-sans font-black text-xl tracking-tight">ЭКСТРЕННАЯ ПОМОЩЬ ПАЛОМНИКУ</h4>
              <p className="text-xs text-red-200/80 leading-normal">
                При возникновении трудностей, потере группы или медицинских вопросах в Мекке и Медине немедленно воспользуйтесь контактами ниже.
              </p>
            </div>

            <div className="space-y-3">
              
              {/* Leader contact */}
              <div className="p-4 bg-black/40 rounded-xl border border-red-500/20 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-mono font-bold text-amber-400 uppercase block">РУКОВОДИТЕЛЬ ГРУППЫ</span>
                  <p className="font-bold text-white text-xs sm:text-sm">Камчыбек (в Мекке / Медине)</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Круглосуточно, звонки / WhatsApp</p>
                </div>
                <button 
                  onClick={() => window.open("tel:+79965551234")}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white p-2.5 rounded-xl cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                </button>
              </div>

              {/* Taxi Address cards */}
              <div className="p-4 bg-black/40 rounded-xl border border-red-500/20 space-y-2">
                <span className="text-[9px] font-mono font-bold text-red-400 uppercase block">НАШ ОТЕЛЬ В МЕККЕ</span>
                <p className="text-xs font-bold text-white">Pullman Zamzam Makkah Tower</p>
                
                <div className="bg-black/60 p-3 rounded-lg border border-red-500/10 text-right leading-loose">
                  <span className="text-sm font-sans text-amber-400 font-extrabold block tracking-wide" dir="rtl">
                    فندق بولمان زمزم مكة المكرمة
                  </span>
                  <span className="text-[9px] text-neutral-500 block mt-1">Покажите это таксисту для возвращения</span>
                </div>
              </div>

            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setSosModalOpen(false)}
                className="w-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 font-bold py-3 rounded-xl text-xs tracking-wider uppercase transition-all cursor-pointer"
              >
                Закрыть окно экстренной помощи
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
