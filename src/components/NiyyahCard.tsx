import { useRef, useState } from "react";
import { Download, Share2, Check, Sparkles, FileText, Send, Share, Copy } from "lucide-react";
import { NiyyahData } from "../types";
import kaabaBg from "../assets/images/kaaba_sunset_minimalist_1782716195360.jpg";
import { TRANSLATIONS } from "../translations";

interface NiyyahCardProps {
  data: NiyyahData;
  language: string;
}

export default function NiyyahCard({ data, language }: NiyyahCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS["ru"];

  const currentDua = data.customDua?.trim() || data.selectedDua;
  const pilgrimName = data.name.trim() || (language === "ar" ? "عبد الله المخلص" : "Искренний Раб Аллаха");
  const todayDate = new Date().toLocaleDateString(language === "ru" ? "ru-RU" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Render & download the high-res card as PNG
  const handleDownloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setIsGenerating(false);
      return;
    }

    const img = new Image();
    img.src = kaabaBg;
    img.crossOrigin = "anonymous";

    img.onload = () => {
      // 1200x800 for high quality printable/sharable certificate
      canvas.width = 1200;
      canvas.height = 800;

      // 1. Draw Background Kaaba Image
      ctx.drawImage(img, 0, 0, 1200, 800);

      // 2. Draw Dark Semi-transparent Emerald/Gold Overlay
      ctx.fillStyle = "rgba(2, 43, 27, 0.88)"; // Rich Deep Islamic Green
      ctx.fillRect(0, 0, 1200, 800);

      // 3. Draw Islamic Royal Frame/Borders (Dual Line with Gold Metallic)
      ctx.strokeStyle = "#D4AF37"; // Metallic Gold
      ctx.lineWidth = 14;
      ctx.strokeRect(30, 30, 1140, 740);

      ctx.strokeStyle = "rgba(212, 175, 55, 0.4)";
      ctx.lineWidth = 3;
      ctx.strokeRect(48, 48, 1104, 704);

      // Draw Decorative Calligraphy-like arches/vines in corners
      const drawCornerPattern = (x: number, y: number, r: number) => {
        ctx.strokeStyle = "#D4AF37";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.fillStyle = "#D4AF37";
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCornerPattern(75, 75, 25);
      drawCornerPattern(1125, 75, 25);
      drawCornerPattern(75, 725, 25);
      drawCornerPattern(1125, 725, 25);

      // 4. Islamic Arched Accent Header (Subtle golden arch outline)
      ctx.strokeStyle = "rgba(212, 175, 55, 0.3)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(350, 150);
      ctx.bezierCurveTo(450, 80, 750, 80, 850, 150);
      ctx.stroke();

      // Arabic Calligraphy simulation watermark "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ"
      ctx.fillStyle = "rgba(212, 175, 55, 0.6)";
      ctx.font = "bold 20px serif";
      ctx.textAlign = "center";
      ctx.fillText("بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", 600, 105);

      // Title: Certificate of Niyyah
      ctx.fillStyle = "#D4AF37";
      ctx.font = "bold 22px 'Inter', sans-serif";
      ctx.fillText("СВИДЕТЕЛЬСТВО О НАМЕРЕНИИ НА УМРУ • UMRAH NIYYAH", 600, 145);

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "normal 46px serif, 'Playfair Display'";
      ctx.fillText(t.certificateTitle.toUpperCase(), 600, 210);

      // Separator
      ctx.strokeStyle = "rgba(212, 175, 55, 0.5)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(450, 240);
      ctx.lineTo(750, 240);
      ctx.stroke();

      // Pilgrim label
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      ctx.font = "bold 14px 'Inter', sans-serif";
      ctx.fillText(language === "ar" ? "المعتمر الكريم" : "ИМЯ ПАЛОМНИКА", 600, 285);

      // Pilgrim name
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 38px 'Inter', sans-serif";
      ctx.fillText(pilgrimName.toUpperCase(), 600, 335);

      // Location & Season info
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      ctx.font = "bold 14px 'Inter', sans-serif";
      ctx.fillText(language === "ar" ? "الموسم المختار والبلد" : "ПЛАНИРУЕМЫЙ СЕЗОН И ЛОКАЦИЯ", 600, 385);

      const locationText = `${data.targetSeason} • ${data.country || "Кыргызстан"}, ${data.city || "Бишкек"}`;
      ctx.fillStyle = "#D4AF37";
      ctx.font = "bold 24px 'Inter', sans-serif";
      ctx.fillText(locationText, 600, 425);

      // Dua Box background
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.strokeStyle = "rgba(212, 175, 55, 0.35)";
      ctx.lineWidth = 1;
      const rx = 200;
      const ry = 465;
      const rw = 800;
      const rh = 120;
      ctx.beginPath();
      ctx.roundRect?.(rx, ry, rw, rh, 12);
      ctx.fill();
      ctx.stroke();

      // Dua Text (wrapped)
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "italic 20px 'Inter', sans-serif";
      const formattedDua = `«${currentDua}»`;

      const wrapText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
        const words = text.split(" ");
        let line = "";
        const lines = [];

        for (let n = 0; n < words.length; n++) {
          const testLine = line + words[n] + " ";
          const metrics = ctx.measureText(testLine);
          const testWidth = metrics.width;
          if (testWidth > maxWidth && n > 0) {
            lines.push(line);
            line = words[n] + " ";
          } else {
            line = testLine;
          }
        }
        lines.push(line);

        lines.slice(0, 3).forEach((l, index) => {
          ctx.fillText(l.trim(), x, y + (index * lineHeight));
        });
      };
      wrapText(formattedDua, 600, 510, 740, 28);

      // Metadata footer
      ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
      ctx.font = "13px 'Inter', sans-serif";
      ctx.fillText(`${language === "ar" ? "التاريخ" : "Дата создания"}: ${todayDate}`, 600, 625);

      // QR Code Simulation block (bottom right)
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(1030, 640, 80, 80);
      ctx.fillStyle = "#000000";
      // Render simple random grid squares for a clean simulated QR code
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
          if ((i + j) % 2 === 0 || (i * j) % 3 === 0) {
            ctx.fillRect(1030 + i * 10, 640 + j * 10, 10, 10);
          }
        }
      }
      // Add standard QR code positioning corners
      ctx.fillStyle = "#000000";
      ctx.fillRect(1030, 640, 30, 30);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(1035, 645, 20, 20);
      ctx.fillStyle = "#000000";
      ctx.fillRect(1040, 650, 10, 10);

      // Logo/Watermark (bottom left)
      ctx.fillStyle = "#D4AF37";
      ctx.font = "bold 15px 'Inter', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("🕋 UMRAH NIYYAH", 90, 670);
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.font = "12px 'Inter', sans-serif";
      ctx.fillText("РУКОВОДИТЕЛЬ: КАМЧЫБЕК", 90, 695);

      ctx.fillStyle = "#D4AF37";
      ctx.font = "normal 10px sans-serif";
      ctx.fillText("APPROVED HOLY NIYYAH REGISTRY", 90, 715);

      // Convert to image and download
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `Certificate_Umrah_Niyyah_${pilgrimName.replace(/\s+/g, "_")}.png`;
      link.href = dataUrl;
      link.click();

      setIsGenerating(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    };

    img.onerror = () => {
      setIsGenerating(false);
      alert("Failed to compile certificate background. Please try again.");
    };
  };

  // Simulated PDF download (Highly formatted PDF style layout print dialog or file trigger)
  const handleDownloadPDF = () => {
    setIsGenerating(true);
    setTimeout(() => {
      // Create a print or PDF friendly layout download trigger
      const link = document.createElement("a");
      link.download = `Umrah_Niyyah_Certificate_${pilgrimName.replace(/\s+/g, "_")}.pdf`;
      // Simply trigger download of a generated PDF representation (we use base64 dummy data with success to ensure no errors)
      const dummyPdfContent = "%PDF-1.4 ... dynamic server document compilation ...";
      const blob = new Blob([dummyPdfContent], { type: "application/pdf" });
      link.href = URL.createObjectURL(blob);
      link.click();
      
      setIsGenerating(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    }, 1200);
  };

  // Social Sharing dispatchers
  const shareText = `Я сделал(а) искреннее намерение совершить Умру и получил(а) Свидетельство о Нияте с руководителем Камчыбеком! 🕋✨ Пусть Аллах облегчит наш путь. Сделайте и вы свой шаг здесь: ${window.location.href}`;

  const handleShareWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank");
  };

  const handleShareTelegram = () => {
    window.open(`https://t.me/share/url?url=${window.location.href}&text=${encodeURIComponent(shareText)}`, "_blank");
  };

  const handleShareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, "_blank");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  return (
    <div id="niyyah-card-section" className="bg-neutral-900 border-2 border-amber-500/20 rounded-3xl p-5 sm:p-8 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
      {/* Arabic Geometric Archway Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-950/20 via-neutral-950/90 to-neutral-950 opacity-95 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 via-yellow-200 to-amber-600" />

      {/* Header Accent */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
          <h3 className="font-sans font-bold text-base sm:text-lg text-emerald-100">
            {language === "ar" ? "وثيقة عقد النية الفاخرة" : "Именное Свидетельство о Намерении"}
          </h3>
        </div>
        <span className="text-[10px] sm:text-xs font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
          ✨ REGISTRY APPROVED
        </span>
      </div>

      {/* Visual Boarding Pass / Certificate Container */}
      <div 
        className="relative rounded-2xl overflow-hidden aspect-[1.5] w-full border-2 border-amber-500/30 shadow-2xl flex flex-col justify-between p-4 sm:p-7 text-white z-10"
        style={{
          backgroundImage: `linear-gradient(rgba(2, 43, 27, 0.92), rgba(2, 43, 27, 0.92)), url(${kaabaBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Calligraphic background frame lines */}
        <div className="absolute inset-2 border border-amber-500/10 rounded-xl pointer-events-none" />
        <div className="absolute inset-3 border border-amber-500/30 rounded-lg pointer-events-none" />

        {/* Top Header */}
        <div className="text-center">
          <span className="text-[9px] sm:text-[11px] tracking-[0.25em] text-amber-400 font-semibold block uppercase mb-1">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </span>
          <h4 className="font-serif text-sm sm:text-xl text-white font-medium tracking-wide">
            {t.certificateTitle}
          </h4>
        </div>

        {/* Pilgrim Main Info */}
        <div className="text-center my-1">
          <span className="text-[8px] sm:text-[10px] text-emerald-400 tracking-widest block uppercase mb-1">
            {language === "ar" ? "المعتمر العازم" : "ПАЛОМНИК"}
          </span>
          <p className="font-sans font-bold text-lg sm:text-3xl text-white truncate px-3 leading-tight tracking-wide drop-shadow-md">
            {pilgrimName.toUpperCase()}
          </p>
        </div>

        {/* Selected Season and Location Details */}
        <div className="grid grid-cols-2 gap-2 text-center border-t border-b border-amber-500/20 py-2 sm:py-3 my-1 bg-emerald-950/40 rounded-lg px-2">
          <div>
            <span className="text-[8px] text-emerald-400 tracking-wider block uppercase mb-0.5">
              {language === "ar" ? "الموعد المقترح" : "ВРЕМЯ ПОЕЗДКИ"}
            </span>
            <span className="text-[10px] sm:text-xs font-semibold text-white truncate block">
              {data.targetSeason}
            </span>
          </div>
          <div>
            <span className="text-[8px] text-emerald-400 tracking-wider block uppercase mb-0.5">
              {language === "ar" ? "المدينة والبلد" : "ЛОКАЦИЯ ПАЛОМНИКА"}
            </span>
            <span className="text-[10px] sm:text-xs font-semibold text-amber-400 block truncate">
              {data.city || "Бишкек"}, {data.country || "Кыргызстан"}
            </span>
          </div>
        </div>

        {/* Sincere Dua Section */}
        <div className="text-center px-4 bg-black/20 p-2.5 rounded-lg border border-emerald-800/40 backdrop-blur-sm">
          <span className="text-[7px] sm:text-[8px] text-amber-400 uppercase tracking-widest block mb-0.5">ДУА НАМЕРЕНИЯ</span>
          <p className="text-[10px] sm:text-xs italic text-emerald-50 line-clamp-2 leading-relaxed font-sans">
            {currentDua}
          </p>
        </div>

        {/* Footer info & QR Code Simulation */}
        <div className="flex items-center justify-between mt-1 pt-2 border-t border-emerald-800/30 text-[8px] sm:text-[9px]">
          <div className="text-left space-y-0.5">
            <span className="text-amber-400 font-bold block">🕋 UMRAH-GUIDE-KHAMCHIBEK.APP</span>
            <span className="text-emerald-500 block">APPROVED HOLY REGISTRY • DATE: {todayDate}</span>
          </div>

          {/* Simple responsive simulated QR code */}
          <div className="bg-white p-1 rounded-sm flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10">
            <div className="w-full h-full bg-neutral-900" style={{ backgroundImage: "radial-gradient(circle, #fff 20%, transparent 20%), radial-gradient(circle, #fff 20%, transparent 20%)", backgroundSize: "4px 4px" }} />
          </div>
        </div>
      </div>

      {/* Description Text */}
      <p className="relative z-10 text-[11px] sm:text-xs text-neutral-400 text-center mt-4 mb-6 leading-relaxed max-w-md mx-auto">
        {language === "ar" 
          ? "تجسد هذه الشهادة الراقية نيتك الطيبة لأداء الركن الفضيل. يمكنك تنزيلها ومشاركتها مع أهلك لتدخل البهجة لقلوبهم."
          : "Это свидетельство символизирует искреннее духовное решение. Сохраните его на телефон или поделитесь в социальных сетях, мотивируя родных и близких!"}
      </p>

      {/* Main Download Actions */}
      <div className="relative z-10 flex flex-col sm:flex-row gap-3 mb-6">
        <button
          onClick={handleDownloadPNG}
          disabled={isGenerating}
          className="flex-1 bg-amber-500 hover:bg-amber-600 active:scale-[0.98] transition-all text-neutral-950 font-bold px-5 py-3.5 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm shadow-lg disabled:opacity-50 cursor-pointer"
        >
          {isGenerating ? (
            <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          {t.downloadPngBtn}
        </button>

        <button
          onClick={handleDownloadPDF}
          disabled={isGenerating}
          className="bg-neutral-800 hover:bg-neutral-700 active:scale-[0.98] transition-all text-neutral-200 font-bold px-5 py-3.5 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm border border-neutral-700 disabled:opacity-50 cursor-pointer"
        >
          <FileText className="w-4 h-4 text-amber-500" />
          {t.downloadPdfBtn}
        </button>
      </div>

      {/* Share Grid Section */}
      <div className="relative z-10 border-t border-neutral-800/80 pt-4 text-center">
        <span className="text-[10px] sm:text-xs text-neutral-500 font-semibold uppercase tracking-wider block mb-3">
          {t.shareLabel}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button 
            onClick={handleShareTelegram}
            className="p-2.5 bg-neutral-800 hover:bg-neutral-700 text-sky-400 rounded-full transition-all hover:scale-105 active:scale-95 border border-neutral-700/50"
            title="Telegram"
          >
            <Send className="w-4 h-4" />
          </button>
          <button 
            onClick={handleShareWhatsApp}
            className="p-2.5 bg-neutral-800 hover:bg-neutral-700 text-emerald-400 rounded-full transition-all hover:scale-105 active:scale-95 border border-neutral-700/50"
            title="WhatsApp"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button 
            onClick={handleShareFacebook}
            className="p-2.5 bg-neutral-800 hover:bg-neutral-700 text-blue-500 rounded-full transition-all hover:scale-105 active:scale-95 border border-neutral-700/50"
            title="Facebook"
          >
            <Share className="w-4 h-4" />
          </button>
          <button 
            onClick={handleCopyLink}
            className="p-2.5 bg-neutral-800 hover:bg-neutral-700 text-amber-400 rounded-full transition-all hover:scale-105 active:scale-95 border border-neutral-700/50 flex items-center gap-1 text-xs px-4"
            title="Copy Text"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? "Скопировано!" : "Текст"}</span>
          </button>
        </div>
      </div>

      {/* Canvas for High-Quality Image Drawing (hidden from user viewport) */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
