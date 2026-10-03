import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import InstitutionalLogo from '@/Components/InstitutionalLogo';
import LiveClock from '@/Components/LiveClock';
import { PageProps } from '@/Types';
import { LogIn, LayoutDashboard, Menu, X, ShieldCheck, Building2, HelpCircle } from 'lucide-react';

export default function InstitutionalHeader() {
    const pageProps = usePage<PageProps>().props;
    const auth = pageProps.auth;
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full font-sans select-none" dir="rtl">
            {/* Top National Ribbon */}
            <div className="bg-brand-950 text-brand-100 text-[11px] py-1.5 px-4 sm:px-8 flex items-center justify-between border-b border-brand-900/60 shadow-xs">
                <div className="flex items-center gap-2 font-medium">
                    <span className="w-2 h-2 rounded-full bg-brand-400 animate-ping inline-block" />
                    <span>الجمهورية الجزائرية الديمقراطية الشعبية — البوابة الرسمية</span>
                </div>
                
                {/* Live Algerian Clock */}
                <LiveClock />
            </div>

            {/* Main Navbar */}
            <nav className="bg-white/95 dark:bg-[#171226]/95 backdrop-blur-md border-b border-zinc-200/80 dark:border-[#2D2247] shadow-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <InstitutionalLogo className="h-12 sm:h-14" />
                        </Link>

                        {/* Desktop Navigation Links */}
                        <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-zinc-700 dark:text-zinc-200">
                            <Link 
                                href="/" 
                                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                الرئيسية
                            </Link>
                            <a 
                                href="#features" 
                                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                خدمات المنصة
                            </a>
                            <a 
                                href="#stats" 
                                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                أرقام ومؤشرات
                            </a>
                            <a 
                                href="#about" 
                                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                            >
                                برنامج التعاون
                            </a>
                        </div>

                        {/* Auth Action Button */}
                        <div className="hidden sm:flex items-center gap-3">
                            {auth && auth.user ? (
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-xs font-bold shadow-md hover:shadow-lg hover:shadow-brand-500/25 transition-all"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>لوحة القيادة ({auth.user.name})</span>
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-xs font-bold shadow-md hover:shadow-lg hover:shadow-brand-500/25 transition-all"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span>تسجيل الدخول الموحد</span>
                                </Link>
                            )}
                        </div>

                        {/* Mobile Hamburger Button */}
                        <div className="flex lg:hidden">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="p-2 rounded-xl border border-zinc-200 dark:border-[#2D2247] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-[#2D2247]"
                                aria-label="القائمة"
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-zinc-200 dark:border-[#2D2247] bg-white dark:bg-[#171226] px-5 py-4 space-y-3">
                        <Link 
                            href="/" 
                            className="block py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            الرئيسية
                        </Link>
                        <a 
                            href="#features" 
                            className="block py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            خدمات المنصة
                        </a>
                        <a 
                            href="#stats" 
                            className="block py-2 text-sm font-bold text-zinc-800 dark:text-zinc-200"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            أرقام ومؤشرات
                        </a>
                        
                        <div className="pt-2 border-t border-zinc-100 dark:border-[#2D2247]">
                            {auth && auth.user ? (
                                <Link
                                    href="/dashboard"
                                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 text-white text-xs font-bold shadow-md"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>لوحة القيادة</span>
                                </Link>
                            ) : (
                                <Link
                                    href="/login"
                                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-600 text-white text-xs font-bold shadow-md"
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
