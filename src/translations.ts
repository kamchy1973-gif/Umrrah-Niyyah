export interface TranslationSchema {
  heroTitle: string;
  heroSubtitle: string;
  startAnalysisBtn: string;
  watchVideoBtn: string;
  countdownLabel: string;
  meccaTimeLabel: string;
  seatsLeftLabel: string;
  ratingLabel: string;
  pilgrimsCompletedLabel: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;

  // Screen 2
  quizTitle: string;
  quizSubtitle: string;
  quizQuestion: string;
  geminiAdviceTitle: string;
  geminiGenerating: string;
  getPersonalAdviceBtn: string;

  // Screen 3
  readinessTitle: string;
  readinessSubtitle: string;
  readinessSpiritual: string;
  readinessFinancial: string;
  readinessDocuments: string;
  readinessPhysical: string;
  readinessPsychological: string;
  whatToDoNext: string;

  // Screen 4
  intentionTitle: string;
  intentionSubtitle: string;
  namePlaceholder: string;
  cityPlaceholder: string;
  countryPlaceholder: string;
  selectDuaLabel: string;
  customDuaLabel: string;
  generateCertificateBtn: string;
  certificateTitle: string;
  downloadPngBtn: string;
  downloadPdfBtn: string;
  shareLabel: string;

  // Screen 5
  videoTitle: string;
  videoSubtitle: string;
  meetLeaderBtn: string;

  // Screen 6
  programsTitle: string;
  programsSubtitle: string;
  durationLabel: string;
  nightsMedina: string;
  nightsMakkah: string;
  bookBtn: string;

  // Screen 7
  whyUsTitle: string;
  whyUsSubtitle: string;

  // Screen 8
  includedTitle: string;
  includedSubtitle: string;
  includedHeading: string;
  excludedHeading: string;

  // Screen 9
  reviewsTitle: string;
  reviewsSubtitle: string;
  filterAll: string;
  filterText: string;
  filterVideo: string;

  // Screen 10
  faqTitle: string;
  faqSubtitle: string;
  faqSearchPlaceholder: string;

  // Screen 11
  aiAssistantTitle: string;
  aiAssistantSubtitle: string;
  aiChatPlaceholder: string;
  aiDisclaimer: string;

  // Screen 12
  submitTitle: string;
  submitSubtitle: string;
  groupSizeLabel: string;
  commentLabel: string;
  submitFormBtn: string;
  successMsg: string;

  // Admin & Pilgrim Cabinet Nav
  adminLoginBtn: string;
  pilgrimCabinetBtn: string;
  homeBtn: string;
}

