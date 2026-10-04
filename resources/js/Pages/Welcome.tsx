import React from 'react';
import { Head, Link } from '@inertiajs/react';
import InstitutionalHeader from '@/Components/InstitutionalHeader';
import AnimatedCounter from '@/Components/AnimatedCounter';
import SmoothScroll from '@/Components/SmoothScroll';
import { useLanguage } from '@/Contexts/LanguageContext';
import { PageProps } from '@/Types';
import { 
    Building2, 
    MapPin, 
    FileCheck2, 
    LogIn, 
    Laptop, 
    LayoutDashboard,
    QrCode,
    BarChart3,
    Compass,
    Phone,
    Mail,
    Globe2,
    ChevronLeft,
    ChevronRight,
    FileText,
    ShieldCheck
} from 'lucide-react';

export default function Welcome({
    auth,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    const { t, isRtl, locale } = useLanguage();
    const ChevronIcon = isRtl ? ChevronLeft : ChevronRight;

    return (
        <SmoothScroll>
            <div 
                className="min-h-screen bg-slate-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white w-full max-w-full overflow-x-hidden" 
                dir={isRtl ? 'rtl' : 'ltr'}
            >
            <Head title={t('welcome.headTitle')} />

            {/* WorldSkills Floating Pill Header */}
            <InstitutionalHeader />

            <main className="flex-1 w-full max-w-full overflow-x-hidden">
                {/* WorldSkills-Style Full Video Hero Section with Permanent Dark Theme */}
                <section className="relative min-h-[85vh] sm:min-h-screen flex items-center overflow-hidden bg-[#0F0B1A] pt-20 sm:pt-28 pb-16 sm:pb-20 w-full max-w-full">
                    
                    {/* Background Fullscreen YouTube Video covering 100% of viewport */}
                    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none w-full h-full max-w-full">
                        {/* Fallback image */}
                        <img 
                            src="/images/hero-bg.jpg" 
                            alt={t('platform.title')} 
                            className="absolute inset-0 w-full h-full object-cover filter blur-[1px] opacity-40 scale-105"
                        />

                        {/* YouTube Background Video with 16:9 Aspect Math safely centered */}
                        <div className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center">
                            <iframe
                                src="https://www.youtube-nocookie.com/embed/3VTl7fjLtyA?autoplay=1&mute=1&controls=0&loop=1&playlist=3VTl7fjLtyA&playsinline=1&rel=0&showinfo=0&modestbranding=1"
                                title="Allocution Officielle MFEP"
                                className="w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-75 pointer-events-none max-w-none"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </div>

                    {/* Dark Cinematic Vignette & Overlay */}
                    <div className="absolute inset-0 z-1 bg-gradient-to-t from-[#0F0B1A] via-[#0F0B1A]/70 to-[#0F0B1A]/40 pointer-events-none" />
                    <div className="absolute inset-0 z-1 bg-radial from-brand-900/25 via-transparent to-black/60 pointer-events-none" />

                    {/* Hero Content Over Video: 100% Mobile Responsive */}
                    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-start text-white">
                        <div className="max-w-xl lg:max-w-2xl text-start w-full">
                            
                            {/* Institutional Tag */}
                            <div className="mb-3">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold bg-white/10 border border-white/15 text-purple-200 backdrop-blur-md">
                                    {t('welcome.republicTag')}
                                </span>
                            </div>

                            {/* Responsive Headline */}
                            <h1 className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-relaxed sm:leading-tight drop-shadow-2xl break-words">
                                {t('welcome.heroTitle1')}{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-purple-200 to-white">
                                    {t('welcome.heroTitle2')}
                                </span>{' '}
                                {t('welcome.heroTitle3')}
                            </h1>

                            {/* Subtitle Description */}
                            <p className="mt-3 sm:mt-4 text-xs sm:text-sm lg:text-base text-zinc-200/90 leading-relaxed font-normal drop-shadow-md break-words">
                                {t('welcome.heroSubtitle')}
                            </p>

                            {/* Action Buttons: Responsive Stack on Mobile, Row on Desktop */}
                            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                                {auth && auth.user ? (
                                    <Link
                                        href="/dashboard"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-600/40 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                                    >
                                        <LayoutDashboard className="w-4 h-4" />
                                        <span>{t('nav.dashboard')} ({auth.user.name})</span>
                                    </Link>
                                ) : (
                                    <>
                                        <a
                                            href="#features"
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-600/40 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                                        >
                                            <Compass className="w-4 h-4" />
                                            <span>{t('btn.exploreServices')}</span>
                                        </a>

                                        <Link
                                            href="/login"
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/95 hover:bg-white text-zinc-900 font-extrabold text-xs sm:text-sm shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                                        >
                                            <LogIn className="w-4 h-4 text-brand-600" />
                                            <span>{t('btn.enterSystem')}</span>
                                        </Link>
                                    </>
                                )}
                            </div>

                        </div>
                    </div>

                    {/* WorldSkills Iconic Bottom Organic Wave Curve */}
                    <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none pointer-events-none">
                        <svg 
                            className="relative block w-full h-14 sm:h-20 text-slate-50 dark:text-[#0F0B1A] transition-colors" 
                            viewBox="0 0 1200 120" 
                            preserveAspectRatio="none"
                        >
                            <path 
                                d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,60 L1200,120 L0,120 Z" 
                                fill="currentColor"
                            />
                        </svg>
                    </div>
                </section>

                {/* Animated Dynamic Counters Section */}
                <section id="stats-counter" className="py-12 sm:py-16 bg-slate-50 dark:bg-[#0F0B1A] border-b border-zinc-200/80 dark:border-white/10 relative w-full max-w-full overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-12 scroll-reveal">
                            <span className="text-xs font-black text-brand-600 dark:text-brand-400 tracking-wider uppercase px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
                                {t('welcome.statsTag')}
                            </span>
                            <h2 className="mt-3 text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white">
                                {t('welcome.statsTitle')}
                            </h2>
                            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                                {t('welcome.statsSubtitle')}
                            </p>
                        </div>

                        {/* Counter Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
                            
                            {/* Stat 1: 58 Wilayas */}
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-100">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={58} duration={1500} />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">{t('welcome.statWilayas')}</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{t('welcome.statWilayasSub')}</div>
                            </div>

                            {/* Stat 2: 2,046 Establishments */}
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-200">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={2046} duration={2000} prefix="+" />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">{t('welcome.statInstitutes')}</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{t('welcome.statInstitutesSub')}</div>
                            </div>

                            {/* Stat 3: 100% Certified */}
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <QrCode className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={100} duration={1600} suffix="%" />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">{t('welcome.statCertified')}</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{t('welcome.statCertifiedSub')}</div>
                            </div>

                            {/* Stat 4: Automated Evaluation */}
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-400">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <Laptop className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={15} duration={1200} prefix="+" suffix=" Filières" />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">{t('welcome.statExams')}</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">{t('welcome.statExamsSub')}</div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Modern Interactive Services Grid */}
                <section id="features" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full max-w-full overflow-hidden">
                    <div className="text-center max-w-3xl mx-auto mb-16 scroll-reveal">
                        <span className="text-xs font-black text-brand-600 dark:text-brand-400 tracking-wider uppercase px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
                            {t('welcome.featuresTag')}
                        </span>
                        <h2 className="mt-3 text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white">
                            {t('welcome.featuresTitle')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        
                        {/* Feature 1 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-100">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <FileCheck2 className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    {t('welcome.feature1Title')}
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {t('welcome.feature1Desc')}
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>{t('welcome.feature1Tag')}</span>
                            </div>
                        </div>

                        {/* Feature 2 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-200">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <QrCode className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    {t('welcome.feature2Title')}
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {t('welcome.feature2Desc')}
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>{t('welcome.feature2Tag')}</span>
                            </div>
                        </div>

                        {/* Feature 3 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-300">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <Laptop className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    {t('welcome.feature3Title')}
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {t('welcome.feature3Desc')}
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>{t('welcome.feature3Tag')}</span>
                            </div>
                        </div>

                        {/* Feature 4 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-400">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <BarChart3 className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    {t('welcome.feature4Title')}
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {t('welcome.feature4Desc')}
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>{t('welcome.feature4Tag')}</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Institutional CTA Banner */}
                <section id="about" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-reveal-scale w-full max-w-full overflow-hidden">
                    <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-brand-950 via-brand-900 to-purple-950 p-6 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-white/20">
                        <div className="relative z-10 max-w-2xl text-start">
                            <span className="text-xs font-bold text-brand-300 px-3 py-1 rounded-full bg-white/10 border border-white/10">
                                {t('welcome.ctaTag')}
                            </span>
                            <h2 className="mt-3 text-2xl sm:text-4xl font-black leading-tight">
                                {t('welcome.ctaTitle')}
                            </h2>
                            <p className="mt-3 text-sm sm:text-base text-brand-100/90 leading-relaxed font-normal">
                                {t('welcome.ctaDesc')}
                            </p>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-white hover:bg-brand-50 text-brand-950 font-black text-sm shadow-xl transition-all hover:scale-105"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span>{t('btn.accessAccount')}</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Smooth Aesthetic Curve Transition from Light Page into Deep Purple Footer */}
            <div className="relative w-full overflow-hidden leading-none pointer-events-none -mb-px z-10">
                <svg 
                    className="relative block w-full h-10 sm:h-16 text-slate-50 dark:text-[#0F0B1A]" 
                    viewBox="0 0 1200 120" 
                    preserveAspectRatio="none"
                >
                    <path 
                        d="M0,0 C200,80 400,10 650,55 C900,100 1080,25 1200,45 L1200,0 L0,0 Z" 
                        fill="currentColor"
                    />
                </svg>
            </div>

            {/* Ultra-Luxurious Sovereign Institutional Footer */}
            <footer className="relative bg-[#090611] text-zinc-300 overflow-hidden pt-4 sm:pt-8 pb-6 sm:pb-8 w-full max-w-full">
                {/* Background Image with Layered Royal Gradient */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                    <img 
                        src="/images/footer-bg.jpg" 
                        alt={t('platform.title')} 
                        className="w-full h-full object-cover object-center filter blur-[0.6px] opacity-20 scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0F0B1A]/95 via-[#0E0A19]/90 to-[#06040A]/98" />
                    <div className="absolute -top-32 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-32 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    
                    {/* Top Tier: Brand, Fast Links, Contacts */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
                        
                        {/* Col 1: Brand & Sovereignty (6 cols) */}
                        <div className="lg:col-span-6 space-y-4 scroll-reveal delay-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-2xl shadow-xl shadow-purple-950/40 border border-white/20">
                                    <img 
                                        src="/images/ministry-logo.png" 
                                        alt={t('ministry.name')} 
                                        className="h-11 sm:h-12 w-auto object-contain"
                                    />
                                </div>
                                <div>
                                    <span className="text-[10px] font-bold text-brand-300 tracking-wider block">
                                        {t('country.algeria')}
                                    </span>
                                    <h3 className="text-base font-black text-white leading-tight mt-0.5">
                                        {t('ministry.name')}
                                    </h3>
                                    <p className="text-xs text-purple-200/70 font-medium">
                                        Partenariat Stratégique — {t('country.niger')}
                                    </p>
                                </div>
                            </div>
                            
                            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal max-w-xl">
                                {t('welcome.footerAbout')}
                            </p>
                        </div>

                        {/* Col 2: Fast Navigation (3 cols) */}
                        <div className="lg:col-span-3 space-y-3 scroll-reveal delay-200">
                            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
                                {t('welcome.footerNavTitle')}
                            </h4>
                            <ul className="space-y-2.5 text-xs">
                                <li>
                                    <Link href="/login" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronIcon className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>{t('btn.enterSystem')}</span>
                                    </Link>
                                </li>
                                <li>
                                    <a href="#stats-counter" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronIcon className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>{t('nav.indicators')}</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#features" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronIcon className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>{t('nav.services')}</span>
                                    </a>
                                </li>
                                <li>
                                    <Link href="/login" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronIcon className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>{t('nav.exams')}</span>
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Col 3: Official Institutional Contact (3 cols) */}
                        <div className="lg:col-span-3 space-y-3 scroll-reveal delay-300">
                            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
                                {t('welcome.footerContactTitle')}
                            </h4>
                            <ul className="space-y-2.5 text-xs text-zinc-300">
                                <li className="flex items-start gap-2">
                                    <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                                    <span>{t('welcome.footerAddress')}</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                                    <span dir="ltr" className="text-zinc-200">contact@mfep.gov.dz</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                                    <span dir="ltr" className="text-zinc-200">+213 (0) 23 38 00 00</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <Globe2 className="w-4 h-4 text-purple-400 shrink-0" />
                                    <span>{t('welcome.footerPortal')}</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Sub-ribbon */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400 pt-2">
                        <div className="flex items-center gap-2 text-center md:text-start">
                            <p className="text-[11px]">
                                {t('welcome.footerRights')}
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-[11px] text-zinc-400">
                            <span className="hover:text-purple-300 transition-colors cursor-pointer">{t('welcome.footerPrivacy')}</span>
                            <span>•</span>
                            <span className="hover:text-purple-300 transition-colors cursor-pointer">{t('welcome.footerSecurity')}</span>
                            <span>•</span>
                            <span className="hover:text-purple-300 transition-colors cursor-pointer">{t('welcome.footerGovernance')}</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
        </SmoothScroll>
    );
}
