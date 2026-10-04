import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import LanguageSwitcher from '@/Components/LanguageSwitcher';
import { useLanguage } from '@/Contexts/LanguageContext';
import { PageProps } from '@/Types';
import { 
    LogIn, 
    LayoutDashboard, 
    Menu, 
    X, 
    ChevronDown, 
    FileText, 
    Laptop, 
    ShieldCheck
} from 'lucide-react';

export default function InstitutionalHeader() {
    const pageProps = usePage<PageProps>().props;
    const auth = pageProps.auth;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [servicesDropdown, setServicesDropdown] = useState(false);
    const { t, isRtl } = useLanguage();

    return (
        <header className="fixed top-2.5 sm:top-4 inset-x-0 z-50 max-w-6xl mx-auto px-3 sm:px-6 select-none w-full" dir={isRtl ? 'rtl' : 'ltr'}>
            {/* WorldSkills Ultra-Luxurious Transparent Glassmorphism Navbar */}
            <nav className="rounded-full bg-white/70 dark:bg-[#120D24]/75 backdrop-blur-2xl border border-white/60 dark:border-white/10 shadow-2xl shadow-purple-950/15 px-3.5 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between transition-all duration-300 w-full gap-2 sm:gap-4">
                
                {/* Logo & Identity (Pure transparent emblem & typography, strictly contained) */}
                <div className="flex items-center shrink-0">
                    <Link href="/" className="flex items-center group focus:outline-hidden">
                        <img 
                            src="/images/ministry-logo.png" 
                            alt={t('ministry.name')} 
                            className="h-7 sm:h-9 w-auto max-w-[130px] sm:max-w-[170px] object-contain hover:opacity-90 transition-opacity"
                        />
                    </Link>
                </div>

                {/* Center: Desktop Navigation Links (Clean, single-line, perfectly balanced) */}
                <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-200 shrink-0">
                    {/* Active Home Pill */}
                    <Link 
                        href="/" 
                        className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-brand-900 to-purple-900 dark:from-brand-600 dark:to-purple-600 text-white shadow-xs hover:opacity-95 transition-all whitespace-nowrap"
                    >
                        {t('nav.home')}
                    </Link>

                    {/* Services Dropdown */}
                    <div className="relative shrink-0">
                        <button
                            onClick={() => setServicesDropdown(!servicesDropdown)}
                            onBlur={() => setTimeout(() => setServicesDropdown(false), 200)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
                        >
                            <span>{t('nav.services')}</span>
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-brand-600' : 'text-zinc-400'}`} />
                        </button>

                        {servicesDropdown && (
                            <div className={`absolute ${isRtl ? 'right-0' : 'left-0'} mt-2 w-64 rounded-2xl bg-white/95 dark:bg-[#171226]/95 backdrop-blur-xl border border-zinc-200/80 dark:border-white/15 shadow-2xl p-2 z-50 text-start animate-in fade-in zoom-in-95 duration-150`}>
                                <a 
                                    href="#features" 
                                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-brand-50 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200 transition"
                                >
                                    <FileText className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                                    <span className="whitespace-nowrap">{t('welcome.feature1Title')}</span>
                                </a>
                                <a 
                                    href="#features" 
                                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-brand-50 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200 transition"
                                >
                                    <Laptop className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                                    <span className="whitespace-nowrap">{t('welcome.feature3Title')}</span>
                                </a>
                                <a 
                                    href="#features" 
                                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-brand-50 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200 transition"
                                >
                                    <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                                    <span className="whitespace-nowrap">{t('welcome.feature2Title')}</span>
                                </a>
                            </div>
                        )}
                    </div>

                    <a 
                        href="#stats-counter" 
                        className="px-3 py-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                        {t('nav.indicators')}
                    </a>

                    <a 
                        href="#about" 
                        className="px-3 py-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
                    >
                        {t('nav.guide')}
                    </a>
                </div>

                {/* Right / Left Actions: Compact Language Switcher & Auth Button (Inside the pill with safe margins) */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    
                    {/* Sleek Compact Language Switcher */}
                    <div className="shrink-0">
                        <LanguageSwitcher variant="compact-pill" />
                    </div>

                    {/* Auth Action Button (Generously inside the pill container) */}
                    {auth && auth.user ? (
                        <Link
                            href="/dashboard"
                            className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-brand-600 via-purple-600 to-indigo-600 hover:from-brand-700 hover:to-purple-700 text-white text-xs font-extrabold shadow-md shadow-brand-600/30 hover:scale-102 active:scale-98 transition-all whitespace-nowrap shrink-0"
                        >
                            <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
                            <span>{t('nav.dashboard')}</span>
                        </Link>
                    ) : (
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-brand-600 via-purple-600 to-indigo-600 hover:from-brand-700 hover:to-purple-700 text-white text-xs font-black shadow-md shadow-brand-600/30 hover:scale-102 active:scale-98 transition-all whitespace-nowrap shrink-0"
                        >
                            <LogIn className="w-3.5 h-3.5 shrink-0" />
                            <span>{t('nav.login')}</span>
                        </Link>
                    )}

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-1.5 sm:p-2 rounded-full bg-black/5 dark:bg-white/10 border border-black/5 dark:border-white/10 text-zinc-700 dark:text-zinc-200 hover:bg-black/10 dark:hover:bg-white/15 lg:hidden shrink-0 transition"
                        aria-label="Menu"
                    >
                        {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Dropdown Menu Capsule */}
            {mobileMenuOpen && (
                <div className="lg:hidden mt-2.5 rounded-3xl border border-white/40 dark:border-white/15 bg-white/95 dark:bg-[#151028]/95 backdrop-blur-2xl p-4 sm:p-5 shadow-2xl space-y-2.5 animate-in fade-in duration-200">
                    <div className="pb-2.5 border-b border-zinc-200/60 dark:border-white/10 flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-500">Langue / اللغة:</span>
                        <LanguageSwitcher variant="compact-pill" />
                    </div>

                    <Link 
                        href="/" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {t('nav.home')}
                    </Link>
                    <a 
                        href="#features" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {t('nav.services')}
                    </a>
                    <a 
                        href="#stats-counter" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {t('nav.indicators')}
                    </a>
                    <a 
                        href="#about" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        {t('nav.guide')}
                    </a>

                    <div className="pt-3 border-t border-zinc-200/60 dark:border-white/10 flex items-center justify-between">
                        <span className="text-xs text-brand-600 font-bold">{t('nav.registrationsOpen')}</span>
                        <Link
                            href={auth && auth.user ? "/dashboard" : "/login"}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-600 text-white text-xs font-bold shadow-md"
                        >
                            <span>{auth && auth.user ? t('nav.dashboard') : t('nav.login')}</span>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
