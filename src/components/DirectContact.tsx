/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageSquare, Phone, Send, Info } from "lucide-react";
import { NiyyahData } from "../types";
import { OBSTACLES } from "../data";
import khamchibekAvatar from "../assets/images/kamchybek_precise_face_1782718088551.jpg";

interface DirectContactProps {
  niyyahData: NiyyahData;
}

export default function DirectContact({ niyyahData }: DirectContactProps) {
  // Construct a personalized greeting message for WhatsApp/Telegram
  const getPersonalizedMessage = () => {
    const name = niyyahData.name.trim() || "паломник";
    const season = niyyahData.targetSeason || "ближайшее время";
    const selectedObstacle = OBSTACLES.find((o) => o.id === niyyahData.obstacleId);
    
    let obstaclePart = "";
    if (selectedObstacle) {
      obstaclePart = ` Меня немного беспокоило препятствие: "${selectedObstacle.title}".`;
    }

    return `Ассаляму алейкум, Камчыбек! Меня зовут ${name}. Я сделал(а) намерение совершить Умру на ${season}.${obstaclePart} Расскажите, пожалуйста, подробнее о ближайшей группе, стоимости и как начать подготовку!`;
  };

  const encodedMessage = encodeURIComponent(getPersonalizedMessage());
  
  // Real active profile TG username based on user request: iskrennyi
  const telegramUrl = `https://t.me/iskrennyi?text=${encodedMessage}`;
  const whatsappUrl = `https://wa.me/79651044646?text=${encodedMessage}`;

  return (
    <div className="bg-gradient-to-br from-emerald-950 to-neutral-900 text-white rounded-2xl p-6 sm:p-8 shadow-2xl max-w-4xl mx-auto border border-emerald-800 relative overflow-hidden" id="direct-contact-section">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
        {/* Khamchibek's contact card */}
        <div className="md:col-span-2 text-center md:text-left border-b md:border-b-0 md:border-r border-emerald-900 pb-6 md:pb-0 md:pr-8 flex flex-col items-center md:items-start">
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-amber-400 shadow-xl bg-neutral-800">
              <img
                src={khamchibekAvatar}
                alt="Камчыбек"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="absolute bottom-0 right-0 bg-emerald-600 text-white text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full border border-emerald-950">
              ● НА СВЯЗИ
            </span>
          </div>

          <h4 className="font-sans font-bold text-xl text-white">Камчыбек</h4>
          <p className="text-xs text-emerald-400 mt-1 uppercase tracking-wider font-semibold">Ваш личный проводник</p>
          
          <div className="mt-4 bg-emerald-900/40 p-3 rounded-xl border border-emerald-800 max-w-xs">
            <p className="text-[11px] text-emerald-200 leading-relaxed text-center md:text-left">
              «Я отвечу вам лично, помогу сделать первые шаги к Умре и подготовлю все документы. Разговор ни к чему вас не обязывает.»
            </p>
          </div>
        </div>

        {/* Action column */}
        <div className="md:col-span-3">
          <span className="text-amber-400 text-xs font-mono font-bold uppercase tracking-wider block mb-2">
            Свяжитесь за 1 Клик
          </span>
          <h3 className="font-sans font-bold text-2xl sm:text-3xl text-white leading-tight">
            Сделайте Первый Шаг Прямо Сейчас
          </h3>
          <p className="text-neutral-300 text-xs sm:text-sm mt-2 mb-6 leading-relaxed">
            Отправьте готовое сообщение Камчыбеку. Текст сообщения уже сформирован на основе ваших ответов в анкете! Вы можете изменить его перед отправкой.
          </p>

          {/* Quick Draft Preview */}
          <div className="bg-neutral-900/60 p-4 rounded-xl border border-emerald-900/50 mb-6 text-xs text-neutral-300 relative">
            <span className="absolute top-2.5 right-3 text-[9px] text-emerald-500 font-mono tracking-wider">ПРЕВЬЮ СООБЩЕНИЯ</span>
            <p className="italic leading-relaxed pr-16 pt-1">
              {getPersonalizedMessage()}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-600 hover:bg-sky-500 active:scale-[0.98] transition-all text-white font-sans font-semibold px-5 py-3.5 rounded-xl flex items-center justify-center gap-2.5 text-sm shadow-md"
              id="btn-contact-telegram"
            >
              <Send className="w-4 h-4" />
              Написать в Telegram
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] transition-all text-white font-sans font-semibold px-5 py-3.5 rounded-xl flex items-center justify-center gap-2.5 text-sm shadow-md"
              id="btn-contact-whatsapp"
            >
              <MessageSquare className="w-4 h-4" />
              Написать в WhatsApp
            </a>
          </div>

          {/* Call option */}
          <div className="mt-5 text-center sm:text-left flex items-center justify-center sm:justify-start gap-2.5 text-xs text-neutral-400">
            <Phone className="w-3.5 h-3.5 text-amber-500" />
            <span>Или позвоните напрямую: </span>
            <a href="tel:+79651044646" className="text-white hover:text-amber-400 font-semibold underline">
              +7 (965) 104-46-46
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
