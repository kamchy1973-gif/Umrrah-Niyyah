/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserCheck, Hotel, Briefcase, BookOpen, Compass, ShieldCheck } from "lucide-react";
import { BENEFITS } from "../data";

export default function UmrahBenefits() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "UserCheck":
        return <UserCheck className="w-6 h-6 text-amber-500" />;
      case "Hotel":
        return <Hotel className="w-6 h-6 text-amber-500" />;
      case "Briefcase":
        return <Briefcase className="w-6 h-6 text-amber-500" />;
      case "BookOpen":
        return <BookOpen className="w-6 h-6 text-amber-500" />;
      default:
        return <Compass className="w-6 h-6 text-amber-500" />;
    }
  };

  return (
    <div className="bg-neutral-50 rounded-2xl p-6 sm:p-8 border border-neutral-100 max-w-4xl mx-auto" id="umrah-benefits-section">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h3 className="font-sans font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">
          Почему паломники выбирают наши группы?
        </h3>
        <p className="text-neutral-500 text-sm mt-2">
          Мы полностью убираем всю организационную тревогу и бытовые заботы. Вы едете в священные земли Мекки и Медины ради Всевышнего, а мы обеспечиваем комфорт, безопасность и личную заботу на каждом шагу.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BENEFITS.map((b, i) => (
          <div 
            key={i} 
            className="bg-white p-5 rounded-xl border border-neutral-100 flex gap-4 items-start shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="p-3 bg-emerald-50 rounded-xl flex-shrink-0">
              {getIcon(b.icon)}
            </div>
            <div>
              <h4 className="font-sans font-bold text-neutral-900 text-base mb-1">{b.title}</h4>
              <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Trust reassurance banner */}
      <div className="mt-8 bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex gap-3 items-center justify-center">
        <ShieldCheck className="w-5 h-5 text-emerald-700 flex-shrink-0 animate-bounce" />
        <p className="text-xs sm:text-sm font-sans font-medium text-emerald-950 text-center">
          Официальные договора, прямая координация с авиакомпаниями и проверенные отели 4-5★ близко к Хараму.
        </p>
      </div>
    </div>
  );
}
