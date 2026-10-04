import React from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
    variant?: 'pill' | 'button' | 'compact' | 'compact-pill';
    className?: string;
}

export default function LanguageSwitcher({ variant = 'pill', className = '' }: LanguageSwitcherProps) {
    const { locale, setLocale, toggleLocale } = useLanguage();

    if (variant === 'compact') {
        return (
            <button
                type="button"
                onClick={toggleLocale}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold transition-all border ${
                    locale === 'ar'
                        ? 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                        : 'bg-brand-500/20 hover:bg-brand-500/30 text-brand-200 border-brand-400/30'
                } ${className}`}
                title={locale === 'ar' ? 'Passer en Français' : 'التحويل إلى العربية'}
            >
                <Globe className="w-3.5 h-3.5" />
                <span>{locale === 'ar' ? 'Français 🇳🇪' : 'العربية 🇩🇿'}</span>
            </button>
        );
    }

    if (variant === 'compact-pill') {
        return (
            <div className={`inline-flex items-center p-0.5 rounded-full bg-zinc-200/70 dark:bg-white/10 backdrop-blur-md border border-zinc-300/60 dark:border-white/15 text-[11px] font-bold shadow-xs ${className}`}>
                <button
                    type="button"
                    onClick={() => setLocale('ar')}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all duration-200 ${
                        locale === 'ar'
                            ? 'bg-white dark:bg-brand-600 text-brand-950 dark:text-white shadow-xs font-black'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                >
                    <span>🇩🇿</span>
                    <span>عربي</span>
                </button>
                <button
                    type="button"
                    onClick={() => setLocale('fr')}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all duration-200 ${
                        locale === 'fr'
                            ? 'bg-white dark:bg-brand-600 text-brand-950 dark:text-white shadow-xs font-black'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                    }`}
                >
                    <span>🇳🇪</span>
                    <span>FR</span>
                </button>
            </div>
        );
    }

    if (variant === 'button') {
        return (
            <button
                type="button"
                onClick={toggleLocale}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-black shadow-sm transition-all border ${
                    locale === 'ar'
                        ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700'
                        : 'bg-brand-600 hover:bg-brand-700 text-white border-brand-500'
                } ${className}`}
            >
                <Globe className="w-4 h-4 text-brand-500 dark:text-brand-300" />
                <span>{locale === 'ar' ? 'Français (FR)' : 'العربية (AR)'}</span>
            </button>
        );
    }

    // Default Pill switcher with both tabs
    return (
        <div className={`inline-flex items-center p-0.5 rounded-full bg-slate-200/80 dark:bg-white/10 backdrop-blur-md border border-slate-300/60 dark:border-white/15 text-xs font-black shadow-inner ${className}`}>
            <button
                type="button"
                onClick={() => setLocale('ar')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all duration-200 ${
                    locale === 'ar'
                        ? 'bg-white dark:bg-brand-600 text-brand-950 dark:text-white shadow-sm font-black'
                        : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                }`}
            >
                <span>🇩🇿</span>
                <span>العربية</span>
            </button>
            <button
                type="button"
                onClick={() => setLocale('fr')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full transition-all duration-200 ${
                    locale === 'fr'
                        ? 'bg-white dark:bg-brand-600 text-brand-950 dark:text-white shadow-sm font-black'
                        : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                }`}
            >
                <span>🇳🇪</span>
                <span>Français</span>
            </button>
        </div>
    );
}
