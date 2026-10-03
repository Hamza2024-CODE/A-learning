import React from 'react';
import { Head, Link } from '@inertiajs/react';
import InstitutionalHeader from '@/Components/InstitutionalHeader';
import AnimatedCounter from '@/Components/AnimatedCounter';
import SmoothScroll from '@/Components/SmoothScroll';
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
    ShieldCheck,
    Lock,
    Server,
    Phone,
    Mail,
    Globe2,
    ChevronLeft,
    CheckCircle2
} from 'lucide-react';

export default function Welcome({
    auth,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    return (
        <SmoothScroll>
            <div className="min-h-screen bg-slate-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white w-full max-w-full overflow-x-hidden" dir="rtl">
            <Head title="المنظومة الوطنية لمتابعة متربصي دولة النيجر — وزارة التكوين والتعليم المهنيين" />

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
                            alt="خلفية المنظومة" 
                            className="absolute inset-0 w-full h-full object-cover filter blur-[1px] opacity-40 scale-105"
                        />

                        {/* YouTube Background Video with 16:9 Aspect Math safely centered */}
                        <div className="absolute inset-0 w-full h-full overflow-hidden flex items-center justify-center">
                            <iframe
                                src="https://www.youtube-nocookie.com/embed/OPcOsILLigk?autoplay=1&mute=1&controls=0&loop=1&playlist=OPcOsILLigk&playsinline=1&rel=0&showinfo=0&modestbranding=1"
                                title="فيديو الافتتاح — كلمة السيدة الوزيرة"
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
                    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-right text-white">
                        <div className="max-w-xl lg:max-w-2xl text-right w-full">
                            
                            {/* Institutional Tag */}
                            <div className="mb-3">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold bg-white/10 border border-white/15 text-purple-200 backdrop-blur-md">
                                    الجمهورية الجزائرية الديمقراطية الشعبية
                                </span>
                            </div>

                            {/* Responsive Headline */}
                            <h1 className="text-xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-relaxed sm:leading-tight drop-shadow-2xl break-words">
                                المنظومة الرقمية الوطنية لمتابعة وتقييم متربصي{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-purple-200 to-white">
                                    دولة النيجر
                                </span>{' '}
                                الشقيقة
                            </h1>

                            {/* Subtitle Description */}
                            <p className="mt-3 sm:mt-4 text-xs sm:text-sm lg:text-base text-zinc-200/90 leading-relaxed font-normal drop-shadow-md break-words">
                                البوابة السيادية المعتمدة رسمياً لتسجيل المتربصين، المصادقة القانونية الإلزامية للمؤسسات التكوينية، وتوليد بطاقات المتابعة برمز QR، مع فضاء متكامل للاختبارات التقييمية الإلكترونية المؤتمتة.
                            </p>

                            {/* Action Buttons: Responsive Stack on Mobile, Row on Desktop */}
                            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                                {auth && auth.user ? (
                                    <Link
                                        href="/dashboard"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-600/40 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                                    >
                                        <LayoutDashboard className="w-4 h-4" />
                                        <span>لوحة القيادة ({auth.user.name})</span>
                                    </Link>
                                ) : (
                                    <>
                                        <a
                                            href="#features"
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-600/40 hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                                        >
                                            <Compass className="w-4 h-4" />
                                            <span>استكشاف الخدمات</span>
                                        </a>

                                        <Link
                                            href="/login"
                                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-100 text-zinc-900 font-extrabold text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 w-full sm:w-auto text-center"
                                        >
                                            <LogIn className="w-4 h-4 text-brand-600" />
                                            <span>تسجيل الدخول للمنظومة</span>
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
                            
                            {/* Stat 1: 58 Wilayas */}
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-100">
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
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-200">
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
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-300">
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
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300 scroll-reveal-scale delay-400">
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

                {/* Features Section */}
                <section id="features" className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full max-w-full overflow-hidden">
                    <div className="text-center max-w-2xl mx-auto mb-16 scroll-reveal">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-100">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-200">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-300">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between scroll-reveal delay-400">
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

                {/* Institutional CTA Banner */}
                <section id="about" className="py-10 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-reveal-scale w-full max-w-full overflow-hidden">
                    <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-brand-950 via-brand-900 to-purple-950 p-6 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-white/20">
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

            {/* Ultra-Luxurious Sovereign Institutional Footer */}
            <footer className="relative bg-[#090611] text-zinc-300 overflow-hidden border-t border-purple-500/20 pt-10 sm:pt-16 pb-6 sm:pb-8 w-full max-w-full">
                {/* Background Image with Layered Royal Gradient */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                    <img 
                        src="/images/footer-bg.jpg" 
                        alt="خلفية المنظومة" 
                        className="w-full h-full object-cover object-center filter blur-[0.6px] opacity-25 scale-105"
                    />
                    {/* Deep multi-stop gradient ensuring 100% legibility */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0F0B1A]/95 via-[#0E0A19]/90 to-[#06040A]/98" />
                    {/* Atmospheric Glow Highlights */}
                    <div className="absolute -top-32 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-32 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
                </div>

                {/* Top Subtle Neon Edge */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    {/* Top Row: Institutional Multi-column Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/10">
                        {/* Col 1: Ministry Emblem & Institutional Statement (5 cols) */}
                        <div className="lg:col-span-5 space-y-4 scroll-reveal delay-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-2xl shadow-xl shadow-purple-950/40 border border-white/20">
                                    <img 
                                        src="/images/ministry-logo.png" 
                                        alt="شعار وزارة التكوين والتعليم المهنيين" 
                                        className="h-12 w-auto object-contain"
                                    />
                                </div>
                                <div>
                                    <span className="text-[10px] font-bold text-brand-300 tracking-wider block">
                                        الجمهورية الجزائرية الديمقراطية الشعبية
                                    </span>
                                    <h3 className="text-base font-black text-white leading-tight mt-0.5">
                                        وزارة التكوين والتعليم المهنيين
                                    </h3>
                                    <p className="text-xs text-purple-200/70 font-medium">
                                        برنامج الشراكة والتعاون الإفريقي — جمهورية النيجر
                                    </p>
                                </div>
                            </div>
                            
                            <p className="text-xs text-zinc-300 leading-relaxed font-normal">
                                المنظومة الرقمية الوطنية الموحدة لإدارة ومتابعة وتقييم المسار التكويني للمتربصين الدوليين من دولة النيجر الشقيقة، بإشراف وتأطير قطاع التكوين المهني الجزائري في إطار معايير الجودة والسيادة الرقمية.
                            </p>

                            <div className="flex flex-wrap gap-2 pt-2">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-purple-950/70 text-purple-200 border border-purple-500/30 backdrop-blur-md">
                                    <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                                    منصة سيادية معتمدة ومؤمنة
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-brand-950/70 text-brand-200 border border-brand-500/30 backdrop-blur-md">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                    متابعة مستمرة لـ 58 ولاية
                                </span>
                            </div>
                        </div>

                        {/* Col 2: Fast Navigation (2 cols) */}
                        <div className="lg:col-span-2 space-y-3 scroll-reveal delay-200">
                            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
                                روابط المنظومة
                            </h4>
                            <ul className="space-y-2 text-xs">
                                <li>
                                    <Link href="/login" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronLeft className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>بوابة تسجيل الدخول</span>
                                    </Link>
                                </li>
                                <li>
                                    <a href="#stats-counter" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronLeft className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>المؤشرات والإحصائيات</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="#features" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronLeft className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>الخدمات والمسارات</span>
                                    </a>
                                </li>
                                <li>
                                    <Link href="/login" className="text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 group">
                                        <ChevronLeft className="w-3.5 h-3.5 text-brand-400 group-hover:-translate-x-1 transition-transform" />
                                        <span>فضاء الامتحانات والتقييم</span>
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Col 3: Official Institutional Contact (2 cols) */}
                        <div className="lg:col-span-2 space-y-3 scroll-reveal delay-300">
                            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
                                التواصل الرسمي
                            </h4>
                            <ul className="space-y-2.5 text-xs text-zinc-300">
                                <li className="flex items-start gap-2">
                                    <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                                    <span>الجزائر العاصمة، حي بن عكنون</span>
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
                                    <span>بوابة الجمهورية الرسمية</span>
                                </li>
                            </ul>
                        </div>

                        {/* Col 4: Sovereignty & Cybersecurity Trust Badges (3 cols) */}
                        <div className="lg:col-span-3 space-y-3 scroll-reveal delay-400">
                            <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
                                السيادة والأمن السيبراني
                            </h4>
                            <div className="space-y-2 text-xs">
                                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5 backdrop-blur-sm">
                                    <Server className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-white font-bold text-[11px]">استضافة سحابية وطنية 100%</p>
                                        <p className="text-zinc-400 text-[10px] leading-tight">خوادم ومراكز بيانات مركزية داخل التراب الجزائري</p>
                                    </div>
                                </div>
                                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-start gap-2.5 backdrop-blur-sm">
                                    <Lock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-white font-bold text-[11px]">تشفير معطيات عالي الحماية</p>
                                        <p className="text-zinc-400 text-[10px] leading-tight">حماية تامة للمعطيات الشخصية وفق التشريعات الوطنية</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Sub-ribbon */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400 pt-2">
                        <div className="flex items-center gap-2 text-center md:text-right">
                            <p className="text-[11px]">
                                جميع الحقوق محفوظة © {new Date().getFullYear()} — الجمهورية الجزائرية الديمقراطية الشعبية | وزارة التكوين والتعليم المهنيين
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-[11px] text-zinc-400">
                            <span className="hover:text-purple-300 transition-colors cursor-pointer">سياسة الخصوصية</span>
                            <span>•</span>
                            <span className="hover:text-purple-300 transition-colors cursor-pointer">ميثاق الأمان الرقمي</span>
                            <span>•</span>
                            <span className="hover:text-purple-300 transition-colors cursor-pointer">الحوكمة والشفافية</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
        </SmoothScroll>
    );
}
