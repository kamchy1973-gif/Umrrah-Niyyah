import { useState, useEffect } from "react";
import { ArrowRight, HelpCircle, AlertCircle, Quote, Sparkles, RefreshCw } from "lucide-react";
import { OBSTACLES } from "../data";
import khamchibekAvatar from "../assets/images/kamchybek_precise_face_1782718088551.jpg";
import { TRANSLATIONS } from "../translations";

interface ObstacleQuizProps {
  onSelectObstacle: (obstacleId: string) => void;
  selectedId: string | undefined;
  language: string;
}

export default function ObstacleQuiz({ onSelectObstacle, selectedId, language }: ObstacleQuizProps) {
  const [activeTab, setActiveTab] = useState<string | null>(selectedId || null);
  const [geminiAdvice, setGeminiAdvice] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS["ru"];

  const handleSelect = (id: string) => {
    setActiveTab(id);
    onSelectObstacle(id);
    setGeminiAdvice(""); // Reset previous AI advice
  };

  const selectedObstacle = OBSTACLES.find((o) => o.id === activeTab);

  // Fetch dynamic spiritual advice from the Express backend
  const fetchSpiritualAdvice = async () => {
    if (!activeTab || !selectedObstacle) return;
    setIsLoading(true);
    setGeminiAdvice("");

    try {
      const response = await fetch("/api/gemini/advice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          obstacleId: activeTab,
          obstacleTitle: selectedObstacle.title,
          language: language,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setGeminiAdvice(data.advice);
      } else {
        throw new Error("Failed to load custom advice");
      }
    } catch (err) {
      console.error("Spiritual advice fetching error:", err);
      // Fallback
      setGeminiAdvice(selectedObstacle.khamchibekAdvice);
    } finally {
      setIsLoading(false);
    }
  };

  // Automatically fetch when obstacle is selected
  useEffect(() => {
    if (activeTab) {
      fetchSpiritualAdvice();
    }
  }, [activeTab, language]);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-neutral-100 max-w-4xl mx-auto" id="obstacle-quiz-container">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          {t.quizTitle}
        </div>
        <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
          {t.quizQuestion}
        </h3>
        <p className="text-neutral-500 text-sm mt-2">
          {t.quizSubtitle}
        </p>
      </div>

      {/* Grid of Obstacles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {OBSTACLES.map((obs) => {
          const isSelected = activeTab === obs.id;
          return (
            <button
              key={obs.id}
              onClick={() => handleSelect(obs.id)}
              className={`text-left p-5 rounded-xl border transition-all duration-300 relative overflow-hidden group active:scale-[0.99] ${
                isSelected
                  ? "border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600"
                  : "border-neutral-200 hover:border-neutral-300 bg-neutral-50 hover:bg-neutral-100/50"
              }`}
              id={`obstacle-option-${obs.id}`}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl bg-white p-2 rounded-lg shadow-sm block group-hover:scale-110 transition-transform">
                  {obs.emoji}
                </span>
                <div>
                  <h4 className="font-sans font-bold text-neutral-900 text-sm sm:text-base">
                    {obs.title}
                  </h4>
                  <p className="text-neutral-500 text-[11px] sm:text-xs mt-1 leading-relaxed">
                    {obs.description}
                  </p>
                </div>
              </div>
              
              {isSelected && (
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-emerald-600" />
              )}
            </button>
          );
        })}
      </div>

      {/* Loading Animation state */}
      {isLoading && (
        <div className="bg-emerald-50/40 border border-emerald-100/80 rounded-2xl p-8 text-center animate-pulse space-y-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-800 animate-spin">
            <RefreshCw className="w-5 h-5" />
          </div>
          <p className="text-emerald-900 text-sm font-medium">
            {t.geminiGenerating}
          </p>
        </div>
      )}

      {/* Advisor response with both Gemini dynamic wisdom and Kamchybek support */}
      {!isLoading && selectedObstacle && (
        <div 
          className="bg-emerald-950 text-emerald-100 rounded-2xl p-5 sm:p-6 border border-emerald-900 shadow-md flex flex-col md:flex-row gap-5 items-start relative overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-500"
          id="khamchibek-advice-panel"
        >
          {/* Glowing gradient backdrops */}
          <div className="absolute -top-12 -left-12 w-40 h-40 bg-emerald-800/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl" />

          {/* Leader Photo */}
          <div className="flex-shrink-0 mx-auto md:mx-0 relative">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-amber-400 shadow-lg bg-neutral-800">
              <img
                src={khamchibekAvatar}
                alt="Камчыбек"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-amber-400 text-neutral-950 font-sans font-bold text-[8px] px-1.5 py-0.5 rounded-full uppercase border border-emerald-950 tracking-wider">
              Гид
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-sans font-bold text-amber-400 text-sm sm:text-base">Камчыбек</span>
                <span className="text-xs text-emerald-400">• Личный руководитель групп</span>
              </div>
              
              <div className="relative">
                <Quote className="w-6 h-6 text-emerald-800/50 absolute -top-2.5 -left-2 pointer-events-none" />
                <p className="font-sans italic text-emerald-50 text-xs sm:text-sm leading-relaxed pl-5 relative z-10">
                  {selectedObstacle.khamchibekAdvice}
                </p>
              </div>
            </div>

            {/* AI-Generated advice panel if loaded */}
            {geminiAdvice && (
              <div className="bg-emerald-900/40 rounded-xl p-4 border border-emerald-800/60 space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  <span>{t.geminiAdviceTitle}</span>
                </div>
                <p className="text-neutral-200 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-medium">
                  {geminiAdvice}
                </p>
              </div>
            )}

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-emerald-900/60">
              <div className="flex items-center gap-1.5 text-xs text-amber-300 font-medium">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Намерение паломника — половина пути!</span>
              </div>
              <a
                href="#niyyah-form-section"
                className="inline-flex items-center justify-center gap-1.5 font-sans font-semibold text-xs text-neutral-950 bg-amber-400 hover:bg-amber-300 transition-all px-4 py-2.5 rounded-xl shadow-md cursor-pointer"
              >
                Сделать Намерение
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
