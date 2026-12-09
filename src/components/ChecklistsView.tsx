import React, { useState } from 'react';
import { GeneratedYatraPlan } from '../types/yatra';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  CheckSquare,
  Square,
  FileCheck,
  ShieldCheck,
} from 'lucide-react';

interface ChecklistsViewProps {
  plan: GeneratedYatraPlan;
  lang: Language;
}

export const ChecklistsView: React.FC<ChecklistsViewProps> = ({ plan, lang }) => {
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});
  const t = TRANSLATIONS[lang];

  const toggleCheck = (item: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Permits Section */}
      <div className="p-6 rounded-3xl bg-stone-50/82 dark:bg-slate-900/68 backdrop-blur-2xl border border-stone-300/60 dark:border-white/12 shadow-xl">
        <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-sky-600 dark:text-sky-300 mb-2">
          <FileCheck className="w-4 h-4" />
          <span>{t.permitsSectionEyebrow}</span>
        </div>
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mb-4">
          {t.permitsSectionTitle}
        </h3>

        {plan.permitsRequired.length === 0 ? (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-800 dark:text-emerald-200 font-medium flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{t.noPermitsMsg}</span>
          </div>
        ) : (
          <div className="space-y-3">
            {plan.permitsRequired.map((permit, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                    {permit.name}
                  </div>
                  <div className="text-slate-700 dark:text-slate-300 text-[11px] mt-0.5">
                    {t.issuingAuthority}: {permit.authority}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300 mt-1">
                    {t.applicationGuideline}: {permit.howToApply}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-[10px] text-slate-400 font-bold uppercase">
                    {t.estGovtFee}
                  </div>
                  <div className="text-base font-black text-sky-600 dark:text-sky-300">
                    ₹{permit.feeINR} / {t.perPersonShort}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Packing Checklist */}
      <div className="p-6 rounded-3xl bg-stone-50/82 dark:bg-slate-900/68 backdrop-blur-2xl border border-stone-300/60 dark:border-white/12 shadow-xl">
        <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-sky-600 dark:text-sky-300 mb-2">
          <CheckSquare className="w-4 h-4" />
          <span>{t.packingEyebrow}</span>
        </div>
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 mb-4">
          {t.packingTitlePrefix} {plan.preferences.daysCount}-{t.daysWord} {t.packingTitleSuffix}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {plan.packingList.map((item, idx) => {
            const isChecked = !!checkedItems[item];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCheck(item)}
                className={`p-3.5 rounded-2xl border text-left text-xs transition-all flex items-start space-x-3 ${
                  isChecked
                    ? 'bg-slate-100/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 line-through'
                    : 'bg-white/70 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-sky-400 shadow-xs'
                }`}
              >
                {isChecked ? (
                  <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                )}
                <span className="leading-relaxed">{item}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 text-[11px] text-slate-500 text-right">
          {Object.values(checkedItems).filter(Boolean).length} / {plan.packingList.length}{' '}
          {t.itemsPackedLabel}
        </div>
      </div>
    </div>
  );
};
