import { Head, Link } from '@inertiajs/react';
import InstitutionalLogo from '@/Components/InstitutionalLogo';
import { PageProps } from '@/Types';
import { 
    GraduationCap, 
    Building2, 
    MapPin, 
    FileCheck2, 
    ShieldCheck, 
    LogIn, 
    Laptop, 
    Sparkles,
    ArrowLeft
} from 'lucide-react';

export default function Welcome({
    auth,
}: PageProps<{ laravelVersion: string; phpVersion: string }>) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans">
            <Head title="المنصة الوطنية لمتابعة متربصي دولة النيجر — التكوين المهني" />

            {/* Official Top Bar */}
            <div className="bg-emerald-900 text-emerald-100 text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-emerald-950/40">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 text-[11px]">
                    <span className="font-medium">الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين</span>
                    <span className="font-semibold text-emerald-300">برنامج التعاون الجزائري — النيجيري في التكوين المهني</span>
                </div>
            </div>

            {/* Navigation */}
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
                    <InstitutionalLogo className="w-12 h-12" />

                    <div className="flex items-center gap-3">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition"
                            >
                                <span>لوحة القيادة</span>
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                        ) : (
                            <Link
                                href={route('login')}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition"
                            >
                                <LogIn className="w-4 h-4" />
                                <span>تسجيل الدخول للمنصة</span>
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="flex-1">
                <section className="relative overflow-hidden py-16 sm:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="text-center max-w-3xl mx-auto">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold mb-6">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>البوابة الرقمية الموحدة للتسجيل والمتابعة والتقييم</span>
                            </div>

                            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight sm:leading-tight">
                                منظومة رقمنة متابعة المتربصين القادمين من <span className="text-emerald-600 dark:text-emerald-400">دولة النيجر</span> الشقيقة
                            </h1>

                            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                منصة مؤسسية وطنية تتيح تسجيل المتربصين النيجيريين بمؤسسات التكوين والتعليم المهنيين بالجزائر، والمصادقة على ملفاتهم، وتوليد استمارات التسجيل الرسمية، وإجراء الاختبارات التقييمية الإلكترونية.
                            </p>

                            <div className="mt-8 flex flex-wrap justify-center gap-4">
                                <Link
                                    href={route('login')}
                                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/25 transition"
                                >
                                    <LogIn className="w-4 h-4" />
                                    <span>فضاء المؤسسات والمتربصين</span>
                                </Link>
                            </div>
                        </div>

                        {/* Fast Metrics Strip */}
                        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm text-center">
                                <Building2 className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                                <div className="text-2xl font-black text-slate-900 dark:text-white">+2,000</div>
                                <div className="text-xs text-slate-500 mt-1 font-semibold">مؤسسة ومعهد تكويني</div>
                            </div>

                            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm text-center">
                                <MapPin className="w-6 h-6 text-sky-600 mx-auto mb-2" />
                                <div className="text-2xl font-black text-slate-900 dark:text-white">58</div>
                                <div className="text-xs text-slate-500 mt-1 font-semibold">ولاية عبر الوطن</div>
                            </div>

                            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm text-center">
                                <FileCheck2 className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                                <div className="text-2xl font-black text-slate-900 dark:text-white">100%</div>
                                <div className="text-xs text-slate-500 mt-1 font-semibold">مصادقة واستمارة رقمية</div>
                            </div>

                            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm text-center">
                                <Laptop className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                                <div className="text-2xl font-black text-slate-900 dark:text-white">فوري</div>
                                <div className="text-xs text-slate-500 mt-1 font-semibold">اختبارات إلكترونية مؤتمتة</div>
                            </div>
                        </div>

                        {/* Pillars / Features */}
                        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                            <div className="p-6 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm">
                                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mb-4">
                                    <FileCheck2 className="w-5 h-5" />
                                </div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">استمارة تسجيل رسمية</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    تسجيل دقيق لكافة بيانات المتربص، التخصص، الجواز، والولاية، مع اشتراط المصادقة القانونية الإلزامية وتوليد بطاقة التسجيل بصيغة PDF.
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm">
                                <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 flex items-center justify-center mb-4">
                                    <Laptop className="w-5 h-5" />
                                </div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">فضاء الاختبارات الإلكترونية</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    إجراء المتربص للاختبارات التقييمية أونلاين في بيئة مؤمنة ومضبوطة بالوقت مع تصحيح آلي فوري يرفع النتائج للإدارة المركزية.
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm">
                                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center mb-4">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">رقابة ولائية ومركزية</h3>
                                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                    لوحات قيادة إحصائية مخصصة لمديريات التكوين (DFEP) والإدارة المركزية بالوزارة مع رسوم بيانية لنسب الذكور والإناث والتخصصات.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
                    <p className="font-bold text-slate-700 dark:text-slate-300">
                        الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين
                    </p>
                    <p className="text-slate-400 text-[11px]">
                        جميع الحقوق محفوظة © {new Date().getFullYear()} — نظام التسيير والمتابعة لبرنامج التعاون المشترك
                    </p>
                </div>
            </footer>
        </div>
    );
}
