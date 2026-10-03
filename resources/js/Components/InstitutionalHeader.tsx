import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import LiveClock from '@/Components/LiveClock';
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

    return (
        <header className="fixed top-2 sm:top-4 inset-x-0 z-50 max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 select-none w-full" dir="rtl">
            {/* WorldSkills-Style Floating Pill Capsule Navbar */}
            <nav className="rounded-full bg-white/95 dark:bg-[#171226]/95 backdrop-blur-xl border border-zinc-200/90 dark:border-white/15 shadow-xl shadow-black/10 px-3 sm:px-6 py-1.5 sm:py-2.5 flex items-center justify-between transition-all duration-300 w-full gap-2">
                
                {/* Right: Official Logo Badge (Responsive Width) */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-1 min-w-0">
                    <Link href="/" className="flex items-center group focus:outline-hidden min-w-0">
                        <div className="relative shrink-0 flex items-center justify-center p-1 rounded-full bg-white shadow-xs border border-zinc-200 dark:border-white/20 hover:scale-105 transition-transform">
                            <img 
                                src="/images/ministry-logo.png" 
                                alt="وزارة التكوين والتعليم المهنيين" 
                                className="h-7 sm:h-11 w-auto max-w-[125px] sm:max-w-none object-contain"
                            />
                        </div>
                    </Link>
                </div>

                {/* Center: Desktop Navigation Links with Active Pill */}
                <div className="hidden lg:flex items-center gap-2 xl:gap-3 text-xs font-bold text-zinc-700 dark:text-zinc-200">
                    {/* Active Home Pill */}
                    <Link 
                        href="/" 
                        className="px-4 py-2 rounded-full bg-brand-950 dark:bg-brand-600 text-white shadow-xs hover:opacity-95 transition-all"
                    >
                        الرئيسية
                    </Link>

                    {/* Services Dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setServicesDropdown(!servicesDropdown)}
                            onBlur={() => setTimeout(() => setServicesDropdown(false), 200)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                        >
                            <span>خدمات المنظومة</span>
                            <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
                        </button>

                        {servicesDropdown && (
                            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200 dark:border-white/15 shadow-2xl p-2 z-50 text-right">
                                <a 
                                    href="#features" 
                                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-brand-50 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200"
                                >
                                    <FileText className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                    <span>استمارة التسجيل والمصادقة</span>
                                </a>
                                <a 
                                    href="#features" 
                                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-brand-50 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200"
                                >
                                    <Laptop className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                    <span>منصة الامتحانات الإلكترونية</span>
                                </a>
                                <a 
                                    href="#features" 
                                    className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold rounded-xl hover:bg-brand-50 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200"
                                >
                                    <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                    <span>بطاقة التسجيل المعتمدة QR</span>
                                </a>
                            </div>
                        )}
                    </div>

                    <a 
                        href="#stats-counter" 
                        className="px-3.5 py-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                    >
                        المؤشرات الرقمية
                    </a>

                    <a 
                        href="#about" 
                        className="px-3.5 py-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                    >
                        دليل المشاركة والتعاون
                    </a>
                </div>

                {/* Left: Status Badge & Auth Pill Buttons */}
                <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                    
                    {/* Live Registration Status Pill (Desktop only) */}
                    <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-[11px] font-extrabold text-brand-700 dark:text-brand-300">
                        <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                        <span>التسجيلات مفتوحة</span>
                    </div>

                    {/* Live Clock Pill (Desktop only) */}
                    <div className="hidden md:inline-flex">
                        <LiveClock variant="card" showDate={false} className="py-1 px-3 text-xs rounded-full border-zinc-200 dark:border-white/10" />
                    </div>

                    {/* Auth Action Buttons */}
                    {auth && auth.user ? (
                        <Link
                            href="/dashboard"
                            className="inline-flex items-center gap-1 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-[11px] sm:text-xs font-bold shadow-md shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all shrink-0"
                        >
                            <LayoutDashboard className="w-3.5 h-3.5" />
                            <span>لوحة القيادة</span>
                        </Link>
                    ) : (
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-1 px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-[11px] sm:text-xs font-black shadow-md shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all shrink-0"
                        >
                            <LogIn className="w-3.5 h-3.5" />
                            <span>تسجيل الدخول</span>
                        </Link>
                    )}

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="p-1.5 sm:p-2 rounded-full border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 lg:hidden shrink-0"
                        aria-label="القائمة"
                    >
                        {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Dropdown Menu Capsule */}
            {mobileMenuOpen && (
                <div className="lg:hidden mt-2 rounded-3xl border border-zinc-200 dark:border-white/15 bg-white/98 dark:bg-[#171226]/98 backdrop-blur-2xl p-4 sm:p-5 shadow-2xl space-y-2.5">
                    <Link 
                        href="/" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        الرئيسية
                    </Link>
                    <a 
                        href="#features" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        خدمات المنظومة
                    </a>
                    <a 
                        href="#stats-counter" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        المؤشرات الرقمية
                    </a>
                    <a 
                        href="#about" 
                        className="block py-2 px-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-white/10 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        دليل المشاركة والتعاون
                    </a>

                    <div className="pt-3 border-t border-zinc-100 dark:border-white/10 flex items-center justify-between">
                        <span className="text-xs text-brand-600 font-bold">التسجيلات مفتوحة ومؤمنة</span>
                        <Link
                            href={auth && auth.user ? "/dashboard" : "/login"}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-600 text-white text-xs font-bold shadow-md"
                        >
                            <span>{auth && auth.user ? "لوحة القيادة" : "تسجيل الدخول"}</span>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
