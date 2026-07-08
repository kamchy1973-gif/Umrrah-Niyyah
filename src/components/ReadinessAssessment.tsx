import { useState } from "react";
import { Compass, CheckCircle2, ClipboardList, Info, AlertTriangle, ArrowRight } from "lucide-react";
import { TRANSLATIONS } from "../translations";

interface ReadinessAssessmentProps {
  language: string;
}

export default function ReadinessAssessment({ language }: ReadinessAssessmentProps) {
  const t = TRANSLATIONS[language] || TRANSLATIONS["ru"];

  // Sliders values: 0 to 100
  const [spiritual, setSpiritual] = useState(50);
  const [financial, setFinancial] = useState(40);
  const [documents, setDocuments] = useState(20);
  const [physical, setPhysical] = useState(60);
  const [psychological, setPsychological] = useState(50);

  // Calculate overall average
  const average = Math.round((spiritual + financial + documents + physical + psychological) / 5);

  // Generate actionable tasks based on scores
  const getTasks = () => {
    const tasks = [];
    
    if (spiritual < 60) {
      tasks.push({
        id: "t-1",
        category: "spiritual",
        text: language === "ar" ? "ابدأ بحفظ وتلاوة الأدعية الأساسية وزيادة السنن الرواتب" : "Начните учить основные дуа Умры (Ихрам, Таваф, Са'и) и чаще совершайте суннат-намазы.",
        priority: "high"
      });
    } else {
      tasks.push({
        id: "t-1",
        category: "spiritual",
        text: language === "ar" ? "حافظ على إخلاص النية وعزز صلوات الجماعة" : "Укрепляйте искренность намерения (Ихляс) и совершайте утренний тахаджуд.",
        priority: "medium"
      });
    }

    if (financial < 70) {
      tasks.push({
        id: "t-2",
        category: "financial",
        text: language === "ar" ? "ضع خطة ادخار شهرية مخصصة وتجنب المصاريف غير الضرورية" : "Составьте поэтапный бюджет. Умра с нами оплачивается частями — первый взнос всего 30%.",
        priority: "high"
      });
    }

    if (documents < 80) {
      tasks.push({
        id: "t-3",
        category: "documents",
        text: language === "ar" ? "تأكد من صلاحية جواز سفرك لمدة لا تقل عن ستة أشهر" : "Проверьте загранпаспорт: он должен быть годен минимум 6 месяцев до даты вылета.",
        priority: "critical"
      });
    }

    if (physical < 50) {
      tasks.push({
        id: "t-4",
        category: "physical",
        text: language === "ar" ? "ابدأ بممارسة المشي لمسافات تتراوح بين 3 إلى 5 كيلومترات يومياً" : "Начните ходить пешком по 3–5 км ежедневно. Обход Каабы и Са'и требуют хорошей выносливости.",
        priority: "medium"
      });
    }

    if (psychological < 60) {
      tasks.push({
        id: "t-5",
        category: "psychological",
        text: language === "ar" ? "استمع للمحاضرات التمهيدية للشيخ كمجيبك لتهيئة قلبك وذهنك" : "Посмотрите вводные видео-лекции Камчыбека, чтобы убрать тревогу перед поездкой.",
        priority: "medium"
      });
    }

    return tasks;
  };

  const tasks = getTasks();

  // Get dynamic color based on readiness level
  const getScoreColor = (score: number) => {
    if (score < 40) return "text-red-500 stroke-red-500";
    if (score < 70) return "text-amber-500 stroke-amber-500";
    return "text-emerald-600 stroke-emerald-600";
  };

  // SVG parameters for readiness circular graph
  const radius = 60;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (average / 100) * circumference;

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 max-w-4xl mx-auto shadow-sm" id="readiness-assessment-section">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <Compass className="w-3.5 h-3.5" />
          {language === "ar" ? "بوصلة الاستعداد" : "Оценка вашей готовности"}
        </div>
        <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
          {t.readinessTitle}
        </h3>
        <p className="text-neutral-500 text-sm mt-2">
          {t.readinessSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Interactive Sliders column */}
        <div className="md:col-span-7 space-y-5">
          {/* Slider 1: Spiritual */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-neutral-700">{t.readinessSpiritual}</span>
              <span className={`font-mono font-bold ${getScoreColor(spiritual).split(" ")[0]}`}>{spiritual}%</span>
            </div>
            <input 
              type="range" 
              min={0} 
              max={100} 
              value={spiritual}
              onChange={(e) => setSpiritual(Number(e.target.value))}
              className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>

          {/* Slider 2: Financial */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-neutral-700">{t.readinessFinancial}</span>
              <span className={`font-mono font-bold ${getScoreColor(financial).split(" ")[0]}`}>{financial}%</span>
            </div>
            <input 
              type="range" 
              min={0} 
              max={100} 
              value={financial}
              onChange={(e) => setFinancial(Number(e.target.value))}
              className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>

          {/* Slider 3: Documents */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-neutral-700">{t.readinessDocuments}</span>
              <span className={`font-mono font-bold ${getScoreColor(documents).split(" ")[0]}`}>{documents}%</span>
            </div>
            <input 
              type="range" 
              min={0} 
              max={100} 
              value={documents}
              onChange={(e) => setDocuments(Number(e.target.value))}
              className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>

          {/* Slider 4: Physical */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-neutral-700">{t.readinessPhysical}</span>
              <span className={`font-mono font-bold ${getScoreColor(physical).split(" ")[0]}`}>{physical}%</span>
            </div>
            <input 
              type="range" 
              min={0} 
              max={100} 
              value={physical}
              onChange={(e) => setPhysical(Number(e.target.value))}
              className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>

          {/* Slider 5: Psychological */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-semibold">
              <span className="text-neutral-700">{t.readinessPsychological}</span>
              <span className={`font-mono font-bold ${getScoreColor(psychological).split(" ")[0]}`}>{psychological}%</span>
            </div>
            <input 
              type="range" 
              min={0} 
              max={100} 
              value={psychological}
              onChange={(e) => setPsychological(Number(e.target.value))}
              className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
          </div>
        </div>

        {/* Circular Dial Representation column */}
        <div className="md:col-span-5 flex flex-col items-center justify-center p-4 bg-emerald-50/30 rounded-2xl border border-emerald-500/10">
          <div className="relative w-40 h-40">
            <svg className="w-full h-full transform -rotate-90">
              {/* Back track */}
              <circle 
                cx="80" 
                cy="80" 
                r={radius} 
                stroke="#f3f4f6" 
                strokeWidth={strokeWidth} 
                fill="transparent" 
              />
              {/* Active segment */}
              <circle 
                cx="80" 
                cy="80" 
                r={radius} 
                stroke={average < 40 ? "#ef4444" : average < 70 ? "#f59e0b" : "#059669"} 
                strokeWidth={strokeWidth} 
                fill="transparent" 
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-mono font-extrabold text-neutral-900">{average}%</span>
              <span className="text-[10px] text-neutral-400 font-sans uppercase font-semibold tracking-wider">
                {language === "ar" ? "الجاهزية الكلية" : "ГОТОВНОСТЬ"}
              </span>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs font-semibold text-neutral-800">
              {average < 40 ? (
                <span className="text-red-600 font-bold">⚠️ {language === "ar" ? "بداية الطريق - النية أولاً" : "Начало пути. Главное — намерение!"}</span>
              ) : average < 70 ? (
                <span className="text-amber-600 font-bold">✨ {language === "ar" ? "استعداد متوسط - جاهز للتخطيط" : "Хороший уровень. Пора планировать!"}</span>
              ) : (
                <span className="text-emerald-700 font-bold">🕋 {language === "ar" ? "جاهز تماماً - توكل على الله" : "Высокая готовность! Сделайте шаг!"}</span>
              )}
            </p>
            <p className="text-[11px] text-neutral-400 max-w-xs mt-1">
              {language === "ar" ? "مؤشر يعبر عن محاور التهيئة الروحية والعملية" : "Динамическая оценка ваших сильных сторон и точек роста."}
            </p>
          </div>
        </div>

      </div>

      {/* Dynamic Actions Checklists */}
      <div className="mt-8 border-t border-neutral-100 pt-6">
        <h4 className="font-sans font-bold text-sm sm:text-base text-neutral-900 mb-4 flex items-center gap-2">
          <ClipboardList className="w-4 h-4 text-emerald-700" />
          {t.whatToDoNext}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tasks.map((task) => (
            <div 
              key={task.id}
              className="p-3.5 bg-neutral-50/50 rounded-xl border border-neutral-100 flex items-start gap-3 hover:bg-neutral-50 hover:border-neutral-200 transition-all"
            >
              <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${task.priority === "critical" ? "text-red-500" : task.priority === "high" ? "text-amber-500" : "text-emerald-600"}`} />
              <div className="space-y-0.5">
                <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                  {task.text}
                </p>
                <span className="inline-block text-[9px] font-mono uppercase font-bold tracking-wider text-neutral-400">
                  {task.priority === "critical" ? "Важно!" : "Совет"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
