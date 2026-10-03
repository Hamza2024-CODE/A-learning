import React from 'react';
import { Head, Link } from '@inertiajs/react';
import InstitutionalHeader from '@/Components/InstitutionalHeader';
import { PageProps } from '@/Types';
import { 
    GraduationCap, 
    Building2, 
    MapPin, 
    FileCheck2, 
    ShieldCheck, 
    LogIn, 
    Laptop, 
    ArrowLeft,
    CheckCircle2,
    QrCode,
    BarChart3,
    Clock,
    Award,
    ExternalLink
} from 'lucide-react';

export default function Welcome({
    auth,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-zinc-100 flex flex-col font-sans transition-colors duration-300 selection:bg-brand-500 selection:text-white" dir="rtl">
            <Head title="المنظومة الوطنية لمتابعة متربصي دولة النيجر — وزارة التكوين والتعليم المهنيين" />

            {/* Official Institutional Header with Live Clock & Logo */}
            <InstitutionalHeader />

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-32">
                    {/* Background Ambient Glows */}
                    <div className="absolute top-0 right-1/4 -z-10 w-96 h-96 bg-brand-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
                    <div className="absolute top-1/3 left-1/4 -z-10 w-80 h-80 bg-brand-700/10 rounded-full blur-3xl pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                        <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
                            
                            {/* Institutional Pill Badge */}
                            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-brand-50 dark:bg-brand-950/70 border border-brand-200 dark:border-brand-800/80 text-brand-700 dark:text-brand-300 text-xs sm:text-sm font-bold mb-8 shadow-xs">
                                <ShieldCheck className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                <span>البوابة الرقمية الموحدة — وزارة التكوين والتعليم المهنيين</span>
                            </div>

                            {/* Headline */}
                            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-zinc-900 dark:text-white tracking-tight leading-[1.25] sm:leading-[1.2]">
                                منظومة رقمنة متابعة المتربصين القادمين من{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-purple-400 dark:from-brand-400 dark:via-purple-300 dark:to-brand-200">
                                    دولة النيجر
                                </span>{' '}
                                الشقيقة
                            </h1>

                            {/* Subtitle */}
                            <p className="mt-6 text-base sm:text-xl text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal max-w-3xl mx-auto">
                                منصة مؤسسية وطنية مؤتمتة لإدارة ومتابعة المتربصين، المصادقة الرسمية على استمارات التسجيل، وتوليد بطاقات المتابعة برمز QR، مع فضاء متكامل لإجراء الامتحانات التقييمية إلكترونياً.
                            </p>

                            {/* Action Buttons */}
                            <div className="mt-10 flex flex-wrap justify-center items-center gap-4 sm:gap-6">
                                {auth && auth.user ? (
                                    <Link
                                        href="/dashboard"
                                        className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-brand-600/30 hover:shadow-brand-600/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                                    >
                                        <span>الانتقال إلى لوحة القيادة</span>
                                        <ArrowLeft className="w-5 h-5" />
                                    </Link>
                                ) : (
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-brand-600/30 hover:shadow-brand-600/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                                    >
                                        <LogIn className="w-5 h-5" />
                                        <span>تسجيل الدخول للمنظومة</span>
                                    </Link>
                                )}

                                <a
                                    href="#features"
                                    className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white dark:bg-[#171226] text-zinc-700 dark:text-zinc-200 hover:text-brand-600 dark:hover:text-brand-400 font-bold text-sm sm:text-base border border-zinc-200 dark:border-[#2D2247] shadow-sm hover:border-brand-300 dark:hover:border-brand-700 transition-all duration-200"
                                >
                                    <span>استكشاف خدمات المنصة</span>
                                </a>
                            </div>

                            {/* Trust Pill */}
                            <div className="mt-12 flex items-center justify-center gap-6 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                    <span>مصادقة رسمية موثقة</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                    <span>عزل أمني للبيانات</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <CheckCircle2 className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                                    <span>تغطية وطنية 100%</span>
                                </div>
                            </div>
                        </div>

                        {/* Interactive Hero Card */}
                        <div className="mt-16 max-w-5xl mx-auto rounded-3xl bg-gradient-to-b from-white/90 to-white/60 dark:from-[#171226]/90 dark:to-[#171226]/50 p-6 sm:p-8 border border-zinc-200/80 dark:border-[#2D2247] shadow-2xl shadow-brand-950/5 dark:shadow-black/60 backdrop-blur-xl animate-fade-in-up">
                            <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-zinc-100 dark:border-[#2D2247]">
                                <div className="flex items-center gap-4 text-right">
                                    <div className="w-12 h-12 rounded-2xl bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 flex items-center justify-center font-bold">
                                        <Award className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">
                                            النظام الوطني الموحد للتكوين والتعليم المهنيين
                                        </h3>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                            المنصة التشغيلية المعتمدة رسمياً لمتابعة المتربصين الدوليين
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-xs font-bold text-brand-700 dark:text-brand-300">
                                        <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                                        الخادم متصل ونشط
                                    </span>
                                </div>
                            </div>

                            {/* 3 Quick highlights */}
                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="p-4 rounded-2xl bg-zinc-50/80 dark:bg-[#0F0B1A]/60 border border-zinc-200/60 dark:border-[#2D2247]/60">
                                    <div className="text-xs text-zinc-500 dark:text-zinc-400 font-bold mb-1">تسجيل مركزي موحد</div>
                                    <div className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">تحقق آلي من جواز السفر والبيانات</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-zinc-50/80 dark:bg-[#0F0B1A]/60 border border-zinc-200/60 dark:border-[#2D2247]/60">
                                    <div className="text-xs text-zinc-500 dark:text-zinc-400 font-bold mb-1">وصل التسجيل الرسمي</div>
                                    <div className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">رمز استجابة سريعة QR قابل للطباعة</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-zinc-50/80 dark:bg-[#0F0B1A]/60 border border-zinc-200/60 dark:border-[#2D2247]/60">
                                    <div className="text-xs text-zinc-500 dark:text-zinc-400 font-bold mb-1">تقييم إلكتروني فوري</div>
                                    <div className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">اختبارات إلكترونية مؤتمتة ومضبوطة</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Key Statistics Section */}
                <section id="stats" className="py-16 bg-white dark:bg-[#171226]/60 border-y border-zinc-200/80 dark:border-[#2D2247]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <h2 className="text-xs font-bold text-brand-600 dark:text-brand-400 tracking-wider uppercase">
                                مؤشرات التغطية والجاهزية
                            </h2>
                            <p className="mt-2 text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white">
                                منصة متكاملة تغطي كافة التراب الوطني
                            </p>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {/* Stat 1 */}
                            <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-[#0F0B1A] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs text-center hover:border-brand-500/50 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white font-mono">58</div>
                                <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-bold">ولاية عبر الوطن</div>
                                <div className="text-[11px] text-zinc-400 mt-1">مديريات التكوين والتعليم المهنيين</div>
                            </div>

                            {/* Stat 2 */}
                            <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-[#0F0B1A] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs text-center hover:border-brand-500/50 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3">
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white font-mono">+2,046</div>
                                <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-bold">مؤسسة ومعهد تكويني</div>
                                <div className="text-[11px] text-zinc-400 mt-1">مدرجة ومربوطة بالنظام المركزي</div>
                            </div>

                            {/* Stat 3 */}
                            <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-[#0F0B1A] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs text-center hover:border-brand-500/50 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3">
                                    <QrCode className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white font-mono">100%</div>
                                <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-bold">توثيق ومصادقة رسمية</div>
                                <div className="text-[11px] text-zinc-400 mt-1">رمز استجابة سريعة للتحقق الفوري</div>
                            </div>

                            {/* Stat 4 */}
                            <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-[#0F0B1A] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs text-center hover:border-brand-500/50 transition-all duration-300">
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3">
                                    <Laptop className="w-6 h-6" />
                                </div>
                                <div className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white font-mono">فوري</div>
                                <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-bold">اختبارات تقييمية مؤتمتة</div>
                                <div className="text-[11px] text-zinc-400 mt-1">تصحيح آلي وتوليد كشف النقاط</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-xs font-bold text-brand-600 dark:text-brand-400 tracking-wider uppercase">
                            خدمات ومزايا المنصة
                        </span>
                        <h2 className="mt-2 text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white">
                            ركائز التحول الرقمي للتكوين والتعليم المهنيين
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                            حل شامل مصمم بدقة وفق المعايير المؤسسية لتسهيل إجراءات التسجيل والمتابعة
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Feature 1 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs hover:border-brand-500 hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <FileCheck2 className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    استمارة التسجيل والمصادقة
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    إدخال بيانات المتربص، التخصص، ورقم الجواز مع اشتراط التعهد القانوني للمؤسسة التكوينية وإرفاق الوثائق الرسمية في تخزين آمن ومحمي.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-[#2D2247] text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>تحقق ديناميكي للمؤسسات</span>
                            </div>
                        </div>

                        {/* Feature 2 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs hover:border-brand-500 hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <QrCode className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    بطاقة التسجيل والرمز QR
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    توليد وصل تسجيل رسمي يتضمن ختم الوزارة والرمز الشريطي QR Code القابل للمسح والطباعة لتسهيل المعاملات الإدارية للمتربص.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-[#2D2247] text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>قابلية الطباعة المباشرة</span>
                            </div>
                        </div>

                        {/* Feature 3 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs hover:border-brand-500 hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <Laptop className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    منصة الامتحانات الإلكترونية
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    فضاء خاص بالمتربص لإجراء الامتحانات التقييمية الإلكترونية مع توقيت مضبوط آلياً وتصحيح فوري يحفظ مباشرة في سجله الأكاديمي.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-[#2D2247] text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>تصحيح فوري وكشف نقاط</span>
                            </div>
                        </div>

                        {/* Feature 4 */}
                        <div className="group p-7 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs hover:border-brand-500 hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                    <BarChart3 className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                                    لوحة القيادة والتحليلات
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    مؤشرات إحصائية تفاعلية، نسب توزيع المتربصين حسب الولايات، التخصصات، والجنس، مع أدوات متقدمة لتوليد التقارير الوزارية.
                                </p>
                            </div>
                            <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-[#2D2247] text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                                <span>إحصائيات ولائية ومركزية</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Workflow Section */}
                <section className="py-20 bg-brand-950/20 dark:bg-[#171226]/40 border-t border-zinc-200/80 dark:border-[#2D2247]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <span className="text-xs font-bold text-brand-600 dark:text-brand-400 tracking-wider uppercase">
                                مسار التسجيل والمتابعة
                            </span>
                            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white">
                                3 خطوات بسيطة ومؤتمتة
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="relative p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs">
                                <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black flex items-center justify-center mb-4">
                                    1
                                </div>
                                <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">
                                    إدخال البيانات والمصادقة
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    تقوم المؤسسة التكوينية بتسجيل بيانات المتربص وتخصصه، وإرفاق وثيقة الجواز والصورة، مع تفعيل زر المصادقة الرسمي.
                                </p>
                            </div>

                            <div className="relative p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs">
                                <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black flex items-center justify-center mb-4">
                                    2
                                </div>
                                <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">
                                    توليد الحساب والوصل
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    يتم تلقائياً إنشاء حساب مستخدم للمتربص برقم جوازه، وتوليد بطاقة التسجيل الرسمية المزودة برمز QR الفوري.
                                </p>
                            </div>

                            <div className="relative p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs">
                                <div className="w-10 h-10 rounded-xl bg-brand-600 text-white font-black flex items-center justify-center mb-4">
                                    3
                                </div>
                                <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2">
                                    التقييم والمتابعة المركزية
                                </h3>
                                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    يخضع المتربص للاختبارات التقييمية في فضاء مخصص، وتتم متابعة مساره من قبل المديرية الولائية والإدارة المركزية بالوزارة.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Institutional CTA Banner */}
                <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="rounded-3xl bg-gradient-to-r from-brand-900 via-brand-800 to-brand-950 p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl border border-brand-700/50">
                        <div className="relative z-10 max-w-2xl text-right">
                            <span className="text-xs font-bold text-brand-300">وزارة التكوين والتعليم المهنيين</span>
                            <h2 className="mt-2 text-2xl sm:text-4xl font-black leading-tight">
                                هل أنت مدير مؤسسة أو متربص مسجل؟
                            </h2>
                            <p className="mt-3 text-sm sm:text-base text-brand-100/90 leading-relaxed font-normal">
                                ادخل الآن عبر بوابة تسجيل الدخول الموحدة للوصول إلى استمارات التسجيل، لوحات القيادة الإحصائية، وفضاء الامتحانات الإلكترونية.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white hover:bg-brand-50 text-brand-900 font-extrabold text-sm shadow-lg transition-all"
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
            <footer className="bg-white dark:bg-[#171226] border-t border-zinc-200/80 dark:border-[#2D2247] py-12 text-zinc-600 dark:text-zinc-400 text-xs">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-zinc-100 dark:border-[#2D2247]">
                        <div className="text-right">
                            <h4 className="font-bold text-zinc-900 dark:text-zinc-100 text-sm">
                                الجمهورية الجزائرية الديمقراطية الشعبية
                            </h4>
                            <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-1">
                                وزارة التكوين والتعليم المهنيين — برنامج التعاون والشراكة مع جمهورية النيجر
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-semibold text-zinc-500">
                            <Link href="/login" className="hover:text-brand-600">تسجيل الدخول</Link>
                            <span>•</span>
                            <a href="#features" className="hover:text-brand-600">الخدمات</a>
                            <span>•</span>
                            <a href="#stats" className="hover:text-brand-600">المؤشرات</a>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-zinc-400">
                        <p>
                            جميع الحقوق محفوظة © {new Date().getFullYear()} — المنظومة الوطنية الموحدة لتسيير ومتابعة المتربصين الدوليين
                        </p>
                        <p>
                            تطوير وتشغيل رقمي وفق معايير الحوكمة والأمن السيبراني
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
