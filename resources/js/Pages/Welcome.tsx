import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import InstitutionalHeader from '@/Components/InstitutionalHeader';
import AnimatedCounter from '@/Components/AnimatedCounter';
import { PageProps } from '@/Types';
import { 
    GraduationCap, 
    Building2, 
    MapPin, 
    FileCheck2, 
    ShieldCheck, 
    LogIn, 
    Laptop, LayoutDashboard, 
    ArrowLeft,
    CheckCircle2,
    QrCode,
    BarChart3,
    Video,
    Award,
    Play,
    Sparkles,
    Check
} from 'lucide-react';

export default function Welcome({
    auth,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white" dir="rtl">
            <Head title="المنظومة الوطنية لمتابعة متربصي دولة النيجر — وزارة التكوين والتعليم المهنيين" />

            {/* Official Institutional Header with Live Clock & Logo */}
            <InstitutionalHeader />

            <main className="flex-1">
                {/* Hero Section with Generated Institutional Backdrop & Chrome Video */}
                <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-zinc-200/80 dark:border-white/10">
                    {/* Background Generated Institutional Command Center Image with Chrome Glass Overlay */}
                    <div className="absolute inset-0 -z-10 overflow-hidden">
                        <img 
                            src="/images/hero-bg.jpg" 
                            alt="قاعة العمليات والرقمنة المركزية لوزارة التكوين المهني" 
                            className="w-full h-full object-cover object-center filter blur-xs scale-105 opacity-25 dark:opacity-20 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/80 to-slate-50 dark:from-[#0F0B1A]/95 dark:via-[#171226]/90 dark:to-[#0F0B1A]" />
                        {/* Chrome Ambient Light Orbs */}
                        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
                        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-purple-700/15 rounded-full blur-3xl pointer-events-none" />
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                            
                            {/* Right Column: Hero Content & CTAs (7 cols) */}
                            <div className="lg:col-span-7 text-right flex flex-col items-start">
                                
                                {/* Chrome Pill Badge */}
                                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/70 dark:bg-white/5 border border-white/40 dark:border-white/10 shadow-lg shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl mb-6">
                                    <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" />
                                    <span className="text-xs sm:text-sm font-black text-brand-900 dark:text-brand-200">
                                        الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين
                                    </span>
                                </div>

                                {/* Main Headline */}
                                <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-[1.25] sm:leading-[1.2]">
                                    المنظومة الرقمية الوطنية لمتابعة وتقييم متربصي{' '}
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-purple-500 to-brand-400 dark:from-brand-400 dark:via-purple-300 dark:to-brand-200 underline decoration-brand-500/30 decoration-wavy decoration-2">
                                        دولة النيجر
                                    </span>{' '}
                                    الشقيقة
                                </h1>

                                {/* Subtitle */}
                                <p className="mt-5 text-sm sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal max-w-2xl">
                                    منصة سيادية موحدة لأتمتة تسجيل المتربصين النيجيريين بالجزائر، المصادقة القانونية الإلزامية للمؤسسات التكوينية، توليد بطاقات التسجيل الرسمية برمز QR، وإجراء الاختبارات التقييمية الإلكترونية المؤتمتة.
                                </p>

                                {/* Action Buttons */}
                                <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto">
                                    {auth && auth.user ? (
                                        <Link
                                            href="/dashboard"
                                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-black text-sm sm:text-base shadow-xl shadow-brand-600/30 hover:shadow-brand-600/50 hover:-translate-y-0.5 transition-all duration-200"
                                        >
                                            <LayoutDashboard className="w-5 h-5" />
                                            <span>لوحة القيادة ({auth.user.name})</span>
                                            <ArrowLeft className="w-4 h-4" />
                                        </Link>
                                    ) : (
                                        <Link
                                            href="/login"
                                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 via-purple-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-black text-sm sm:text-base shadow-xl shadow-brand-600/30 hover:shadow-brand-600/50 hover:-translate-y-0.5 transition-all duration-200"
                                        >
                                            <LogIn className="w-5 h-5" />
                                            <span>تسجيل الدخول للمنظومة</span>
                                            <ArrowLeft className="w-4 h-4" />
                                        </Link>
                                    )}

                                    <a
                                        href="#minister-video"
                                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 text-zinc-800 dark:text-white font-bold text-sm sm:text-base border border-white/60 dark:border-white/15 shadow-lg shadow-brand-950/5 backdrop-blur-xl transition-all duration-200"
                                    >
                                        <Play className="w-4 h-4 text-brand-600 dark:text-brand-400 fill-brand-600 dark:fill-brand-400" />
                                        <span>مشاهدة كلمة السيدة الوزيرة</span>
                                    </a>
                                </div>

                                {/* Chrome Trust Badges */}
                                <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-white/10 flex flex-wrap items-center gap-4 sm:gap-6 text-xs font-bold text-zinc-600 dark:text-zinc-300">
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                            <Check className="w-3 h-3 stroke-[3]" />
                                        </div>
                                        <span>مصادقة رسمية موثقة</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                            <Check className="w-3 h-3 stroke-[3]" />
                                        </div>
                                        <span>عزل أمني للبيانات</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-5 h-5 rounded-full bg-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                            <Check className="w-3 h-3 stroke-[3]" />
                                        </div>
                                        <span>رمز استجابة QR فوري</span>
                                    </div>
                                </div>
                            </div>

                            {/* Left Column: Chrome Glass Minister Video Player (5 cols) */}
                            <div id="minister-video" className="lg:col-span-5 flex flex-col items-center">
                                <div className="w-full relative group">
                                    
                                    {/* Chrome Gloss Bezel */}
                                    <div className="relative rounded-3xl p-2.5 sm:p-3 bg-gradient-to-b from-white/90 via-white/50 to-white/30 dark:from-white/20 dark:via-white/5 dark:to-white/5 border border-white/60 dark:border-white/20 shadow-2xl shadow-brand-950/20 backdrop-blur-2xl">
                                        
                                        {/* Video Top Bar Badge */}
                                        <div className="flex items-center justify-between px-3 py-2 mb-2 bg-brand-950/80 dark:bg-black/50 rounded-2xl text-white text-xs border border-white/10 backdrop-blur-md">
                                            <div className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block" />
                                                <span className="font-extrabold text-[11px] sm:text-xs text-brand-200">
                                                    كلمة السيدة وزيرة التكوين والتعليم المهنيين
                                                </span>
                                            </div>
                                            <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline">دورة 2025 / 2026</span>
                                        </div>

                                        {/* 16:9 Responsive Video Container */}
                                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-black shadow-inner border border-white/10">
                                            <iframe
                                                src="https://www.youtube.com/embed/OPcOsILLigk?rel=0&modestbranding=1"
                                                title="كلمة السيدة نسيمة أرحاب وزيرة التكوين والتعليم المهنيين"
                                                className="w-full h-full object-cover"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                allowFullScreen
                                            />
                                        </div>

                                        {/* Video Caption & Source */}
                                        <div className="mt-3 px-3 py-2 rounded-xl bg-white/60 dark:bg-white/5 border border-white/40 dark:border-white/10 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-300">
                                            <span className="font-bold text-[11px] sm:text-xs">
                                                السيدة نسيمة أرحاب — وزيرة القطاع
                                            </span>
                                            <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold">
                                                القناة الرسمية للوزارة
                                            </span>
                                        </div>
                                    </div>

                                    {/* Floating Metallic Glow Badge */}
                                    <div className="absolute -bottom-4 -right-4 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 dark:bg-[#171226]/90 border border-brand-500/30 text-brand-700 dark:text-brand-300 text-xs font-bold shadow-xl backdrop-blur-md">
                                        <Award className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                        <span>برنامج التعاون الجزائري النيجيري</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Animated Dynamic Counters Section (User: counter) */}
                <section id="stats-counter" className="py-16 bg-white/60 dark:bg-[#171226]/60 border-b border-zinc-200/80 dark:border-white/10 backdrop-blur-md relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <span className="text-xs font-black text-brand-600 dark:text-brand-400 tracking-wider uppercase px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
                                مؤشرات التغطية والجاهزية الوطنية
                            </span>
                            <h2 className="mt-3 text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white">
                                إحصائيات المنظومة الحية بالجزائر
                            </h2>
                            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                                أرقام متجددة ومربوطة مباشرة بقواعد بيانات مديريات التكوين المهني عبر الوطن
                            </p>
                        </div>

                        {/* Chrome Counter Cards Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            
                            {/* Stat 1: 58 Wilayas */}
                            <div className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={58} duration={1500} />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">ولاية عبر الوطن</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">مديريات التكوين والتعليم المهنيين</div>
                            </div>

                            {/* Stat 2: 2,046 Establishments */}
                            <div className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={2046} duration={2000} prefix="+" />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">مؤسسة ومعهد تكويني</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">مربوطة بالنظام المركزي والمحلي</div>
                            </div>

                            {/* Stat 3: 100% Certified */}
                            <div className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <QrCode className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={100} duration={1600} suffix="%" />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">مصادقة وتوثيق قانوني</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">وصل رسمي برمز استجابة QR</div>
                            </div>

                            {/* Stat 4: Automated Evaluation */}
                            <div className="group p-6 rounded-3xl bg-white/80 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                                    <Laptop className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-5xl font-black text-brand-950 dark:text-white">
                                    <AnimatedCounter end={15} duration={1200} prefix="+" suffix=" تخصص" />
                                </div>
                                <div className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-2 font-black">امتحانات تقييمية مؤتمتة</div>
                                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">تصحيح آلي فوري وإصدار كشوف النقاط</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section with Chrome Styling */}
                <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-xs font-black text-brand-600 dark:text-brand-400 tracking-wider uppercase px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
                            خدمات ومزايا المنظومة
                        </span>
                        <h2 className="mt-3 text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white">
                            أركان التحول الرقمي للتكوين والتعليم المهنيين
                        </h2>
                        <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                            بنية تحتية رقمية متكاملة مصممة وفق المعايير المؤسسية لتسهيل إجراءات التسجيل والمتابعة
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Feature 1 */}
                        <div className="group p-7 rounded-3xl bg-white/90 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <FileCheck2 className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    استمارة التسجيل والمصادقة
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    إدخال بيانات المتربص، التخصص، ورقم الجواز مع اشتراط التعهد القانوني للمؤسسة التكوينية وإرفاق الوثائق الرسمية في تخزين مشفر ومحمي.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>تحقق ديناميكي للمؤسسات</span>
                            </div>
                        </div>

                        {/* Feature 2 */}
                        <div className="group p-7 rounded-3xl bg-white/90 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <QrCode className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    بطاقة التسجيل والرمز QR
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    توليد وصل تسجيل رسمي يتضمن ختم الوزارة والرمز الشريطي QR Code القابل للمسح والطباعة لتسهيل المعاملات الإدارية للمتربص.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>قابلية الطباعة الفورية</span>
                            </div>
                        </div>

                        {/* Feature 3 */}
                        <div className="group p-7 rounded-3xl bg-white/90 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <Laptop className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    فضاء الامتحانات الإلكترونية
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    فضاء خاص بالمتربص لإجراء الامتحانات التقييمية الإلكترونية مع توقيت مضبوط آلياً وتصحيح فوري يحفظ مباشرة في سجله الأكاديمي.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>تصحيح فوري وكشف نقاط</span>
                            </div>
                        </div>

                        {/* Feature 4 */}
                        <div className="group p-7 rounded-3xl bg-white/90 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <BarChart3 className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    لوحة القيادة والتحليلات
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    مؤشرات إحصائية تفاعلية، نسب توزيع المتربصين حسب الولايات، التخصصات، والجنس، مع أدوات متقدمة لتوليد التقارير الوزارية.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>إحصائيات ولائية ومركزية</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Institutional CTA Banner with Chrome Sheen */}
                <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-brand-900 to-purple-950 p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-white/20">
                        <div className="relative z-10 max-w-2xl text-right">
                            <span className="text-xs font-bold text-brand-300 px-3 py-1 rounded-full bg-white/10 border border-white/10">
                                بوابة الدخول الرسمية
                            </span>
                            <h2 className="mt-3 text-2xl sm:text-4xl font-black leading-tight">
                                هل أنت مدير مؤسسة أو متربص مسجل؟
                            </h2>
                            <p className="mt-3 text-sm sm:text-base text-brand-100/90 leading-relaxed font-normal">
                                ادخل الآن عبر بوابة تسجيل الدخول الموحدة للوصول إلى استمارات التسجيل، لوحات القيادة الإحصائية، وفضاء الامتحانات الإلكترونية.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl bg-white hover:bg-brand-50 text-brand-950 font-black text-sm shadow-xl transition-all hover:scale-105"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span>الدخول إلى الحساب</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Official Footer */}
            <footer className="bg-white/80 dark:bg-[#171226]/80 border-t border-zinc-200/80 dark:border-white/10 py-10 text-zinc-600 dark:text-zinc-400 text-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-zinc-100 dark:border-white/10">
                        <div className="text-right">
                            <h4 className="font-extrabold text-zinc-900 dark:text-white text-sm">
                                الجمهورية الجزائرية الديمقراطية الشعبية
                            </h4>
                            <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                                وزارة التكوين والتعليم المهنيين — برنامج التعاون والشراكة مع جمهورية النيجر
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-bold text-zinc-500">
                            <Link href="/login" className="hover:text-brand-600">تسجيل الدخول</Link>
                            <span>•</span>
                            <a href="#minister-video" className="hover:text-brand-600">كلمة الوزيرة</a>
                            <span>•</span>
                            <a href="#stats-counter" className="hover:text-brand-600">المؤشرات الحية</a>
                            <span>•</span>
                            <a href="#features" className="hover:text-brand-600">الخدمات</a>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-zinc-400">
                        <p>
                            جميع الحقوق محفوظة © {new Date().getFullYear()} — المنظومة الوطنية الموحدة لتسيير ومتابعة المتربصين الدوليين
                        </p>
                        <p>
                            تطوير وتشغيل رقمي وفق أعلى معايير الحوكمة السيادية والأمن السيبراني
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
