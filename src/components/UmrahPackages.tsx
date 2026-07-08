import { useState } from "react";
import { Star, Shield, ArrowRight, Plane, Hotel, Check, Info, Users } from "lucide-react";
import { TRANSLATIONS } from "../translations";

interface UmrahPackagesProps {
  language: string;
  onBook: (packageName: string) => void;
}

export default function UmrahPackages({ language, onBook }: UmrahPackagesProps) {
  const t = TRANSLATIONS[language] || TRANSLATIONS["ru"];
  const [currency, setCurrency] = useState<"RUB" | "USD">("RUB");

  const packages = [
    {
      id: "comfort",
      title: language === "ar" ? "باقة الراحة الاقتصادية" : language === "ky" ? "Комфорт Пакет" : "Пакет «Комфорт»",
      subtitle: language === "ar" ? "الفنادق في نطاق ١٠ دقائق مشياً" : "Отели 4★, в пешей доступности (10 мин)",
      priceRub: 125000,
      priceUsd: 1350,
      duration: "12 дней / 11 ночей",
      medinaNights: 3,
      makkahNights: 8,
      airline: "Emirates (стыковочный)",
      hotelMakkah: "Luluat Al-Sharq Makkah 4★",
      hotelMedina: "Dar Al-Naeem Medina 4★",
      rating: 4.8,
      seatsLeft: 6,
      benefits: [
        language === "ar" ? "أوراق التأشيرة والتنقلات مبرمجة بالكامل" : "Оформление Умра-визы включено",
        language === "ar" ? "فنادق حديثة وقريبة نسبياً" : "Проживание в отелях 4★ (завтраки)",
        language === "ar" ? "دورة تدريبية مكثفة مع المرشد قبل السفر" : "Обучение обрядам перед вылетом",
        language === "ar" ? "مجموعة صغيرة (حد أقصى ٤٥ فرداً)" : "Личное сопровождение Камчыбеком",
        language === "ar" ? "مجموعة من الهدايا (حقيبة وماء زمزم)" : "Подарки паломнику (5л зам-зам, сумка)",
      ],
      popular: false,
    },
    {
      id: "premium",
      title: language === "ar" ? "الباقة الفاخرة المتميزة" : language === "ky" ? "Премиум Люкс" : "Пакет «Премиум Люкс»",
      subtitle: language === "ar" ? "فنادق خمس نجوم مطلة على الحرم" : "Отели 5★, прямо на площади Харама (50м)",
      priceRub: 185000,
      priceUsd: 1990,
      duration: "12 дней / 11 ночей",
      medinaNights: 4,
      makkahNights: 7,
      airline: "Turkish Airlines (прямой рейс)",
      hotelMakkah: "Pullman Zamzam Makkah 5★",
      hotelMedina: "Hilton Madinah 5★",
      rating: 5.0,
      seatsLeft: 3,
      benefits: [
        language === "ar" ? "طيران مباشر بالكامل وحقيبة وزن ٣٠ كجم" : "Прямой авиаперелет (Turkish Airlines)",
        language === "ar" ? "أرقى فنادق خمس نجوم مطلة على الكعبة" : "Отели 5★ на площади Аль-Харама",
        language === "ar" ? "وجبات بوفيه إفطار فاخر يومياً" : "Питание шведский стол (завтрак + ужин)",
        language === "ar" ? "جولات تاريخية إرشادية شاملة" : "Расширенные экскурсии (Зиярат)",
        language === "ar" ? "الإشراف الشخصي المباشر والدعم مدار ٢٤ ساعة" : "Круглосуточный VIP-чат поддержки",
      ],
      popular: true,
    }
  ];

  const formatPrice = (val: number, cur: "RUB" | "USD") => {
    if (cur === "RUB") {
      return val.toLocaleString("ru-RU") + " ₽";
    }
    return "$" + val.toLocaleString("en-US");
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-100 max-w-4xl mx-auto shadow-sm" id="packages-section">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <span className="text-emerald-700 text-xs font-mono font-bold uppercase tracking-wider block mb-2">
            🕋 {language === "ar" ? "باقاتنا الشريفة" : "Программы и Цены"}
          </span>
          <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
            {t.programsTitle}
          </h3>
          <p className="text-neutral-500 text-sm mt-2">
            {t.programsSubtitle}
          </p>
        </div>

        {/* Currency Switcher */}
        <div className="flex bg-neutral-100 p-1 rounded-xl self-start md:self-auto border border-neutral-200">
          <button 
            onClick={() => setCurrency("RUB")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${currency === "RUB" ? "bg-white text-emerald-950 shadow-sm" : "text-neutral-500 hover:text-neutral-900"}`}
          >
            Рубли (₽)
          </button>
          <button 
            onClick={() => setCurrency("USD")}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${currency === "USD" ? "bg-white text-emerald-950 shadow-sm" : "text-neutral-500 hover:text-neutral-900"}`}
          >
            Доллары ($)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {packages.map((pkg) => (
          <div 
            key={pkg.id}
            className={`rounded-2xl p-6 border flex flex-col justify-between relative transition-all duration-300 hover:shadow-xl ${
              pkg.popular 
                ? "border-emerald-600 bg-emerald-950 text-white" 
                : "border-neutral-200 bg-neutral-50/50 text-neutral-900"
            }`}
          >
            {/* Top Popular Ribbon Accent */}
            {pkg.popular && (
              <span className="absolute top-4 right-4 bg-amber-400 text-neutral-950 text-[9px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                ⭐ {language === "ar" ? "الأكثر اختياراً" : "РЕКОМЕНДУЕМ"}
              </span>
            )}

            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <span className={`text-[10px] font-mono uppercase font-bold tracking-wider ${pkg.popular ? "text-amber-400" : "text-emerald-700"}`}>
                  {pkg.duration}
                </span>
                <span className="text-neutral-400">•</span>
                <div className="flex items-center text-amber-500 text-xs font-bold gap-0.5">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{pkg.rating}</span>
                </div>
              </div>

              <h4 className="font-sans font-extrabold text-2xl tracking-tight mb-1">
                {pkg.title}
              </h4>
              <p className={`text-xs ${pkg.popular ? "text-emerald-200" : "text-neutral-500"} mb-5 leading-relaxed`}>
                {pkg.subtitle}
              </p>

              {/* Price section */}
              <div className="mb-6">
                <span className={`text-xs block uppercase tracking-widest font-mono ${pkg.popular ? "text-emerald-300" : "text-neutral-400"}`}>
                  {language === "ar" ? "تكلفة الفرد في الغرفة الثنائية" : "Стоимость за человека"}
                </span>
                <p className="font-sans font-extrabold text-3xl sm:text-4xl text-amber-400 mt-1">
                  {formatPrice(currency === "RUB" ? pkg.priceRub : pkg.priceUsd, currency)}
                </p>
                <span className={`text-[10px] ${pkg.popular ? "text-emerald-300/80" : "text-neutral-400"} mt-0.5 block`}>
                  * {language === "ar" ? "لا توجد أي زيادات إضافية مخفية" : "Никаких доплат за топливные сборы и визы"}
                </span>
              </div>

              {/* Details list */}
              <div className="space-y-3.5 border-t border-dashed border-neutral-300/20 pt-5 mb-8">
                <div className="flex items-center gap-2.5 text-xs font-medium">
                  <Plane className={`w-4 h-4 ${pkg.popular ? "text-amber-300" : "text-emerald-600"}`} />
                  <span>Авиарейс: <strong>{pkg.airline}</strong></span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium">
                  <Hotel className={`w-4 h-4 ${pkg.popular ? "text-amber-300" : "text-emerald-600"}`} />
                  <span className="truncate">Мекка: <strong>{pkg.hotelMakkah}</strong></span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-medium">
                  <Hotel className={`w-4 h-4 ${pkg.popular ? "text-amber-300" : "text-emerald-600"}`} />
                  <span className="truncate">Медина: <strong>{pkg.hotelMedina}</strong></span>
                </div>

                <ul className="space-y-2 pt-2">
                  {pkg.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs">
                      <Check className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${pkg.popular ? "text-emerald-400" : "text-emerald-600"}`} />
                      <span className={pkg.popular ? "text-emerald-100" : "text-neutral-600"}>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA action bottom */}
            <div className="space-y-3.5 pt-4 border-t border-neutral-300/10">
              {/* Seats warning alert */}
              <div className="flex items-center justify-between text-[11px] font-semibold bg-red-500/10 text-red-400 rounded-lg p-2 border border-red-500/20">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>{t.seatsLeftLabel}</span>
                </div>
                <span className="bg-red-500 text-white px-2 py-0.5 rounded-full text-[9px] font-extrabold">{pkg.seatsLeft}</span>
              </div>

              <button
                onClick={() => onBook(pkg.title)}
                className={`w-full font-sans font-bold text-xs sm:text-sm py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98] cursor-pointer ${
                  pkg.popular 
                    ? "bg-amber-400 hover:bg-amber-300 text-neutral-950" 
                    : "bg-emerald-800 hover:bg-emerald-900 text-white"
                }`}
              >
                {t.bookBtn}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
