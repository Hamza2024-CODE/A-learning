import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import InstitutionalLogo from '@/Components/InstitutionalLogo';
import LiveClock from '@/Components/LiveClock';
import { PageProps } from '@/Types';
import { LogIn, LayoutDashboard, Menu, X, Video, BarChart3, Layers } from 'lucide-react';

export default function InstitutionalHeader() {
    const pageProps = usePage<PageProps>().props;
    const auth = pageProps.auth;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full font-sans select-none" dir="rtl">
            {/* Main Chrome Glass Navbar */}
            <nav className="bg-white/90 dark:bg-[#171226]/90 backdrop-blur-xl border-b border-zinc-200/80 dark:border-white/10 shadow-xs transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        
                        {/* Official Ministry Logo (Stand-alone clean image) */}
                        <Link href="/" className="flex items-center gap-3 group focus:outline-hidden">
                            <InstitutionalLogo className="h-11 sm:h-13" />
                        </Link>

                        {/* Desktop Navigation Links */}
                        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-xs lg:text-sm font-extrabold text-zinc-700 dark:text-zinc-200">
                            <Link 
                                href="/" 
                                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                الرئيسية
                            </Link>
                            <a 
                                href="#minister-video" 
                                className="inline-flex items-center gap-1.5 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                <Video className="w-4 h-4 text-brand-500" />
                                <span>كلمة الوزيرة</span>
                            </a>
                            <a 
                                href="#stats-counter" 
                                className="inline-flex items-center gap-1.5 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                <BarChart3 className="w-4 h-4 text-brand-500" />
                                <span>المؤشرات الرقمية</span>
                            </a>
                            <a 
                                href="#features" 
                                className="inline-flex items-center gap-1.5 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                <Layers className="w-4 h-4 text-brand-500" />
                                <span>خدمات المنظومة</span>
                            </a>
                        </div>

                        {/* Live Clock & Auth Action in Navbar */}
                        <div className="hidden sm:flex items-center gap-4">
                            <LiveClock variant="card" showDate={false} />

                            {auth && auth.user ? (
                                <Link
                                    href="/dashboard"
                                    className="relative group overflow-hidden inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 text-white text-xs font-bold shadow-lg shadow-brand-600/30 hover:shadow-brand-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                >
                                    <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700 pointer-events-none" />
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>لوحة القيادة ({auth.user.name})</span>
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="relative group overflow-hidden inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-brand-600 via-purple-600 to-brand-700 text-white text-xs font-black shadow-lg shadow-brand-600/30 hover:shadow-brand-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                >
                                    <div className="absolute inset-0 w-1/2 h-full bg-white/25 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-700 pointer-events-none" />
                                    <LogIn className="w-4 h-4" />
                                    <span>تسجيل الدخول الموحد</span>
                                </Link>
                            )}
                        </div>

                        {/* Mobile Hamburger Button */}
                        <div className="flex md:hidden items-center gap-2">
                            <LiveClock variant="card" showDate={false} className="py-1 px-2.5 text-[11px]" />
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="p-2 rounded-2xl border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                                aria-label="القائمة"
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-zinc-200 dark:border-[#2D2247] bg-white/95 dark:bg-[#171226]/95 backdrop-blur-xl px-5 py-4 space-y-3">
                        <Link 
                            href="/" 
                            className="block py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            الرئيسية
                        </Link>
                        <a 
                            href="#minister-video" 
                            className="block py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            كلمة السيدة الوزيرة
                        </a>
                        <a 
                            href="#stats-counter" 
                            className="block py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            المؤشرات الرقمية
                        </a>
                        <a 
                            href="#features" 
                            className="block py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            خدمات المنظومة
                        </a>
                        
                        <div className="pt-3 border-t border-zinc-100 dark:border-white/10">
                            {auth && auth.user ? (
                                <Link
                                    href="/dashboard"
                                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-brand-600 text-white text-xs font-bold shadow-md"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>لوحة القيادة</span>
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-brand-600 text-white text-xs font-bold shadow-md"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span>تسجيل الدخول الموحد</span>
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
