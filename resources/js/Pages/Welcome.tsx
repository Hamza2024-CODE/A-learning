import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import InstitutionalHeader from '@/Components/InstitutionalHeader';
import AnimatedCounter from '@/Components/AnimatedCounter';
import { PageProps } from '@/Types';
import { 
    Building2, 
    MapPin, 
    FileCheck2, 
    LogIn, 
    Laptop, 
    LayoutDashboard,
    ArrowLeft,
    QrCode,
    BarChart3,
    Award,
    Volume2,
    VolumeX,
    Play,
    Pause,
    Compass,
    Sparkles,
    ShieldCheck
} from 'lucide-react';

export default function Welcome({
    auth,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    const [isMuted, setIsMuted] = useState(true);
    const [isPlaying, setIsPlaying] = useState(true);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white" dir="rtl">
            <Head title="المنظومة الوطنية لمتابعة متربصي دولة النيجر — وزارة التكوين والتعليم المهنيين" />

            {/* WorldSkills Floating Pill Header */}
            <InstitutionalHeader />

            <main className="flex-1">
                {/* WorldSkills-Style Full Video Hero Section */}
                <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20">
                    
                    {/* Background Fullscreen Video Container */}
                    <div className="absolute inset-0 -z-10 w-full h-full overflow-hidden bg-black">
                        {/* Fallback generated background image */}
                        <img 
                            src="/images/hero-bg.jpg" 
                            alt="خلفية المنظومة" 
                            className="absolute inset-0 w-full h-full object-cover filter blur-[2px] opacity-40 scale-105"
                        />

                        {/* YouTube Background Video Player */}
                        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
                            <iframe
                                src={`https://www.youtube.com/embed/OPcOsILLigk?autoplay=1&mute=${isMuted ? '1' : '0'}&loop=1&playlist=OPcOsILLigk&controls=0&showinfo=0&rel=0&modestbranding=1&enablejsapi=1`}
                                title="فيديو الافتتاح — كلمة السيدة الوزيرة"
                                className="absolute top-1/2 left-1/2 w-[160vw] h-[160vh] -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover opacity-75"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            />
                        </div>

                        {/* WorldSkills-Style Dark Cinematic Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0B1A] via-black/60 to-black/45 backdrop-blur-[0.5px]" />
                        <div className="absolute inset-0 bg-radial from-brand-900/20 via-transparent to-black/60 pointer-events-none" />
                    </div>

                    {/* Hero Content Over Video (WorldSkills Typography & Action Layout) */}
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center text-white">
                        
                        {/* Glowing Accent Tagline (like Towards: Vocational Excel) */}
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/10 dark:bg-black/40 border border-white/20 backdrop-blur-md text-xs sm:text-sm font-black shadow-lg">
                            <span className="text-zinc-300">تحت الرعاية السامية لـ:</span>
                            <span className="text-brand-300 pe-1 font-extrabold border-e-2 border-brand-400 ps-1">
                                وزارة التكوين والتعليم المهنيين
                            </span>
                        </div>

                        {/* Monumental Headline */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.25] sm:leading-[1.18] drop-shadow-2xl max-w-4xl mx-auto">
                            المنظومة الرقمية الوطنية لمتابعة وتقييم متربصي{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-purple-200 to-white">
                                دولة النيجر
                            </span>{' '}
                            الشقيقة
                        </h1>

                        {/* Subtitle Description */}
                        <p className="mt-6 text-sm sm:text-lg text-zinc-200 leading-relaxed font-normal max-w-2xl mx-auto drop-shadow-md">
                            البوابة السيادية المعتمدة رسمياً لتسجيل المتربصين، المصادقة القانونية الإلزامية للمؤسسات التكوينية، وتوليد بطاقات المتابعة برمز QR، مع فضاء متكامل للاختبارات التقييمية المؤتمتة.
                        </p>

                        {/* Action Buttons Directly Over Video (WorldSkills Style) */}
                        <div className="mt-9 flex flex-wrap justify-center items-center gap-4">
                            {auth && auth.user ? (
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-black text-sm sm:text-base shadow-xl shadow-brand-600/40 hover:scale-105 active:scale-95 transition-all duration-200"
                                >
                                    <LayoutDashboard className="w-5 h-5" />
                                    <span>لوحة القيادة ({auth.user.name})</span>
                                </Link>
                            ) : (
                                <>
                                    <a
                                        href="#features"
                                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-black text-sm sm:text-base shadow-xl shadow-brand-600/40 hover:scale-105 active:scale-95 transition-all duration-200"
                                    >
                                        <Compass className="w-4 h-4" />
                                        <span>استكشاف الخدمات</span>
                                    </a>

                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-zinc-100 text-zinc-900 font-black text-sm sm:text-base shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
                                    >
                                        <LogIn className="w-4 h-4 text-brand-600" />
                                        <span>تسجيل الدخول للمنظومة</span>
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Audio / Video Controls Bar Over Video */}
                        <div className="mt-10 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/40 border border-white/20 backdrop-blur-md text-xs text-zinc-300">
                            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                            <span className="font-bold">كلمة السيدة الوزيرة نسيمة أرحاب</span>
                            <span className="text-zinc-500">|</span>
                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold transition-colors"
                            >
                                {isMuted ? (
                                    <>
                                        <VolumeX className="w-3.5 h-3.5" />
                                        <span>تشغيل الصوت</span>
                                    </>
                                ) : (
                                    <>
                                        <Volume2 className="w-3.5 h-3.5 text-brand-300" />
                                        <span>كتم الصوت</span>
                                    </>
                                )}
                            </button>
                        </div>

                    </div>

                    {/* WorldSkills Iconic Bottom Organic Wave Curve */}
                    <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none z-20 pointer-events-none">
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
                <section id="stats-counter" className="py-16 bg-slate-50 dark:bg-[#0F0B1A] border-b border-zinc-200/80 dark:border-white/10 relative">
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
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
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
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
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
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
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
                            <div className="group p-6 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl text-center hover:border-brand-500/60 hover:-translate-y-1 transition-all duration-300">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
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
                        <div className="group p-7 rounded-3xl bg-white dark:bg-white/5 border border-zinc-200/80 dark:border-white/10 shadow-xl shadow-brand-950/5 dark:shadow-black/40 backdrop-blur-xl hover:border-brand-500 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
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
