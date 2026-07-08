import React, { useState, useEffect } from "react";
import { 
  Compass, Sparkles, Calendar, User, HeartHandshake, MapPin, MessageCircle, 
  Quote, ArrowRight, Star, Volume2, Clock, Play, Pause, RotateCcw, VolumeX, 
  Heart, Globe, Check, AlertTriangle, HelpCircle, Phone, Smartphone, FileText, LayoutDashboard, UserCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { NiyyahData } from "./types";
import { DUAS, SEASONS, TESTIMONIALS } from "./data";
import { TRANSLATIONS } from "./translations";

import ObstacleQuiz from "./components/ObstacleQuiz";
import NiyyahCard from "./components/NiyyahCard";
import UmrahBenefits from "./components/UmrahBenefits";
import DirectContact from "./components/DirectContact";
import ReadinessAssessment from "./components/ReadinessAssessment";
import UmrahPackages from "./components/UmrahPackages";
import FaqAccordion from "./components/FaqAccordion";
import AiChatAssistant from "./components/AiChatAssistant";
import PilgrimCabinet from "./components/PilgrimCabinet";
import CrmAdminPanel from "./components/CrmAdminPanel";

import khamchibekAvatar from "./assets/images/kamchybek_precise_face_1782718088551.jpg";
import kaabaHeader from "./assets/images/kaaba_sunset_minimalist_1782716195360.jpg";

interface Caption {
  start: number;
  end: number;
  text: Record<string, string>;
}

const SUBTITLES: Caption[] = [
  {
    start: 0,
    end: 2,
    text: {
      ru: "🕋 [Духовное вступление...]",
      ky: "🕋 [Рухий киришүү...]",
      en: "🕋 [Spiritual intro...]",
      ar: "🕋 [مقدمة روحانية...]"
    }
  },
  {
    start: 2,
    end: 8,
    text: {
      ru: "«Салам алейкум уа рахматуллахи уа баракатух, дорогие братья и сестры. Меня зовут Камчыбек.»",
      ky: "«Ассаламу алейкум ва рахматуллахи ва баракатух, урматтуу бир туугандар. Менин атым Камчыбек.»",
      en: "«Assalamu alaykum wa rahmatullahi wa barakatuh, dear brothers and sisters. My name is Kamchybek.»",
      ar: "«السلام عليكم ورحمة الله وبركاته، إخوتي وأخواتي الأعزاء. اسمي كمجيبك.»"
    }
  },
  {
    start: 8,
    end: 15,
    text: {
      ru: "«Я хочу обратиться сегодня к тем, кто уже давно мечтает совершить Умру, но по разным причинам постоянно откладывает эту поездку.»",
      ky: "«Мен бүгүн көптөн бери Умра сапарына барууну кыялданып, бирок ар кандай себептер менен бул сапарды кийинкиге калтырып жүргөндөргө кайрылгым келет.»",
      en: "«Today, I want to address those who have long dreamed of performing Umrah but keep putting it off for various reasons.»",
      ar: "«أريد اليوم أن أتوجه بالحديث إلى من يحلم منذ زمن طويل بأداء العمرة، ولكنه يؤجل هذه الرحلة باستمرار لأسباب مختلفة.»"
    }
  },
  {
    start: 15,
    end: 21,
    text: {
      ru: "«Кто-то говорит: 'пока нет времени', кто-то думает: 'сначала заработаю больше'.»",
      ky: "«Кимдир бирөө 'азырынча убактым жок' десе, дагы бирөө 'алгач көбүрөөк акча таап алайын' деп ойлойт.»",
      en: "«Some say 'there is no time yet', others think 'I will earn more money first'.»",
      ar: "«البعض يقول: 'ليس لدي وقت الآن'، والبعض الآخر يفكر: 'سأكسب المزيد من المال أولاً'.»"
    }
  },
  {
    start: 21,
    end: 26,
    text: {
      ru: "«Кто-то боится ехать один или не знает, к кому обратиться.»",
      ky: "«Кимдир бирөө жалгыз баруудан коркот же кимге кайрылууну билбейт.»",
      en: "«Some are afraid to go alone or don't know who to contact.»",
      ar: "«البعض يخشى السفر بمفرده أو لا يعرف بمن يتصل.»"
    }
  },
  {
    start: 26,
    end: 31,
    text: {
      ru: "«Но никто из нас не знает, сколько времени Аллах еще дарует каждому из нас.»",
      ky: "«Бирок Аллах Таала ар бирибизге дагы канча убакыт берерин эч кимибиз билбейбиз.»",
      en: "«But none of us knows how much more time Allah will grant to each of us.»",
      ar: "«لكن لا أحد منا يعلم كم من الوقت المتبقي الذي سيمنحه الله لكل منا.»"
    }
  },
  {
    start: 31,
    end: 35,
    text: {
      ru: "«Именно поэтому я решил сопровождать группы на Умру.»",
      ky: "«Ошол себептен мен Умра топторун өзүм коштоп барууну чечтим.»",
      en: "«That is why I decided to personally accompany Umrah groups.»",
      ar: "«لهذا السبب قررت أن أرافق مجموعات العمرة بنفسي.»"
    }
  },
  {
    start: 35,
    end: 37,
    text: {
      ru: "«Для меня это не просто работа.»",
      ky: "«Бул мен үчүн жөн гана жумуш эмес.»",
      en: "«For me, this is not just a job.»",
      ar: "«بالنسبة لي، هذا ليس مجرد عمل.»"
    }
  },
  {
    start: 37,
    end: 43,
    text: {
      ru: "«Это возможность помочь людям попасть в одно из самых священных мест на Земле, спокойно пройти этот путь.»",
      ky: "«Бул адамдарга Жер жүзүндөгү эң ыйык жерлердин бирине барууга жана бул жолду тынч, ишенимдүү өтүүгө жардам берүү мүмкүнчүлүгү.»",
      en: "«It is an opportunity to help people reach one of the most sacred places on Earth and walk this path in peace.»",
      ar: "«إنها فرصة لمساعدة الناس على الوصول إلى أحد أقدس الأماكن على وجه الأرض وقطع هذا الطريق بسلام طمأنينة.»"
    }
  },
  {
    start: 43,
    end: 49,
    text: {
      ru: "«Готовиться к обрядам, почувствовать поддержку рядом.»",
      ky: "«Ибадаттарга даярданууга жана жанында ар дайым колдоону сезүүгө шарт түзүү.»",
      en: "«To prepare for the rituals and to feel support nearby at all times.»",
      ar: "«للاستعداد للمناسك والشعور بالدعم والمساندة بالقرب منهم دائماً.»"
    }
  },
  {
    start: 49,
    end: 54,
    text: {
      ru: "«По милости Аллаха у нас сейчас открыта запись на ближайшую группу. Я лично буду сопровождать паломников...»",
      ky: "«Аллахтын каалоосу менен учурда жакынкы топко катталуу ачык. Зыяратчыларды жеке өзүм коштоп жүрөм...»",
      en: "«By Allah's grace, registration for the upcoming group is now open. I will personally accompany the pilgrims...»",
      ar: "«بفضل الله، باب التسجيل للمجموعة القادمة مفتوح الآن. سأرافق المعتمرين بنفسي...»"
    }
  },
  {
    start: 54,
    end: 63,
    text: {
      ru: "«...помогать с подготовкой, отвечать на вопросы и находиться рядом на протяжении всей поездки.»",
      ky: "«...даярдык көрүүгө жардам берем, суроолорго жооп берем жана сапар бою жаныңызда болом.»",
      en: "«...helping with preparation, answering questions, and being right by your side throughout the entire trip.»",
      ar: "«...مساعدتكم في الاستعداد، والإجابة عن الأسئلة، والبقاء بجانبكم طوال الرحلة.»"
    }
  },
  {
    start: 63,
    end: 67,
    text: {
      ru: "«Если вы давно хотели совершить Умру, но не знали, с чего начать...»",
      ky: "«Эгер сиз көптөн бери Умрага барууну каалап, бирок эмнеден башташты билбей жүрсөңүз...»",
      en: "«If you have long wanted to perform Umrah but didn't know where to start...»",
      ar: "«إذا كنت ترغب في أداء العمرة منذ فترة طويلة ولكنك لم تكن تعرف من أين تبدأ...»"
    }
  },
  {
    start: 67,
    end: 74,
    text: {
      ru: "«...напишите мне в личные сообщения или позвоните, я с удовольствием отвечу на все ваши вопросы.»",
      ky: "«...мага купуя кат жазыңыз же чалыңыз, мен бардык суроолоруңузга кубаныч менен жооп берем.»",
      en: "«...write to me in private messages or call, and I will gladly answer all your questions.»",
      ar: "«...فاكتب لي رسالة خاصة أو اتصل بي، وسأجيب بكل سرور عن جميع استفساراتك.»"
    }
  },
  {
    start: 74,
    end: 79,
    text: {
      ru: "«Даже если вы пока не готовы принять решение, можете просто обратиться за консультацией.»",
      ky: "«Чечим кабыл алууга азырынча даяр эмес болсоңуз да, жөн гана кеңеш алуу үчүн кайрылсаңыз болот.»",
      en: "«Even if you are not ready to make a decision yet, you can simply ask for a consultation.»",
      ar: "«حتى لو لم تكن مستعداً لاتخاذ القرار بعد، يمكنك ببساطة التواصل للحصول на استشارة.»"
    }
  },
  {
    start: 79,
    end: 83,
    text: {
      ru: "«Возможно, именно этот разговор станет первым шагом к исполнению вашей мечты.»",
      ky: "«Балким, дал ушул сүйлөшүү сиздин кыялыңыздын орундалышына биринчи кадам болот.»",
      en: "«Perhaps this very conversation will be the first step towards fulfilling your dream.»",
      ar: "«ربما تكون هذه المحادثة بالذат هي الخطوة الأولى نحو تحقيق حلمك.»"
    }
  },
  {
    start: 83,
    end: 91,
    text: {
      ru: "«Пусть Аллах облегчит путь каждому, кто стремится посетить Его Священный Дом, примет наши намерения...»",
      ky: "«Аллах Таала Ыйык Үйүнө барууга умтулган ар бир инсандын жолун жеңилдетсин, ниетибизди кабыл кылсын...»",
      en: "«May Allah ease the path for everyone seeking to visit His Sacred House and accept our intentions...»",
      ar: "«نسأل الله أن ييسر الطريق لكل من يسعى لزيارة بيته الحرام، وأن يتقبل منا نوايانا...»"
    }
  },
  {
    start: 91,
    end: 95,
    text: {
      ru: "«...и дарует нам возможность совершить поклонение с искренней пользой.»",
      ky: "«...жана бизге чын жүрөктөн, пайдалуу ибадат кылууга мүмкүнчүлүк берсин.»",
      en: "«...and grant us the opportunity to perform worship with sincere benefit.»",
      ar: "«...وأن يرزقنا فرصة العبادة والتقرب إليه بنفع خالص وإخلاص.»"
    }
  },
  {
    start: 95,
    end: 100,
    text: {
      ru: "«Салам алейкум уа рахматуллахи уа баракатух.»",
      ky: "«Ассаламу алейкум ва рахматуллахи ва баракатух.»",
      en: "«Assalamu alaykum wa rahmatullahi wa barakatuh.»",
      ar: "«السلام عليكم ورحمة الله وبركاته.»"
    }
  },
  {
    start: 100,
    end: 108,
    text: {
      ru: "✨ [Не откладывайте мечту на потом! Напишите или позвоните руководителю]",
      ky: "✨ [Кыялыңызды кийинкиге калтырбаңыз! Жетекчиге жазыңыз же чалыңыз]",
      en: "✨ [Do not put your dream off for later! Write or call the leader]",
      ar: "✨ [لا تؤجل حلم العمرة إلى وقت لاحق! تواصل مع مرشد الرحلة الآن]"
    }
  }
];
/*
    }
  }
];
      ar: "وعندها فقط تقدم النبي وصلى عليه. تبين لنا هذه القصة مدى خطورة الدَّيْن في الإسلام."
    }
  },
  {
    start: 81,
    end: 93,
    text: {
      ru: "Но если человек искренне намерен вернуть долг, Аллах обязательно даст ему баракат и облегчит этот путь.",
      ky: "Бирок эгерде кимдир бирөө карызынан чын ниети менен кутулууну кааласа, Аллах ага береке берип, жол ачат.",
      en: "However, if a person has a sincere intention to repay their debt, Allah will surely grant them blessings and ease.",
      ar: "ولكن إذا صدق العبد النية في قضاء دينه، بارك الله في رزقه ويسر له سبيل السداد."
    }
  },
  {
    start: 93,
    end: 104,
    text: {
      ru: "Давайте вместе повторим дуа от долгов: 'Аллахуммакфини бихалалика 'ан харамика ва агнини бифадлика 'амман сивак.'",
      ky: "Карыздан кутулуу үчүн пайгамбарыбыз үйрөткөн дубаны чогуу айталы: 'Аллахуммакфини бихалалика 'ан харамика ва агнини бифадлика 'амман сивак.'",
      en: "Let us recite together the Prophet's dua for debt relief: 'Allahummakfini bihalalika 'an haramika wa aghnini bifadlika 'amman siwak.'",
      ar: "لنردد معاً دعاء قضاء الدين الذي علمنا إياه نبينا: 'اللهم اكفني بحلالك عن حرامك، وأغنني بفضلك عمن سواك'."
    }
  },
  {
    start: 104,
    end: 113,
    text: {
      ru: "Если вам понравилось это видео, подпишитесь на наш канал, ставьте лайк и поделитесь с близкими. Ассаламу алейкум.",
      ky: "Ушул видео сизге жаккан болсо, биздин каналга катталып, лайк басып, башка жакындарыңыз менен бөлүшүңүз. Ассаламу алейкум.",
      en: "If you liked this video, please subscribe to our channel, press like, and share it with others. Assalamu alaykum.",
      ar: "إذا نال هذا الفيديو إعجابكم، يرجى الاشتراك في قناتنا والضغط على زر الإعجاب ومشاركته. والسلام عليكم."
    }
  }
];

*/
export default function App() {
  const [language, setLanguage] = useState<string>("ru");
  const t = TRANSLATIONS[language] || TRANSLATIONS["ru"];

  // Navigation viewport control: "home" | "pilgrim" | "admin"
  const [activeTab, setActiveTab] = useState<"home" | "pilgrim" | "admin">("home");

  // Main Niyyah Card State
  const [niyyah, setNiyyah] = useState<NiyyahData>({
    name: "",
    targetSeason: SEASONS[1], // Autumn
    selectedDua: DUAS[0],
    customDua: "",
    obstacleId: undefined,
    country: "",
    city: ""
  });
  const [submittedNiyyah, setSubmittedNiyyah] = useState(false);

  // Lead Submission State
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadWhatsapp, setLeadWhatsapp] = useState("");
  const [leadTelegram, setLeadTelegram] = useState("");
  const [leadCountry, setLeadCountry] = useState("");
  const [leadCity, setLeadCity] = useState("");
  const [leadGuests, setLeadGuests] = useState(1);
  const [leadComment, setLeadComment] = useState("");
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);

  // Video State
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(113);
  const [isMuted, setIsMuted] = useState(false);
  const [videoFileUrl, setVideoFileUrl] = useState<string>("");
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const formatVideoTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = Math.floor(secs % 60);
    return `${mins}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  // Sync state when video element updates its playback time
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setVideoTime(Math.floor(videoRef.current.currentTime));
    }
  };

  const handleDurationChange = () => {
    if (videoRef.current) {
      setVideoDuration(Math.floor(videoRef.current.duration) || 113);
    }
  };

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  const handleVideoPause = () => {
    setIsVideoPlaying(false);
  };

  const handleVideoEnded = () => {
    setIsVideoPlaying(false);
    setVideoTime(0);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(err => {
          console.warn("Play promise rejected:", err);
          setIsVideoPlaying(true);
        });
      }
    } else {
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const handleSeek = (newTime: number) => {
    setVideoTime(newTime);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
  };

  const handleRestart = () => {
    setVideoTime(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (videoRef.current) {
      videoRef.current.muted = nextMute;
    }
  };

  // When user uploads a file directly in the browser
  const handleLocalVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoFileUrl(url);
      setIsVideoPlaying(false);
      setVideoTime(0);
      if (videoRef.current) {
        videoRef.current.load();
      }
    }
  };

  const activeSubtitle = SUBTITLES.find(
    (sub) => videoTime >= sub.start && videoTime < sub.end
  )?.text[language] || SUBTITLES.find(
    (sub) => videoTime >= sub.start && videoTime < sub.end
  )?.text["ru"] || "";

  const [meccaTime, setMeccaTime] = useState("");
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Update Mecca Time & countdown
  useEffect(() => {
    const targetDate = new Date("2026-09-01T00:00:00");
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Riyadh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      };
      setMeccaTime(new Intl.DateTimeFormat([], options).format(new Date()));

      const difference = targetDate.getTime() - new Date().getTime();
      if (difference <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setCountdown({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleObstacleSelect = (id: string) => {
    setNiyyah((prev) => ({ ...prev, obstacleId: id }));
  };

  const handleNiyyahSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!niyyah.name.trim()) {
      alert("Пожалуйста, введите ваше имя паломника");
      return;
    }
    setSubmittedNiyyah(true);
    setTimeout(() => {
      document.getElementById("niyyah-card-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Submit dynamic lead to backend Express database
  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) {
      alert("Пожалуйста, введите имя и контактный телефон");
      return;
    }

    setIsSubmittingLead(true);
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: leadName,
          phone: leadPhone,
          whatsapp: leadWhatsapp,
          telegram: leadTelegram,
          country: leadCountry,
          city: leadCity,
          guestsCount: leadGuests,
          comments: leadComment,
          source: submittedNiyyah ? "Свидетельство + Форма" : "Прямая форма"
        })
      });

      if (response.ok) {
        setLeadSuccess(true);
        // Clear fields
        setLeadName("");
        setLeadPhone("");
        setLeadWhatsapp("");
        setLeadTelegram("");
        setLeadCountry("");
        setLeadCity("");
        setLeadComment("");
      } else {
        alert("Не удалось отправить заявку. Попробуйте еще раз или напишите напрямую.");
      }
    } catch (err) {
      console.error("Lead submission failure:", err);
      alert("Ошибка сети. Пожалуйста, напишите Камчыбеку в мессенджеры.");
    } finally {
      setIsSubmittingLead(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf7] text-neutral-900 font-sans selection:bg-amber-100 selection:text-emerald-950">
      
      {/* MECCA STATUS BAR */}
      <div className="bg-emerald-950 border-b border-amber-500/20 py-2.5 px-4 text-emerald-100 text-[11px] sm:text-xs text-center" id="mecca-status-bar">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3 font-medium">
          <div className="flex flex-wrap items-center gap-3 justify-center">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>Священный город Мекка (Саудовская Аравия)</span>
            </div>
            <span className="hidden md:inline text-emerald-800">|</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>{t.meccaTimeLabel} <span className="font-mono text-amber-400 font-bold">{meccaTime || "00:00:00"}</span></span>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-3 bg-emerald-900/40 px-3 py-1 rounded-full border border-emerald-800/60">
            <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full inline-block animate-ping"></span>
              {t.countdownLabel}
            </span>
            <div className="flex items-center gap-1 font-mono text-white text-[11px]">
              <span className="bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800 text-amber-400 font-bold">{countdown.days}{t.days}</span>
              <span>:</span>
              <span className="bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800 text-amber-400 font-bold">{String(countdown.hours).padStart(2, '0')}{t.hours}</span>
              <span>:</span>
              <span className="bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800 text-amber-400 font-bold">{String(countdown.minutes).padStart(2, '0')}{t.minutes}</span>
              <span>:</span>
              <span className="bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800 text-amber-400 font-bold">{String(countdown.seconds).padStart(2, '0')}{t.seconds}</span>
            </div>
          </div>
        </div>
      </div>

      {/* STICKY MAIN NAVIGATION */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-neutral-100 z-50 py-3.5 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo */}
          <button 
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-2 text-left"
          >
            <div className="w-9 h-9 bg-emerald-950 text-white rounded-xl flex items-center justify-center shadow-md">
              <Compass className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <span className="font-serif font-extrabold text-neutral-950 text-base block tracking-tight leading-none">UMRAH NIYYAH</span>
              <span className="text-[10px] text-neutral-400 tracking-wider font-mono block mt-0.5">GUIDE KHAMCHIBEK</span>
            </div>
          </button>

          {/* Navigation links & tabs */}
          <div className="hidden lg:flex items-center gap-5 text-xs font-bold text-neutral-600">
            <button 
              onClick={() => { setActiveTab("home"); setTimeout(() => document.getElementById("main-hero")?.scrollIntoView({ behavior: "smooth" }), 100); }} 
              className={`hover:text-emerald-800 transition-colors ${activeTab === "home" ? "text-emerald-800" : ""}`}
            >
              Главная
            </button>
            <button 
              onClick={() => { setActiveTab("home"); setTimeout(() => document.getElementById("packages-section")?.scrollIntoView({ behavior: "smooth" }), 100); }} 
              className="hover:text-emerald-800 transition-colors"
            >
              Программы
            </button>
            <button 
              onClick={() => { setActiveTab("home"); setTimeout(() => document.getElementById("faq-section")?.scrollIntoView({ behavior: "smooth" }), 100); }} 
              className="hover:text-emerald-800 transition-colors"
            >
              Справочник (FAQ)
            </button>
            <button 
              onClick={() => { setActiveTab("home"); setTimeout(() => document.getElementById("ai-assistant-chat-section")?.scrollIntoView({ behavior: "smooth" }), 100); }} 
              className="hover:text-emerald-800 transition-colors"
            >
              ИИ-Ассистент
            </button>
            <button 
              onClick={() => { setActiveTab("home"); setTimeout(() => document.getElementById("lead-form-section")?.scrollIntoView({ behavior: "smooth" }), 100); }} 
              className="hover:text-emerald-800 transition-colors"
            >
              Подать заявку
            </button>
          </div>

          {/* Multi-language and view action buttons */}
          <div className="flex items-center gap-2">
            
            {/* Language Switcher dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 bg-neutral-50 border border-neutral-200 hover:bg-neutral-100 rounded-xl px-2.5 py-1.5 text-xs font-bold text-neutral-700 transition-all">
                <Globe className="w-3.5 h-3.5 text-emerald-800" />
                <span className="uppercase">{language}</span>
              </button>
              
              <div className="absolute right-0 top-full mt-1.5 bg-white border border-neutral-100 rounded-xl shadow-xl py-1.5 min-w-[120px] hidden group-hover:block animate-in fade-in slide-in-from-top-1 z-50">
                <button onClick={() => setLanguage("ru")} className="w-full text-left px-3 py-1.5 hover:bg-neutral-50 text-xs font-bold text-neutral-700">Русский</button>
                <button onClick={() => setLanguage("ky")} className="w-full text-left px-3 py-1.5 hover:bg-neutral-50 text-xs font-bold text-neutral-700">Кыргызча</button>
                <button onClick={() => setLanguage("en")} className="w-full text-left px-3 py-1.5 hover:bg-neutral-50 text-xs font-bold text-neutral-700">English</button>
                <button onClick={() => setLanguage("ar")} className="w-full text-left px-3 py-1.5 hover:bg-neutral-50 text-xs font-bold text-neutral-700">العربية</button>
              </div>
            </div>

            {/* Pilgrim Cabinet navigation */}
            <button 
              onClick={() => setActiveTab(activeTab === "pilgrim" ? "home" : "pilgrim")}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border flex items-center gap-1 cursor-pointer ${
                activeTab === "pilgrim" 
                  ? "bg-emerald-950 text-white border-emerald-950" 
                  : "bg-white text-emerald-950 hover:bg-emerald-50 border-emerald-900/10"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">{t.pilgrimCabinetBtn}</span>
            </button>

            {/* CRM Coordinator panel navigation */}
            <button 
              onClick={() => setActiveTab(activeTab === "admin" ? "home" : "admin")}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border flex items-center gap-1 cursor-pointer ${
                activeTab === "admin" 
                  ? "bg-amber-400 text-neutral-950 border-amber-400" 
                  : "bg-white text-neutral-800 hover:bg-neutral-50 border-neutral-200"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.adminLoginBtn}</span>
            </button>

          </div>

        </div>
      </nav>

      {/* DYNAMIC TAB RENDERING */}
      <AnimatePresence mode="wait">
        
        {/* PILGRIM CABINET PORTAL TABS */}
        {activeTab === "pilgrim" && (
          <motion.div
            key="pilgrim-portal"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-7xl mx-auto px-4 py-12"
          >
            <PilgrimCabinet language={language} />
          </motion.div>
        )}

        {/* CRM ADMIN WORKSPACE TABS */}
        {activeTab === "admin" && (
          <motion.div
            key="admin-portal"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="max-w-7xl mx-auto px-4 py-12"
          >
            <CrmAdminPanel />
          </motion.div>
        )}

        {/* MAIN EMOTIONAL PATHWAY TABS */}
        {activeTab === "home" && (
          <motion.div
            key="home-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-16 pb-20"
          >
            
            {/* HERO SECTION */}
            <header className="relative bg-emerald-950 text-white overflow-hidden py-16 sm:py-28 border-b border-amber-500/10" id="main-hero">
              <div 
                className="absolute inset-0 bg-cover bg-center pointer-events-none mix-blend-overlay opacity-30"
                style={{ backgroundImage: `url(${kaabaHeader})` }}
              />
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-800/35 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 px-4 py-1.5 rounded-full text-amber-400 text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-6">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  <span>Личное Руководство & Исламский Консультант</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-6xl text-white font-medium tracking-tight leading-none mb-6">
                  {t.heroTitle}
                </h1>

                <p className="text-emerald-100 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed font-sans mb-8">
                  {t.heroSubtitle}
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-3.5 max-w-md mx-auto">
                  <a 
                    href="#quiz-section"
                    className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 active:scale-[0.98] text-neutral-950 font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {t.startAnalysisBtn}
                  </a>
                  <a 
                    href="#kamchibek-address"
                    className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white font-bold px-6 py-3.5 rounded-xl transition-all text-xs sm:text-sm flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
                  >
                    {t.watchVideoBtn}
                  </a>
                </div>

                {/* Micro Counters and social proof banners */}
                <div className="mt-12 pt-8 border-t border-white/5 grid grid-cols-3 gap-3 text-center max-w-xl mx-auto">
                  <div>
                    <span className="text-amber-400 text-lg sm:text-2xl font-mono font-extrabold block">1,420+</span>
                    <span className="text-[9px] text-emerald-300 uppercase tracking-wider block mt-1">{t.pilgrimsCompletedLabel}</span>
                  </div>
                  <div>
                    <span className="text-amber-400 text-lg sm:text-2xl font-mono font-extrabold block">5.0 / 5</span>
                    <span className="text-[9px] text-emerald-300 uppercase tracking-wider block mt-1">{t.ratingLabel}</span>
                  </div>
                  <div>
                    <span className="text-amber-400 text-lg sm:text-2xl font-mono font-extrabold block">4</span>
                    <span className="text-[9px] text-emerald-300 uppercase tracking-wider block mt-1">места осталось в группе</span>
                  </div>
                </div>
              </div>
            </header>

            {/* MAIN SECTIONS CONTAINER */}
            <main className="max-w-7xl mx-auto px-4 space-y-20">

              {/* SECTION 1: KAMCHIBEK'S VIDEO ADDRESS */}
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 shadow-sm max-w-4xl mx-auto" id="kamchibek-address">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Custom permanent player container */}
                  <div className="lg:col-span-5 relative flex flex-col items-center w-full">
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl border-2 border-emerald-800 bg-neutral-950 transition-all duration-300">
                      
                      <video
                        ref={videoRef}
                        src={videoFileUrl || "https://assets.mixkit.co/videos/preview/mixkit-mosque-at-sunset-41484-large.mp4"}
                        poster={khamchibekAvatar}
                        className="w-full h-full object-cover"
                        playsInline
                        muted={isMuted}
                        onTimeUpdate={handleTimeUpdate}
                        onDurationChange={handleDurationChange}
                        onPlay={handleVideoPlay}
                        onPause={handleVideoPause}
                        onEnded={handleVideoEnded}
                        onClick={togglePlay}
                      />
                      
                      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent pointer-events-none" />
                      
                      <div className="absolute top-3 left-3 flex gap-2 z-10 pointer-events-none">
                        <span className="bg-emerald-700/90 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shadow-md border border-emerald-600/50">
                          {videoFileUrl ? "Ваше видео 🎥" : "Обращение 🎥"}
                        </span>
                        <span className="bg-neutral-900/80 text-amber-400 text-[9px] font-mono tracking-wider px-2 py-0.5 rounded-md border border-neutral-800">
                          {formatVideoTime(videoTime)} / {formatVideoTime(videoDuration)}
                        </span>
                      </div>

                      {/* Subtitle synchronized display */}
                      {activeSubtitle && (
                        <div className="absolute inset-x-3 bottom-4 flex justify-center text-center animate-fade-in z-10 pointer-events-none">
                          <p className="bg-neutral-950/95 text-amber-300 text-[11px] sm:text-[12px] font-semibold px-3 py-2 rounded-xl border border-neutral-800/80 max-w-[95%] shadow-2xl leading-relaxed">
                            {activeSubtitle}
                          </p>
                        </div>
                      )}

                      {!isVideoPlaying && (
                        <button 
                          onClick={togglePlay}
                          className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/50 transition-all group cursor-pointer"
                        >
                          <div className="w-14 h-14 bg-amber-400 hover:bg-amber-300 text-neutral-950 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 active:scale-95">
                            <Play className="w-6 h-6 fill-current ml-1" />
                          </div>
                        </button>
                      )}

                      {isVideoPlaying && (
                        <div className="absolute top-3 right-3 flex items-end gap-0.5 h-4 bg-emerald-950/50 p-1.5 rounded-md border border-emerald-500/20 backdrop-blur-sm z-10 pointer-events-none">
                          <div className="w-0.5 bg-amber-400 rounded-full animate-[pulse_0.8s_infinite_100ms]" style={{ height: isMuted ? '2px' : '8px' }} />
                          <div className="w-0.5 bg-amber-400 rounded-full animate-[pulse_0.8s_infinite_300ms]" style={{ height: isMuted ? '2px' : '12px' }} />
                          <div className="w-0.5 bg-amber-400 rounded-full animate-[pulse_0.8s_infinite_500ms]" style={{ height: isMuted ? '2px' : '6px' }} />
                        </div>
                      )}
                    </div>

                    {/* Media Controls panel bar */}
                    <div className="mt-3 bg-neutral-900 text-white rounded-xl p-3 w-full border border-neutral-800 shadow-lg space-y-3 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={togglePlay}
                            className="p-1 hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-all active:scale-90 cursor-pointer"
                            title={isVideoPlaying ? "Пауза" : "Воспроизвести"}
                          >
                            {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          </button>
                          <button 
                            onClick={handleRestart}
                            className="p-1 hover:bg-neutral-800 text-neutral-300 hover:text-white rounded transition-all cursor-pointer"
                            title="В начало"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex-1 px-1">
                          <input 
                            type="range" 
                            min={0} 
                            max={videoDuration} 
                            value={videoTime} 
                            onChange={(e) => handleSeek(Number(e.target.value))} 
                            className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                          />
                        </div>

                        <button 
                          onClick={toggleMute}
                          className="p-1 hover:bg-neutral-800 rounded text-neutral-300 hover:text-white cursor-pointer"
                        >
                          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                        </button>
                      </div>

                      {/* File Selection area for custom local video play */}
                      <div className="border-t border-neutral-800/80 pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-400">
                        <span className="text-center sm:text-left leading-normal font-sans">
                          {videoFileUrl ? (
                            <span className="text-emerald-400 font-medium">✓ Видео успешно загружено!</span>
                          ) : (
                            <span>Есть видеофайл Камчыбека? Загрузите его, чтобы смотреть со звуком</span>
                          )}
                        </span>
                        
                        <label className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-all active:scale-95 flex items-center gap-1.5 text-[10px] uppercase tracking-wider">
                          <FileText className="w-3.5 h-3.5" />
                          <span>Выбрать видео</span>
                          <input 
                            type="file" 
                            accept="video/mp4,video/mov,video/webm" 
                            onChange={handleLocalVideoUpload} 
                            className="hidden" 
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Transcript column */}
                  <div className="lg:col-span-7 space-y-4">
                    <span className="text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider block">
                      {t.videoSubtitle}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-900 leading-tight">
                      «Мы станем единым духовным джамаатом на священном пути»
                    </h2>
                    
                    <div className="relative text-neutral-600 text-xs sm:text-sm leading-relaxed space-y-3">
                      <Quote className="w-8 h-8 text-emerald-500/10 absolute -top-3 -left-2 pointer-events-none" />
                      <p className="font-sans relative z-10">
                        Ассаляму алейкум уа рахматуллахи уа баракятух, дорогие мои братья и сестры! Меня зовут <strong>Камчыбек</strong>. Сопровождение паломников — это дело моей жизни.
                      </p>
                      <p>
                        Часто мы ждем идеального момента: закрыть кредиты, заработать больше, выйти на пенсию. Но жизнь уходит быстро. Умра — это не просто туризм. Это возвращение к Всевышнему, глубокое покаяние и полное очищение души.
                      </p>
                      <p>
                        Я лично сопровождаю вас. Мы изучим все дуа, пройдем обряд Ихрама, шаг за шагом совершим обход Каабы. Не бойтесь ехать в одиночку — в нашей группе вы будете окружены семейной заботой и безопасностью.
                      </p>
                    </div>

                    <div className="pt-2">
                      <a 
                        href="#lead-form-section" 
                        className="inline-flex items-center gap-1.5 font-sans font-bold text-xs text-neutral-950 bg-amber-400 hover:bg-amber-300 transition-all px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
                      >
                        {t.meetLeaderBtn}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                </div>
              </section>

              {/* SECTION 2: SPIRITUAL SELF-ANALYSIS WIZARD (Obstacle quiz) */}
              <section id="quiz-section">
                <ObstacleQuiz 
                  onSelectObstacle={handleObstacleSelect}
                  selectedId={niyyah.obstacleId}
                  language={language}
                />
              </section>

              {/* SECTION 3: READINESS ASSESSMENT SLIDERS GRAPH */}
              <section>
                <ReadinessAssessment language={language} />
              </section>

              {/* SECTION 4: THE INTENTION CERTIFICATE GENERATION FORM */}
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 shadow-sm max-w-4xl mx-auto" id="niyyah-form-section">
                <div className="text-center max-w-2xl mx-auto mb-8">
                  <span className="text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider block mb-2">
                    Создание Свидетельства о Намерении
                  </span>
                  <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                    {t.intentionTitle}
                  </h3>
                  <p className="text-neutral-500 text-sm mt-2">
                    {t.intentionSubtitle}
                  </p>
                </div>

                <form onSubmit={handleNiyyahSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Left fields inputs */}
                    <div className="space-y-5">
                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-2">
                          {language === "ar" ? "الاسم الكريم" : "Ваше Имя"}
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-3.5 w-4 h-4 text-neutral-400" />
                          <input
                            type="text"
                            required
                            placeholder={t.namePlaceholder}
                            value={niyyah.name}
                            onChange={(e) => setNiyyah({ ...niyyah, name: e.target.value })}
                            className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 pl-10 pr-4 text-xs sm:text-sm font-medium transition-all text-neutral-900"
                            id="input-niyyah-name"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-2">
                            {language === "ar" ? "البلد" : "Страна"}
                          </label>
                          <input
                            type="text"
                            placeholder={t.countryPlaceholder}
                            value={niyyah.country}
                            onChange={(e) => setNiyyah({ ...niyyah, country: e.target.value })}
                            className="w-full bg-neutral-50 border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-3 text-xs font-medium"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-2">
                            {language === "ar" ? "المدينة" : "Город"}
                          </label>
                          <input
                            type="text"
                            placeholder={t.cityPlaceholder}
                            value={niyyah.city}
                            onChange={(e) => setNiyyah({ ...niyyah, city: e.target.value })}
                            className="w-full bg-neutral-50 border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-3 text-xs font-medium"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-2">
                          Желаемое время поездки
                        </label>
                        <div className="grid grid-cols-1 gap-2">
                          {SEASONS.map((season) => (
                            <button
                              key={season}
                              type="button"
                              onClick={() => setNiyyah({ ...niyyah, targetSeason: season })}
                              className={`text-left text-xs p-3 rounded-xl border transition-all ${
                                niyyah.targetSeason === season
                                  ? "border-emerald-600 bg-emerald-50 font-bold text-emerald-950"
                                  : "border-neutral-200 hover:border-neutral-300 bg-white"
                              }`}
                            >
                              <Calendar className="w-3.5 h-3.5 inline mr-2 text-emerald-700" />
                              {season}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right side Dua selector */}
                    <div className="space-y-4">
                      <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase">
                        {t.selectDuaLabel}
                      </label>
                      
                      <div className="space-y-2">
                        {DUAS.map((dua) => (
                          <button
                            key={dua}
                            type="button"
                            onClick={() => setNiyyah({ ...niyyah, selectedDua: dua, customDua: "" })}
                            className={`text-left w-full text-xs p-3 rounded-xl border transition-all flex items-start gap-2 ${
                              niyyah.selectedDua === dua && !niyyah.customDua
                                ? "border-emerald-600 bg-emerald-50/70 font-semibold text-emerald-950"
                                : "border-neutral-200 hover:border-neutral-300 bg-white text-neutral-600"
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${niyyah.selectedDua === dua && !niyyah.customDua ? "text-amber-500 fill-amber-500" : "text-neutral-300"}`} />
                            <span>{dua}</span>
                          </button>
                        ))}
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-medium text-neutral-400 uppercase mb-1.5">
                          {t.customDuaLabel}
                        </label>
                        <textarea
                          rows={2}
                          placeholder="О Аллах, облегчи мне этот благословенный путь..."
                          value={niyyah.customDua || ""}
                          onChange={(e) => setNiyyah({ ...niyyah, customDua: e.target.value, selectedDua: "" })}
                          className="w-full bg-neutral-50 border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-2.5 px-3 text-xs transition-all text-neutral-900"
                          id="input-custom-dua"
                        />
                      </div>
                    </div>

                  </div>

                  <div className="pt-4 text-center">
                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 active:scale-[0.99] text-white font-sans font-bold text-xs sm:text-sm px-10 py-4 rounded-xl shadow-lg transition-all cursor-pointer"
                      id="btn-submit-niyyah-form"
                    >
                      {t.generateCertificateBtn}
                    </button>
                  </div>
                </form>

                {/* Form generated result certificate */}
                <AnimatePresence>
                  {submittedNiyyah && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98, y: 15 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.5 }}
                      className="mt-12 pt-8 border-t border-neutral-100"
                    >
                      <NiyyahCard data={niyyah} language={language} />
                      
                      <div className="text-center mt-6">
                        <button
                          onClick={() => setSubmittedNiyyah(false)}
                          className="text-xs text-neutral-400 hover:text-neutral-600 font-medium underline"
                        >
                          Изменить данные сертификата
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {/* SECTION 5: COMPARATIVE PACKAGES & PRICING */}
              <section>
                <UmrahPackages 
                  language={language}
                  onBook={(pkgName) => {
                    setLeadComment(`Интересует программа: «${pkgName}». Хочу получить подробный расчет.`);
                    document.getElementById("lead-form-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                />
              </section>

              {/* SECTION 6: WHY US ADVANTAGES & REASSURANCES */}
              <section>
                <UmrahBenefits />
              </section>

              {/* SECTION 7: WHAT'S INCLUDED / EXCLUDED DETAILED CHECKLIST */}
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 max-w-4xl mx-auto shadow-sm" id="included-excluded-section">
                <div className="text-center max-w-2xl mx-auto mb-8">
                  <span className="text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider block mb-2">
                    Финансовая Прозрачность
                  </span>
                  <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                    {t.includedTitle}
                  </h3>
                  <p className="text-neutral-500 text-sm mt-2">
                    {t.includedSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Included */}
                  <div className="bg-emerald-50/40 border border-emerald-500/10 rounded-2xl p-5 sm:p-6 space-y-4">
                    <h4 className="font-sans font-extrabold text-emerald-950 text-base flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 text-xs font-bold">✓</span>
                      <span>{t.includedHeading}</span>
                    </h4>

                    <ul className="space-y-3 text-xs sm:text-sm text-neutral-700">
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Авиаперелет:</strong> Туда и обратно с багажом (от 23 до 30 кг).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Умра-виза:</strong> Оформление, сборы и страховка принимающей страны.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Отели:</strong> 4★ или 5★ в пешей доступности от Аль-Харама.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Трансферы:</strong> Современные автобусы с кондиционерами и поезд Haramain.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Питание:</strong> Полноценные завтраки в ресторанах отелей (шведский стол).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span><strong>Руководство:</strong> Сопровождение Камчыбеком 24/7 и экскурсии.</span>
                      </li>
                    </ul>
                  </div>

                  {/* Excluded */}
                  <div className="bg-neutral-50 rounded-2xl p-5 sm:p-6 space-y-4 border border-neutral-100">
                    <h4 className="font-sans font-extrabold text-neutral-900 text-base flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-neutral-200 flex items-center justify-center text-neutral-800 text-xs font-bold">✗</span>
                      <span>{t.excludedHeading}</span>
                    </h4>

                    <ul className="space-y-3 text-xs sm:text-sm text-neutral-600">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 flex-shrink-0" />
                        <span><strong>Обеды и ужины</strong> (в пакете Комфорт). Средний чек в кафе у отеля — $5–$8.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 flex-shrink-0" />
                        <span><strong>Карманные расходы:</strong> Покупка сувениров, фиников, подарков близким.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 flex-shrink-0" />
                        <span><strong>Медицинские ПЦР/анализы</strong> (если потребуются по новым регламентам).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full mt-2 flex-shrink-0" />
                        <span><strong>Аренда колясок</strong> для пожилых паломников непосредственно в Хараме.</span>
                      </li>
                    </ul>
                  </div>

                </div>
              </section>

              {/* SECTION 8: REVIEWS / TESTIMONIALS FROM RUSSIAN CITIES & BEYOND */}
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 max-w-4xl mx-auto shadow-sm" id="testimonials-section">
                <div className="text-center max-w-2xl mx-auto mb-8">
                  <span className="text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider block mb-2">
                    Отзывы паломников
                  </span>
                  <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                    {t.reviewsTitle}
                  </h3>
                  <p className="text-neutral-500 text-sm mt-2">
                    {t.reviewsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((review, i) => (
                    <div 
                      key={i}
                      className="bg-neutral-50 rounded-2xl p-5 border border-neutral-100/60 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-0.5 text-amber-500 mb-3">
                          {[...Array(review.rating)].map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <p className="text-neutral-600 text-xs sm:text-sm italic leading-relaxed mb-4">
                          «{review.text}»
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-neutral-200/50 pt-3.5 text-xs text-neutral-400">
                        <span className="font-sans font-bold text-neutral-800">
                          {review.name}, <span className="text-neutral-500 font-medium">{review.city}</span>
                        </span>
                        <span className="bg-neutral-200/50 text-[10px] font-mono font-bold px-2 py-0.5 rounded text-neutral-600">
                          Умра {review.year}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 9: SEARCHABLE FAQ WITH 20 COMPREHENSIVE TEOLOGICAL/ORGANIZATIONAL ITEMS */}
              <section>
                <FaqAccordion language={language} />
              </section>

              {/* SECTION 10: INLINE AI CHAT INTERACTIVE ASSISTANT (Gemini) */}
              <section>
                <AiChatAssistant language={language} />
              </section>

              {/* SECTION 11: LEAD SUBMISSION CONVERTING FORM */}
              <section className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 max-w-4xl mx-auto shadow-sm" id="lead-form-section">
                <div className="text-center max-w-2xl mx-auto mb-8">
                  <span className="text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider block mb-1">
                    Сделайте шаг навстречу мечте
                  </span>
                  <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
                    {t.submitTitle}
                  </h3>
                  <p className="text-neutral-500 text-sm mt-2">
                    {t.submitSubtitle}
                  </p>
                </div>

                {leadSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center max-w-xl mx-auto space-y-4 animate-in fade-in duration-500">
                    <div className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="font-sans font-extrabold text-emerald-950 text-xl">Баракаллаху Фикум!</h4>
                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {t.successMsg}
                    </p>
                    <button
                      onClick={() => setLeadSuccess(false)}
                      className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
                    >
                      Подать еще одну заявку
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-5 max-w-3xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">Ваше Имя *</label>
                        <input 
                          type="text"
                          required
                          placeholder="Например, Сулейман"
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-4 text-xs font-medium transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">Номер Телефона *</label>
                        <input 
                          type="tel"
                          required
                          placeholder="+7 (965) 104-46-46"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-4 text-xs font-medium transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">Аккаунт Telegram (Опционально)</label>
                        <input 
                          type="text"
                          placeholder="Например: @iskrennyi"
                          value={leadTelegram}
                          onChange={(e) => setLeadTelegram(e.target.value)}
                          className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-4 text-xs font-medium transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">WhatsApp Номер (Опционально)</label>
                        <input 
                          type="text"
                          placeholder="Например: +79651044646"
                          value={leadWhatsapp}
                          onChange={(e) => setLeadWhatsapp(e.target.value)}
                          className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-4 text-xs font-medium transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">Страна проживания</label>
                        <input 
                          type="text"
                          placeholder="Например: Россия или Кыргызстан"
                          value={leadCountry}
                          onChange={(e) => setLeadCountry(e.target.value)}
                          className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-4 text-xs font-medium transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">Город проживания</label>
                        <input 
                          type="text"
                          placeholder="Например: Казань или Бишкек"
                          value={leadCity}
                          onChange={(e) => setLeadCity(e.target.value)}
                          className="w-full bg-neutral-50 hover:bg-neutral-100/50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-3 px-4 text-xs font-medium transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">{t.groupSizeLabel}</label>
                      <input 
                        type="number"
                        min={1}
                        max={10}
                        value={leadGuests}
                        onChange={(e) => setLeadGuests(Number(e.target.value))}
                        className="w-24 bg-neutral-50 border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl py-2 px-3 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold text-neutral-700 uppercase mb-1.5">{t.commentLabel}</label>
                      <textarea
                        rows={3}
                        placeholder="Особые пожелания, летит ли пожилой человек, предпочтительные даты вылета..."
                        value={leadComment}
                        onChange={(e) => setLeadComment(e.target.value)}
                        className="w-full bg-neutral-50 focus:bg-white border border-neutral-200 focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 rounded-xl p-3 text-xs transition-all"
                      />
                    </div>

                    <div className="text-center pt-2">
                      <button
                        type="submit"
                        disabled={isSubmittingLead}
                        className="w-full bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white font-sans font-bold text-xs sm:text-sm py-4 rounded-xl shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                      >
                        {isSubmittingLead ? "Отправка..." : t.submitFormBtn}
                      </button>
                    </div>
                  </form>
                )}
              </section>

              {/* SECTION 12: DIRECT MESSENGERS/PHONE REDIRECT ACTIONS */}
              <section>
                <DirectContact niyyahData={niyyah} />
              </section>

              {/* SECTION 13: VISUAL PWA BANNER INSTALL APP */}
              <section className="bg-gradient-to-br from-emerald-950 to-neutral-900 text-white rounded-3xl p-5 sm:p-7 max-w-4xl mx-auto shadow-xl border border-emerald-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-800/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex flex-col sm:flex-row items-center justify-between gap-5 relative z-10">
                  <div className="flex items-center gap-4 text-left">
                    <div className="w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center text-neutral-950 shadow-md flex-shrink-0">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-sans font-extrabold text-sm sm:text-base text-white">Установите приложение «Umrah Niyyah»</h4>
                      <p className="text-neutral-400 text-[11px] sm:text-xs mt-0.5 max-w-md">
                        Быстрый доступ к Кабинету Паломника, Чек-листам вещей и Связи с куратором в 1 клик с вашего смартфона!
                      </p>
                    </div>
                  </div>

                  <button 
                    onClick={() => alert("Чтобы установить это PWA приложение, на смартфонах нажмите кнопку «Поделиться» (на iOS) или нажмите на три точки (на Android) в браузере, а затем выберите пункт «На экран Домой»! Альхамдулиллях, это быстро!")}
                    className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all whitespace-nowrap cursor-pointer"
                  >
                    Установить на телефон 📱
                  </button>
                </div>
              </section>

            </main>

          </motion.div>
        )}

      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-neutral-900 text-neutral-400 py-12 border-t border-neutral-800 text-center text-xs">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="flex justify-center items-center gap-1.5 text-emerald-500">
            <Compass className="w-5 h-5 animate-spin-slow text-amber-400" />
            <span className="font-serif font-bold text-white text-base tracking-wider">UMRAH NIYYAH</span>
          </div>
          <p className="max-w-md mx-auto leading-relaxed text-neutral-400">
            «Пусть Аллах примет намерения каждого верующего, облегчит путь к Его Священному Дому и наполнит сердца баракатом.»
          </p>

          <div className="pt-4 border-t border-neutral-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-neutral-500">
            <p>© {new Date().getFullYear()} Umrah Niyyah & Guide Khamchibek. Все права защищены.</p>
            <div className="flex gap-4">
              <span>Контакты куратора: <a href="tel:+79651044646" className="text-neutral-300 underline font-semibold">+7 (965) 104-46-46</a></span>
              <span>Телеграм: <a href="https://t.me/iskrennyi" target="_blank" rel="noopener noreferrer" className="text-neutral-300 underline font-semibold">@iskrennyi</a></span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
