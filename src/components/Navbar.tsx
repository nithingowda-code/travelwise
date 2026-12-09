import React, { useState, useEffect, useRef } from 'react';
import {
  CalendarDays,
  IndianRupee,
  ShieldAlert,
  Sparkles,
  Sun,
  Moon,
  Menu,
  X,
  FileCheck,
  Building2,
  Route,
  Globe,
  ChevronDown,
  Check,
} from 'lucide-react';
import { Language, LANGUAGE_OPTIONS, TRANSLATIONS } from '../utils/translations';
import { YatraLogo } from './YatraLogo';

interface NavbarProps {
  activeTab: 'explore' | 'itinerary' | 'routes' | 'budget' | 'checklists';
  setActiveTab: (tab: 'explore' | 'itinerary' | 'routes' | 'budget' | 'checklists') => void;
  onOpenWizard: () => void;
  onOpenEmergencyMode: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  hasPlan: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenWizard,
  onOpenEmergencyMode,
  lang,
  onChangeLang,
  darkMode,
  onToggleDarkMode,
  hasPlan,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[lang];
  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-stone-50/75 dark:bg-slate-950/70 backdrop-blur-2xl text-stone-800 dark:text-slate-100 border-b border-stone-300/50 dark:border-white/10 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab('explore')}
              className="text-left focus:outline-none"
              title="yatra"
            >
              <YatraLogo size="md" subtitle={t.tagline} />
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'explore'
                  ? 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-400/30'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{t.navExplore}</span>
            </button>

            <button
              onClick={() => setActiveTab('itinerary')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all relative flex items-center space-x-1.5 ${
                activeTab === 'itinerary'
                  ? 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-400/30'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>{t.navItinerary}</span>
              {hasPlan && (
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400 inline-block ml-1" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('routes')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'routes'
                  ? 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-400/30'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <Route className="w-3.5 h-3.5" />
              <span>{t.navRoutes}</span>
            </button>

            <button
              onClick={() => setActiveTab('budget')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'budget'
                  ? 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-400/30'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <IndianRupee className="w-3.5 h-3.5" />
              <span>{t.navBudget}</span>
            </button>

            <button
              onClick={() => setActiveTab('checklists')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeTab === 'checklists'
                  ? 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-400/30'
                  : 'text-stone-700 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>{t.navChecklists}</span>
            </button>
          </nav>

          {/* Right Controls */}
          <div className="hidden sm:flex items-center space-x-2.5">
            <div className="px-2.5 py-1.5 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-stone-300/60 dark:border-white/10 text-xs font-bold text-stone-700 dark:text-slate-300 flex items-center space-x-1">
              <span>{t.currencyCode}</span>
              <span className="text-stone-400">|</span>
              <span className="text-sky-600 dark:text-sky-300 font-bold">₹</span>
            </div>

            {/* 5-Language Selector Dropdown */}
            <div className="relative" ref={langDropdownRef}>
              <button
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                className="px-2.5 py-1.5 rounded-xl bg-white/70 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 border border-stone-300/60 dark:border-white/10 text-xs font-semibold text-stone-800 dark:text-slate-100 transition-colors flex items-center space-x-1.5"
                title={t.switchLangTitle}
              >
                <Globe className="w-3.5 h-3.5 text-sky-500 dark:text-sky-300" />
                <span>{currentLangOption.nativeName}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label="Select display language"
                  className="absolute right-0 mt-2 w-48 rounded-2xl bg-stone-50/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-stone-300/70 dark:border-white/15 shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const isSelected = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onChangeLang(option.code);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 rounded-xl text-left text-xs flex items-center justify-between transition-colors ${
                          isSelected
                            ? 'bg-sky-500/15 text-sky-800 dark:text-sky-200 font-bold'
                            : 'text-stone-700 dark:text-slate-200 hover:bg-stone-200/60 dark:hover:bg-white/10 font-medium'
                        }`}
                      >
                        <div>
                          <div>{option.nativeName}</div>
                          <div className="text-[10px] text-stone-500 dark:text-slate-400 font-normal">
                            {option.name}
                          </div>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-sky-400" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-xl bg-white/70 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 border border-stone-300/60 dark:border-white/10 text-stone-700 dark:text-slate-300 transition-colors"
              title={t.toggleThemeTitle}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-sky-300" />
              ) : (
                <Moon className="w-4 h-4 text-stone-700" />
              )}
            </button>

            {/* Emergency Mode Button */}
            <button
              onClick={onOpenEmergencyMode}
              className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/18 border border-rose-400/25 text-rose-600 dark:text-rose-300 text-xs font-semibold flex items-center space-x-1.5 transition-all"
              title={t.emergencyTitle}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{t.sosLabel}</span>
            </button>

            {/* Plan Trip CTA Button */}
            <button
              onClick={onOpenWizard}
              className="px-4 py-2 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white border border-sky-400/30 font-semibold text-xs shadow-sm transition-all flex items-center space-x-1.5 active:scale-98"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-200" />
              <span>{t.planNewTrip}</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={onOpenEmergencyMode}
              className="p-2 rounded-xl bg-rose-500/10 text-rose-500 border border-rose-500/30"
              title="SOS Emergency Mode"
            >
              <ShieldAlert className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/70 dark:bg-slate-800 text-stone-700 dark:text-slate-200 border border-stone-300/60 dark:border-white/10"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-stone-300/50 dark:border-white/10 space-y-2 animate-in fade-in">
            <button
              onClick={() => {
                setActiveTab('explore');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-stone-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/10"
            >
              {t.navExplore}
            </button>
            <button
              onClick={() => {
                setActiveTab('itinerary');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-stone-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/10"
            >
              {t.navItinerary}
            </button>
            <button
              onClick={() => {
                setActiveTab('routes');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-stone-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/10"
            >
              {t.navRoutes}
            </button>
            <button
              onClick={() => {
                setActiveTab('budget');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-stone-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/10"
            >
              {t.navBudget}
            </button>
            <button
              onClick={() => {
                setActiveTab('checklists');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-stone-700 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-white/10"
            >
              {t.navChecklists}
            </button>

            {/* Mobile 5-Language Pills */}
            <div className="pt-2 px-4 border-t border-stone-300/40 dark:border-white/10 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    onClick={() => onChangeLang(option.code)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      lang === option.code
                        ? 'bg-sky-600/90 text-white border border-sky-400/30'
                        : 'bg-white/60 dark:bg-white/10 text-stone-700 dark:text-slate-200'
                    }`}
                  >
                    {option.nativeName}
                  </button>
                ))}
              </div>
              <button
                onClick={onOpenWizard}
                className="w-full px-4 py-2 rounded-xl bg-sky-600/90 hover:bg-sky-500/90 text-white text-xs font-semibold"
              >
                {t.planNewTrip}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