export const TRANSLATIONS: Record<string, TranslationSchema> = {
  ru: {
    heroTitle: "Сделай первый шаг к Умре",
    heroSubtitle: "Возможно именно сегодня Аллах открывает тебе путь в Священный Дом. Начни свое духовное путешествие осознанно.",
    startAnalysisBtn: "Начать самоанализ 🧭",
    watchVideoBtn: "Обращение руководителя 🎥",
    countdownLabel: "До старта Осенней Умры 2026:",
    meccaTimeLabel: "Время в Мекке:",
    seatsLeftLabel: "Осталось свободных мест в группе",
    ratingLabel: "Средний рейтинг выпускников",
    pilgrimsCompletedLabel: "паломников уже совершили поездку с нами",
    days: "дн",
    hours: "ч",
    minutes: "мин",
    seconds: "сек",

    // Screen 2
    quizTitle: "Духовный самоанализ",
    quizSubtitle: "Искренний диалог с собой — первый шаг к осознанному паломничеству.",
    quizQuestion: "Что вас сдерживает или вызывает сомнения прямо сейчас?",
    geminiAdviceTitle: "Напутствие на основе Аятов и Хадисов от ИИ-помощника:",
    geminiGenerating: "ИИ анализирует ваше препятствие, ищет мудрость из Священного Корана и Сунны...",
    getPersonalAdviceBtn: "Получить совет от ИИ-Помощника",

    // Screen 3
    readinessTitle: "Оценка готовности к Умре",
    readinessSubtitle: "Оцените ваш уровень готовности по пяти ключевым направлениям.",
    readinessSpiritual: "Духовная готовность",
    readinessFinancial: "Финансовая готовность",
    readinessDocuments: "Документы (Паспорт/Виза)",
    readinessPhysical: "Физическая выносливость",
    readinessPsychological: "Психологический настрой",
    whatToDoNext: "Что необходимо сделать дальше:",

    // Screen 4
    intentionTitle: "Намерение (Ният) на Умру",
    intentionSubtitle: "Сделайте твердое намерение, и мы создадим красивое свидетельство паломника.",
    namePlaceholder: "Введите ваше имя паломника (например, Ибрахим)",
    cityPlaceholder: "Ваш город (например, Бишкек)",
    countryPlaceholder: "Ваша страна (например, Кыргызстан)",
    selectDuaLabel: "Выберите дуа, которое откликается в вашем сердце:",
    customDuaLabel: "Или напишите свою искреннюю дуа на любом языке:",
    generateCertificateBtn: "Закрепить Намерение и Создать Свидетельство ✨",
    certificateTitle: "Свидетельство о духовном намерении",
    downloadPngBtn: "Скачать свидетельство (PNG)",
    downloadPdfBtn: "Скачать в формате PDF",
    shareLabel: "Поделиться намерением с близкими:",

    // Screen 5
    videoTitle: "Видеообращение руководителя группы",
    videoSubtitle: "Камчыбек лично встречает каждого паломника и сопровождает на всём пути.",
    meetLeaderBtn: "Познакомиться лично / Задать вопрос в чате",

    // Screen 6
    programsTitle: "Программы Умры 2026/2027",
    programsSubtitle: "Сбалансированные пакеты без скрытых переплат с сопровождением Камчыбека.",
    durationLabel: "Продолжительность",
    nightsMedina: "ночи в Медине",
    nightsMakkah: "ночей в Мекке",
    bookBtn: "Забронировать место",

    // Screen 7
    whyUsTitle: "Почему паломники доверяют нам",
    whyUsSubtitle: "Мы строим наше служение на искренности (Ихляс), заботе и безопасности.",

    // Screen 8
    includedTitle: "Детализация расходов",
    includedSubtitle: "Честный расклад: мы открыто показываем, на что идет каждая копейка.",
    includedHeading: "Включено в стоимость:",
    excludedHeading: "Оплачивается отдельно:",

    // Screen 9
    reviewsTitle: "Отзывы наших братьев и сестер",
    reviewsSubtitle: "Искренние слова тех, кто уже прикоснулся к Священной Каабе вместе с нами.",
    filterAll: "Все отзывы",
    filterText: "Только текстовые",
    filterVideo: "С видеоотчетом",

    // Screen 10
    faqTitle: "Часто задаваемые вопросы (FAQ)",
    faqSubtitle: "Мы собрали исчерпывающие ответы на 20 самых популярных вопросов о подготовке к Умре.",
    faqSearchPlaceholder: "Поиск по вопросам (например: виза, дети, махрам)...",

    // Screen 11
    aiAssistantTitle: "Исламский ИИ-консультант",
    aiAssistantSubtitle: "Задайте любой вопрос о правилах, обрядах и подготовке к Умре. Наш ассистент ответит на основе Сунны.",
    aiChatPlaceholder: "Например: 'Как правильно надеть ихрам?' или 'Какие лекарства взять с собой?'...",
    aiDisclaimer: "ИИ-консультант не дает окончательных фетв. При сложных вопросах обращайтесь к руководителю группы Камчыбеку.",

    // Screen 12
    submitTitle: "Оставить заявку на консультацию",
    submitSubtitle: "Оставьте ваши контакты. Камчыбек свяжется с вами по WhatsApp или Telegram для душевной беседы.",
    groupSizeLabel: "Количество человек (включая вас)",
    commentLabel: "Ваши пожелания или вопросы к Камчыбеку",
    submitFormBtn: "Отправить заявку и сделать шаг к мечте",
    successMsg: "Баракаллах! Ваша заявка успешно отправлена. Камчыбек свяжется с вами в ближайшее время.",

    adminLoginBtn: "Панель куратора (CRM)",
    pilgrimCabinetBtn: "Кабинет паломника 🕋",
    homeBtn: "Главная страница"
  },
  ky: {
    heroTitle: "Умрага биринчи кадамыңызды жасаңыз",
    heroSubtitle: "Мүмкүн дал ушул бүгүн Аллах сизге Ыйык Үйгө жол ачып жаткандыр. Рухий сапарыңызды аң-сезимдүү баштаңыз.",
    startAnalysisBtn: "Өзүн-өзү талдоо 🧭",
    watchVideoBtn: "Жетекчинин кайрылуусу 🎥",
    countdownLabel: "Күзгү Умра 2026 башталгыча убакыт:",
    meccaTimeLabel: "Меккедеги убакыт:",
    seatsLeftLabel: "Тайпада калган бош орундар",
    ratingLabel: "Бүтүрүүчүлөрдүн орточо рейтинги",
    pilgrimsCompletedLabel: "зыяратчылар биз менен ийгиликтүү барып келишти",
    days: "күн",
    hours: "саат",
    minutes: "мүн",
    seconds: "сек",

    // Screen 2
    quizTitle: "Рухий өзүн-өзү талдоо",
    quizSubtitle: "Өзүңүз менен ачык сүйлөшүү — аң-сезимдүү зыяратка биринчи кадам.",
    quizQuestion: "Азыркы учурда сизге эмне тоскоол болуп жатат же кандай шектенүүлөр бар?",
    geminiAdviceTitle: "Жасалма интеллекттин Аят жана Хадистерге негизделген насааты:",
    geminiGenerating: "ЖИ сиздин тоскоолуңузду талдап, Ыйык Курандан жана Сүннөттөн акылмандык издеп жатат...",
    getPersonalAdviceBtn: "ИИ-Жардамчыдан кеңеш алуу",

    // Screen 3
    readinessTitle: "Умрага даярдыкты баалоо",
    readinessSubtitle: "Беш негизги багыт боюнча даярдык деңгээлиңизди баалаңыз.",
    readinessSpiritual: "Рухий даярдык",
    readinessFinancial: "Финансылык даярдык",
    readinessDocuments: "Документтер (Паспорт/Виза)",
    readinessPhysical: "Физикалык туруктуулук",
    readinessPsychological: "Психологиялык маанай",
    whatToDoNext: "Кийинки кадамдар:",

    // Screen 4
    intentionTitle: "Умрага ният кылуу",
    intentionSubtitle: "Бекем ният кылыңыз, биз сизге кооз зыяратчы күбөлүгүн түзүп беребиз.",
    namePlaceholder: "Зыяратчынын атын киргизиңиз (мисалы, Ибрахим)",
    cityPlaceholder: "Шаарыңыз (мисалы, Бишкек)",
    countryPlaceholder: "Өлкөңүз (мисалы, Кыргызстан)",
    selectDuaLabel: "Жүрөгүңүзгө жакын дубаны тандаңыз:",
    customDuaLabel: "Же өзүңүздүн чын жүрөктөн чыккан дубаңызды жазыңыз:",
    generateCertificateBtn: "Ниятты бекитүү жана Күбөлүк түзүү ✨",
    certificateTitle: "Рухий ният жөнүндө күбөлүк",
    downloadPngBtn: "Күбөлүктү жүктөө (PNG)",
    downloadPdfBtn: "PDF форматында жүктөө",
    shareLabel: "Жакындарыңыз менен бөлүшүңүз:",

    // Screen 5
    videoTitle: "Тайпа жетекчисинин видео кайрылуусу",
    videoSubtitle: "Камчыбек ар бир зыяратчыны жеке өзү тосуп алып, сапар бою коштоп жүрөт.",
    meetLeaderBtn: "Жетекчи менен таанышуу / Чатта суроо берүү",

    // Screen 6
    programsTitle: "Умра программалары 2026/2027",
    programsSubtitle: "Камчыбектин коштоосунда ашыкча төлөмдөрсүз балансталган пакеттер.",
    durationLabel: "Узактыгы",
    nightsMedina: "Мединада түн",
    nightsMakkah: "Меккеде түн",
    bookBtn: "Орун ээлөө",

    // Screen 7
    whyUsTitle: "Зыяратчылар эмне үчүн бизге ишенишет",
    whyUsSubtitle: "Биз кызматтарыбызды чын ыкластан, камкордук жана коопсуздук менен курабыз.",

    // Screen 8
    includedTitle: "Чыгымдардын толук деталдары",
    includedSubtitle: "Ачык-айкындуулук: ар бир тыйын кайда жумшалаарын көрсөтөбүз.",
    includedHeading: "Баасына киргизилген:",
    excludedHeading: "Өзүнчө төлөнөт:",

    // Screen 9
    reviewsTitle: "Биздин бир туугандардын пикирлери",
    reviewsSubtitle: "Биз менен бирге Каабага барып келгендердин чын жүрөктөн чыккан сөздөрү.",
    filterAll: "Бардык пикирлер",
    filterText: "Текст түрүндө гана",
    filterVideo: "Видео менен",

    // Screen 10
    faqTitle: "Көп берилүүчү суроолор (FAQ)",
    faqSubtitle: "Умрага даярдануу боюнча эң популярдуу 20 суроого толук жоопторду топтодук.",
    faqSearchPlaceholder: "Суроолорду издөө (мисалы: виза, балдар, махрам)...",

    // Screen 11
    aiAssistantTitle: "Исламдык ИИ-кеңешчиси",
    aiAssistantSubtitle: "Умра эрежелери, ибадаттар жана даярдыктар боюнча каалаган суроону бериңиз.",
    aiChatPlaceholder: "Мисалы: 'Ихрамды кантип туура киет?' же 'Кандай дары-дармектерди алуу керек?'...",
    aiDisclaimer: "ИИ-кеңешчиси акыркы чечимди (фатва) бербейт. Татаал суроолор боюнча тайпа жетекчиси Камчыбекке кайрылыңыз.",

    // Screen 12
    submitTitle: "Консультацияга билдирүү калтыруу",
    submitSubtitle: "Байланыш маалыматыңызды калтырыңыз. Камчыбек сиз менен байланышат.",
    groupSizeLabel: "Адамдардын саны (сизди кошкондо)",
    commentLabel: "Камчыбекке каалоо-тилектериңиз же суроолоруңуз",
    submitFormBtn: "Билдирмени жөнөтүү жана кыялга кадам таштоо",
    successMsg: "Баракаллах! Билдирмеңиз ийгиликтүү жөнөтүлдү. Камчыбек сиз менен жакында байланышат.",

    adminLoginBtn: "Куратордун панели (CRM)",
    pilgrimCabinetBtn: "Зыяратчынын кабинети 🕋",
    homeBtn: "Башкы бет"
  },
  en: {
    heroTitle: "Take the First Step towards Umrah",
    heroSubtitle: "Perhaps today Allah is opening the doors to His Sacred House for you. Start your spiritual journey with pure intention.",
    startAnalysisBtn: "Start Self-Analysis 🧭",
    watchVideoBtn: "Leader's Appeal 🎥",
    countdownLabel: "Time remaining until Autumn Umrah 2026:",
    meccaTimeLabel: "Mecca Local Time:",
    seatsLeftLabel: "Remaining free seats in our group",
    ratingLabel: "Average alumni rating score",
    pilgrimsCompletedLabel: "pilgrims have already performed their holy trip with us",
    days: "days",
    hours: "hrs",
    minutes: "min",
    seconds: "sec",

    // Screen 2
    quizTitle: "Spiritual Self-Analysis",
    quizSubtitle: "An honest dialogue with yourself is the first step towards a mindful pilgrimage.",
    quizQuestion: "What is holding you back or causing doubt right now?",
    geminiAdviceTitle: "Spiritual Advice from AI-Assistant (based on Quran and Sunnah):",
    geminiGenerating: "AI is analyzing your obstacle, finding wisdom from the Holy Quran and Sunnah...",
    getPersonalAdviceBtn: "Get Advice from AI-Assistant",

    // Screen 3
    readinessTitle: "Umrah Readiness Assessment",
    readinessSubtitle: "Evaluate your level of preparedness across five essential dimensions.",
    readinessSpiritual: "Spiritual Preparedness",
    readinessFinancial: "Financial Readiness",
    readinessDocuments: "Documents (Passport/Visa)",
    readinessPhysical: "Physical Stamina",
    readinessPsychological: "Psychological Focus",
    whatToDoNext: "What needs to be done next:",

    // Screen 4
    intentionTitle: "Intention (Niyyah) for Umrah",
    intentionSubtitle: "Establish your firm spiritual intention, and we will generate a beautiful Pilgrim Certificate.",
    namePlaceholder: "Enter your pilgrim name (e.g., Ibrahim)",
    cityPlaceholder: "Your city (e.g., London)",
    countryPlaceholder: "Your country (e.g., United Kingdom)",
    selectDuaLabel: "Choose a Dua that resonates with your heart:",
    customDuaLabel: "Or write your own sincere Dua in any language:",
    generateCertificateBtn: "Seal Intention and Create Certificate ✨",
    certificateTitle: "Certificate of Spiritual Intention",
    downloadPngBtn: "Download Certificate (PNG)",
    downloadPdfBtn: "Download in PDF Format",
    shareLabel: "Share your intention with loved ones:",

    // Screen 5
    videoTitle: "Video Appeal from the Group Leader",
    videoSubtitle: "Kamchybek personally meets every pilgrim and accompanies you throughout the journey.",
    meetLeaderBtn: "Meet Personally / Drop a Question in Chat",

    // Screen 6
    programsTitle: "Umrah Programs 2026/2027",
    programsSubtitle: "Balanced packages without hidden margins, personally accompanied by Kamchybek.",
    durationLabel: "Duration",
    nightsMedina: "nights in Medina",
    nightsMakkah: "nights in Makkah",
    bookBtn: "Reserve your seat",

    // Screen 7
    whyUsTitle: "Why Pilgrims Trust Us",
    whyUsSubtitle: "We build our sacred service on sincerity (Ikhlas), deep care, and safety.",

    // Screen 8
    includedTitle: "Detailed Cost Breakdown",
    includedSubtitle: "Honest disclosure: we show you exactly where every dollar is allocated.",
    includedHeading: "Included in price:",
    excludedHeading: "Charged separately:",

    // Screen 9
    reviewsTitle: "Reviews from our Brothers and Sisters",
    reviewsSubtitle: "Heartfelt testimonies of those who have already touched the Holy Kaaba with us.",
    filterAll: "All reviews",
    filterText: "Text reviews",
    filterVideo: "With video reports",

    // Screen 10
    faqTitle: "Frequently Asked Questions (FAQ)",
    faqSubtitle: "We compiled exhaustive answers to the 20 most popular questions about preparing for Umrah.",
    faqSearchPlaceholder: "Search questions (e.g., visa, children, mahram)...",

    // Screen 11
    aiAssistantTitle: "Islamic AI Consultant",
    aiAssistantSubtitle: "Ask any question about rules, rituals, and preparation for Umrah based on the Sunnah.",
    aiChatPlaceholder: "For example: 'How to wear ihram?' or 'What medicines should I pack?'...",
    aiDisclaimer: "AI-Consultant does not issue official fatwas. For complicated matters, please consult our leader Kamchybek.",

    // Screen 12
    submitTitle: "Request a Personal Consultation",
    submitSubtitle: "Leave your contact details, and Kamchybek will reach out to you via WhatsApp or Telegram.",
    groupSizeLabel: "Number of people traveling (including you)",
    commentLabel: "Your special wishes or questions for Kamchybek",
    submitFormBtn: "Submit application & take a step forward",
    successMsg: "Barakallah! Your application has been sent. Kamchybek will reach out to you shortly.",

    adminLoginBtn: "Coordinator Desk (CRM)",
    pilgrimCabinetBtn: "Pilgrim's Cabinet 🕋",
    homeBtn: "Main Page"
  },
  ar: {
    heroTitle: "خطوتك الأولى نحو العمرة",
    heroSubtitle: "لعل الله يفتح لك اليوم أبواب بيته الحرام. ابدأ رحلتك الإيمانية بوعي وخشوع.",
    startAnalysisBtn: "ابدأ التقييم الذاتي 🧭",
    watchVideoBtn: "رسالة مرشد الرحلة 🎥",
    countdownLabel: "الوقت المتبقي لرحلة عمرة الخريف ٢٠٢٦:",
    meccaTimeLabel: "الوقت في مكة المكرمة:",
    seatsLeftLabel: "المقاعد الشاغرة المتبقية في المجموعة",
    ratingLabel: "متوسط تقييم الحجاج المعتمرين",
    pilgrimsCompletedLabel: "حاجاً ومعتمراً قد أدوا مناسكهم معنا بفضل الله",
    days: "يوم",
    hours: "ساعة",
    minutes: "دقيقة",
    seconds: "ثانية",

    // Screen 2
    quizTitle: "التقييم الروحي الذاتي",
    quizSubtitle: "الحوار الصادق مع النفس هو الخطوة الأولى لتأدية عمرة خاشعة ومدروسة.",
    quizQuestion: "ما الذي يقف عائقاً في طريقك أو يثير حيرتك في الوقت الراهن؟",
    geminiAdviceTitle: "النصيحة الإرشادية من المساعد الذكي (بناءً على الآيات والأحاديث الشريفة):",
    geminiGenerating: "يقوم المساعد الذكي بتحليل عوائقك والبحث عن المواعظ الشريفة من القرآن الكريم والسنة النبوية...",
    getPersonalAdviceBtn: "احصل على نصيحة روحية مخصصة من الذكاء الاصطناعي",

    // Screen 3
    readinessTitle: "تقييم جاهزيتك للعمرة",
    readinessSubtitle: "قيم مستوى استعدادك عبر خمس ركائز أساسية.",
    readinessSpiritual: "الاستعداد الروحي",
    readinessFinancial: "الاستعداد المالي",
    readinessDocuments: "الوثائق والأوراق (الجواز والتأشيرة)",
    readinessPhysical: "اللياقة البدنية والصحية",
    readinessPsychological: "التهيئة النفسية والذهنية",
    whatToDoNext: "ما يجب عليك فعله تالياً:",

    // Screen 4
    intentionTitle: "عقد النية لأداء العمرة",
    intentionSubtitle: "اعقد نيتك الخالصة لوجه الله، وسنقوم بإنشاء شهادة نية معنوية فاخرة باسمك.",
    namePlaceholder: "اكتب اسمك الكريم (مثال: إبراهيم)",
    cityPlaceholder: "مدينتك (مثال: غزة أو الدوحة)",
    countryPlaceholder: "بلدك (مثال: فلسطين أو قطر)",
    selectDuaLabel: "اختر دعاءً يلامس شغاف قلبك:",
    customDuaLabel: "أو اكتب دعاءك الخالص بنفسك بأي لغة تشاء:",
    generateCertificateBtn: "عقد النية وإصدار الشهادة الفاخرة ✨",
    certificateTitle: "شهادة معنوية لعقد نية العمرة",
    downloadPngBtn: "تحميل الشهادة (PNG)",
    downloadPdfBtn: "تحميل بصيغة PDF",
    shareLabel: "شارك نيتك الطيبة مع أهلك وأحبائك:",

    // Screen 5
    videoTitle: "الرسالة المرئية لمرشد المجموعة",
    videoSubtitle: "المرشد كمجيبك يستقبل كل معتمر بنفسه ويرافقه طوال فترات الرحلة والمناسك.",
    meetLeaderBtn: "التواصل الشخصي والحديث مع مرشد المجموعة",

    // Screen 6
    programsTitle: "باقات وبرامج العمرة ٢٠٢٦ / ٢٠٢٧",
    programsSubtitle: "باقات شاملة ومدروسة خالية من الرسوم الخفية برفقة كمجيبك الشخصية.",
    durationLabel: "مدة الرحلة",
    nightsMedina: "ليالٍ في المدينة المنورة",
    nightsMakkah: "ليالٍ في مكة المكرمة",
    bookBtn: "حجز مكانك الآن",

    // Screen 7
    whyUsTitle: "لماذا يثق بنا المعتمرون الكرام؟",
    whyUsSubtitle: "نبني خدماتنا الشريفة على الصدق والإخلاص والاهتمام البالغ بسلامة الحجاج.",

    // Screen 8
    includedTitle: "تفاصيل وبنود النفقات",
    includedSubtitle: "الشفافية الكاملة: نوضح لكم بوضوح أين تذهب نفقاتكم الكريمة.",
    includedHeading: "مشمول في تكلفة الباقة:",
    excludedHeading: "نفقات غير مشمولة:",

    // Screen 9
    reviewsTitle: "آراء وتجارب إخوتنا وأخواتنا",
    reviewsSubtitle: "كلمات صادقة نابعة من قلوب زارت بيت الله الحرام وسارت معنا خطوة بخطوة.",
    filterAll: "جميع التقييمات",
    filterText: "التقييمات المكتوبة فقط",
    filterVideo: "التقييمات المصحوبة بفيديو",

    // Screen 10
    faqTitle: "الأسئلة الأكثر شيوعاً (FAQ)",
    faqSubtitle: "قمنا بجمع وتصنيف ٢٠ سؤالاً مع إجاباتها الشافية حول الاستعداد لمناسك العمرة الشريفة.",
    faqSearchPlaceholder: "البحث في الأسئلة (مثال: تأشيرة، أطفال، محرم)...",

    // Screen 11
    aiAssistantTitle: "المستشار الإسلامي الذكي",
    aiAssistantSubtitle: "اطرح أي سؤال حول أحكام ومناسك العمرة والتحضير لها، وسيجيبك في ضوء السنة الشريفة.",
    aiChatPlaceholder: "مثال: 'كيف يلبس الرجل رداء الإحرام؟' أو 'ما هي الأدوية الهامة للحقيبة؟'...",
    aiDisclaimer: "لا يقدم المستشار فتاوى رسمية ملزمة. في المسائل الفقهية المعقدة يرجى مراجعة مرشد المجموعة كمجيبك.",

    // Screen 12
    submitTitle: "تسجيل طلب 상담 واستفسار",
    submitSubtitle: "اترك بيانات اتصالك وسيتواصل معك كمجيبك عبر الواتساب أو التليجرام بفيض من الأخوة والترحاب.",
    groupSizeLabel: "عدد الأفراد المسافرين (بما فيهم أنت)",
    commentLabel: "ملاحظاتك الكريمة أو استفساراتك الموجهة لكمجيبك",
    submitFormBtn: "أرسل الطلب واخطُ خطوة نحو الكعبة المشرفة",
    successMsg: "بارك الله فيكم! تم إرسال طلبكم بنجاح. سيتواصل معكم مرشد المجموعة كمجيبك في أقرب وقت بمشيئة الله.",

    adminLoginBtn: "منصة التنسيق والـ CRM",
    pilgrimCabinetBtn: "بوابة المعتمر 🕋",
    homeBtn: "الصفحة الرئيسية"
  }
};
