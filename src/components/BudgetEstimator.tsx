import React from 'react';
import { GeneratedYatraPlan } from '../types/yatra';
import { Language, TRANSLATIONS } from '../utils/translations';
import { getBudgetCategoryLabel, getDataStatusLabel } from '../utils/localizedItinerary';
import {
  IndianRupee,
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
} from 'lucide-react';

interface BudgetEstimatorProps {
  plan: GeneratedYatraPlan;
  lang: Language;
}

export const BudgetEstimator: React.FC<BudgetEstimatorProps> = ({ plan, lang }) => {
  const { budget } = plan;
  const t = TRANSLATIONS[lang];
  const travelersCount = Math.max(
    1,
    plan.preferences.group.adults + plan.preferences.group.children + plan.preferences.group.seniors
  );

  const budgetLimit = budget.userBudgetINR > 0 ? budget.userBudgetINR : budget.totalEstimatedINR * 1.15;
  const percentUsed = Math.min(100, Math.round((budget.totalEstimatedINR / budgetLimit) * 100));

  const categories = [
    'Transport',
    'Accommodation',
    'Meals & Dining',
    'Sightseeing & Permits',
    'Contingency Buffer',
  ] as const;

  const categoryTotals = categories.map((cat) => {
    const total = budget.items
      .filter((item) => item.category === cat)
      .reduce((sum, item) => sum + item.amountINR, 0);
    return { category: cat, label: getBudgetCategoryLabel(cat, lang), totalINR: total };
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Budget Meter Header */}
      <div className="p-6 rounded-3xl bg-stone-50/82 dark:bg-slate-900/68 backdrop-blur-2xl border border-stone-300/60 dark:border-white/12 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-sky-600 dark:text-sky-300 mb-1">
              <IndianRupee className="w-4 h-4" />
              <span>{t.expenseEstimatorTitle}</span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-slate-500 font-normal">{t.ratesVerified}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              ₹{budget.totalEstimatedINR.toLocaleString('en-IN')}
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-2">
                (~₹{budget.costPerPersonINR.toLocaleString('en-IN')} {t.perTravelerShort} •{' '}
                {t.forTravelersPrefix} {travelersCount}{' '}
                {travelersCount > 1 ? t.personPlural : t.personSingular})
              </span>
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-xs font-bold text-slate-400">{t.budgetLimitLabel}</div>
              <div className="text-xl font-black text-slate-700 dark:text-slate-300">
                {budget.userBudgetINR > 0
                  ? `₹${budget.userBudgetINR.toLocaleString('en-IN')}`
                  : t.flexibleLabel}
              </div>
            </div>

            <div
              className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center space-x-1 ${
                budget.isOverBudget
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                  : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
              }`}
            >
              {budget.isOverBudget ? (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  <span>{t.overBudgetLabel}</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>
                    {t.withinBudgetLabel} ({percentUsed}%)
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="w-full h-3 rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden flex">
            <div
              className={`h-full transition-all duration-500 ${
                budget.isOverBudget
                  ? 'bg-gradient-to-r from-sky-500 to-rose-500'
                  : 'bg-gradient-to-r from-teal-500 to-sky-400'
              }`}
              style={{ width: `${percentUsed}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 font-medium">
            <span>{t.plannedZero}</span>
            <span>
              {t.currentEstimatedLabel}: ₹{budget.totalEstimatedINR.toLocaleString('en-IN')} (
              {percentUsed}% {t.ofTargetWord})
            </span>
            <span>
              {t.targetLabel}: ₹{budgetLimit.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {budget.isOverBudget && budget.savingsRecommendations.length > 0 && (
          <div className="mt-6 p-4 rounded-2xl bg-sky-500/10 border border-sky-400/25 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-sky-200">
              <Lightbulb className="w-4 h-4 text-sky-500" />
              <span>{t.savingsTitle}</span>
            </div>
            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 pl-5 list-disc">
              {budget.savingsRecommendations.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Category Distribution Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {categoryTotals.map((cat) => {
          const pct = Math.round((cat.totalINR / budget.totalEstimatedINR) * 100);
          return (
            <div
              key={cat.category}
              className="p-4 rounded-2xl bg-stone-50/80 dark:bg-slate-900/68 backdrop-blur-xl border border-stone-300/60 dark:border-white/12 shadow-sm"
            >
              <div className="text-[10px] uppercase font-bold text-slate-400 truncate mb-1">
                {cat.label}
              </div>
              <div className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                ₹{cat.totalINR.toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 mt-1">
                {pct}% {t.ofTripTotal}
              </div>
            </div>
          );
        })}
      </div>

      {/* Itemized Detail Table */}
      <div className="rounded-3xl bg-stone-50/82 dark:bg-slate-900/68 backdrop-blur-2xl border border-stone-300/60 dark:border-white/12 shadow-xl overflow-hidden">
        <div className="px-6 py-4 bg-stone-100/70 dark:bg-slate-950/45 border-b border-stone-300/50 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
            {t.itemizedHeader}
          </h3>
          <span className="text-xs text-slate-500 font-medium">{t.fuelRatesInfo}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/70 dark:bg-slate-800/40 text-slate-400 uppercase font-black tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-5">{t.colCategory}</th>
                <th className="py-3 px-5">{t.colDesc}</th>
                <th className="py-3 px-5">{t.colStatus}</th>
                <th className="py-3 px-5">{t.colVerified}</th>
                <th className="py-3 px-5 text-right">{t.colAmount}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {budget.items.map((item, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                >
                  <td className="py-3.5 px-5 font-bold text-slate-900 dark:text-slate-100">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[10px] font-black uppercase tracking-wider">
                      {getBudgetCategoryLabel(item.category, lang)}
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-slate-900 dark:text-slate-100">{item.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{item.details}</div>
                  </td>
                  <td className="py-3.5 px-5">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${
                        item.dataStatus === 'Live'
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                          : 'bg-sky-100 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300'
                      }`}
                    >
                      {getDataStatusLabel(item.dataStatus, lang)}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-slate-400">{item.verifiedDate}</td>
                  <td className="py-3.5 px-5 text-right font-extrabold text-slate-900 dark:text-slate-100 text-sm">
                    ₹{item.amountINR.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50/70 dark:bg-slate-800/60 font-black border-t-2 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100">
              <tr>
                <td colSpan={4} className="py-4 px-5 text-sm uppercase">
                  {t.totalWithBuffer}
                </td>
                <td className="py-4 px-5 text-right text-lg text-teal-600 dark:text-teal-400">
                  ₹{budget.totalEstimatedINR.toLocaleString('en-IN')}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};
