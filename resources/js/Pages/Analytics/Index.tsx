import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import { Head, Link } from '@inertiajs/react';
import { 
    BarChart3, 
    PieChart, 
    TrendingUp, 
    Sparkles, 
    GraduationCap, 
    Building2, 
    MapPin, 
    Users, 
    Award, 
    CheckCircle2, 
    XCircle, 
    Printer, 
    FileSpreadsheet, 
    FileText, 
    ArrowUpRight, 
    Layers, 
    Compass, 
    ShieldCheck, 
    Activity, 
    Percent, 
    Target, 
    Lightbulb, 
    Calendar,
    ChevronRight,
    ArrowRight
} from 'lucide-react';

interface WilayaStat {
    id: number;
    name: string;
    name_fr?: string;
    code?: string;
    count: number;
    percentage: number;
}

interface SpecialtyStat {
    id: number;
    name: string;
    name_fr?: string;
    code?: string;
    count: number;
    percentage: number;
}

interface DistributionItem {
    label?: string;
    label_fr?: string;
    status?: string;
    count: number;
    percentage: number;
    color: string;
}

interface CohortForecast {
    period: string;
    period_code: string;
    current_intake: number;
    projected_intake: number;
    projected_graduates: number;
    capacity_rate: number;
    status: string;
}

interface SectorReadiness {
    sector: string;
    count?: number;
    rate: number;
    growth: string;
    color: string;
}

interface Recommendation {
    title: string;
    badge: string;
    badge_color: string;
    description: string;
    impact: string;
}

interface Props {
    metrics: {
        totalTrainees: number;
        certifiedCount: number;
        pendingCount: number;
        certifiedRate?: number;
        pendingRate?: number;
        maleCount: number;
        femaleCount: number;
        malePercentage: number;
        femalePercentage: number;
        totalAttempts: number;
        passedAttempts: number;
        failedAttempts: number;
        passRate: number;
        averageScore: number;
        activeWilayasCount: number;
        activeInstitutionsCount: number;
        totalSpecialtiesCount: number;
    };
    byWilaya: WilayaStat[];
    bySpecialty: SpecialtyStat[];
    scoreDistribution: DistributionItem[];
    statusDistribution: DistributionItem[];
    foresight: {
        forecastCohorts: CohortForecast[];
        sectorReadiness: SectorReadiness[];
        indices: {
            projectedGraduationRate: number;
            nationalCapacityIndex: number;
            geographicBalanceIndex: number;
            laborMarketAlignmentScore: number;
        };
        recommendations: Recommendation[];
    };
}

/**
 * Reusable Modern SVG Relative Donut Chart Component
 */
function DonutChart({
    data,
    size = 180,
    strokeWidth = 24,
    centerValue,
    centerLabel
}: {
    data: { label: string; percentage: number; color: string; count?: number }[];
    size?: number;
    strokeWidth?: number;
    centerValue: string;
    centerLabel: string;
}) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    let accumulatedOffset = 0;

    return (
        <div className="flex flex-col items-center justify-center relative">
            <div className="relative" style={{ width: size, height: size }}>
                <svg width={size} height={size} className="transform -rotate-90">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="currentColor"
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        className="text-zinc-100 dark:text-white/5"
                    />
                    {data.map((item, idx) => {
                        const dashLength = (item.percentage / 100) * circumference;
                        const dashOffset = accumulatedOffset;
                        accumulatedOffset += dashLength;

                        if (item.percentage <= 0) return null;

                        return (
                            <circle
                                key={idx}
                                cx={size / 2}
                                cy={size / 2}
                                r={radius}
                                stroke={item.color}
                                strokeWidth={strokeWidth}
                                strokeDasharray={`${dashLength} ${circumference - dashLength}`}
                                strokeDashoffset={-dashOffset}
                                fill="transparent"
                                strokeLinecap="round"
                                className="transition-all duration-700 ease-out hover:opacity-80"
                            />
                        );
                    })}
                </svg>

                {/* Central Stats Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none p-2">
                    <span className="text-xl sm:text-2xl font-black font-mono tracking-tight text-zinc-900 dark:text-white leading-none">
                        {centerValue}
                    </span>
                    <span className="text-[10px] font-bold text-zinc-400 mt-1 leading-tight">
                        {centerLabel}
                    </span>
                </div>
            </div>

            {/* Interactive Legend Below */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs">
                {data.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 font-bold">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="text-zinc-600 dark:text-zinc-300 text-[11px]">{item.label}:</span>
                        <span className="font-mono text-zinc-900 dark:text-white font-extrabold text-[11px]">
                            %{item.percentage} {item.count !== undefined && <span className="text-zinc-400 font-normal">({item.count})</span>}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function AnalyticsIndex({
    metrics,
    byWilaya = [],
    bySpecialty = [],
    scoreDistribution = [],
    statusDistribution = [],
    foresight
}: Props) {
    const { isFr, isRtl, l, t, locale } = useLanguage();
    const [activeSection, setActiveSection] = useState<'all' | 'charts' | 'foresight'>('all');

    const maxWilaya = Math.max(...byWilaya.map((w) => w.count), 1);
    const maxSpecialty = Math.max(...bySpecialty.map((s) => s.count), 1);

    const handlePrintReport = () => {
        window.print();
    };

    return (
        <AuthenticatedLayout>
            <Head title="لوحة التحليلات والإحصائيات والاستشراف الاستراتيجي" />

            <div className="space-y-8 print:p-0">
                
                {/* 1. Header Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up print:bg-white print:text-zinc-900 print:border-none print:shadow-none">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-purple-200 backdrop-blur-md">
                                    <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                    <span>{isFr ? "Observatoire National des Statistiques & Veille" : "المرصد الوطني للإحصائيات البيداغوجية والذكاء الاستشرافي 2026 - 2028"}</span>
                                </div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 backdrop-blur-md">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <span>{isFr ? "Indicateurs 100% synchronisés avec la base de données" : "جميع المؤشرات والتحليلات مستخرجة 100% من قاعدة البيانات"}</span>
                                </div>
                            </div>
                            <h1 className="text-xl sm:text-3xl font-black tracking-tight leading-snug">
                                {isFr ? "Analyses Statistiques & Prospective Stratégique" : "التحليلات الإحصائية والاستشراف الاستراتيجي"}
                            </h1>
                            <p className="text-xs sm:text-sm text-purple-200/80 max-w-2xl leading-relaxed">
                                {isFr ? "Tableau de bord affichant les indicateurs de performance, graphiques sectoriels et prévisions d'accueil des stagiaires du Niger." : "لوحة قياس شاملة تعرض مؤشرات الأداء، الرسوم البيانية بالأعمدة والدوائر النسبية، وتوقعات استيعاب الأفواج التكوينية لمتدربي دولة النيجر الشقيقة بالجزائر."}
                            </p>
                        </div>

                        {/* Top Action & View Switcher Buttons */}
                        <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                            {/* Annual Report Diplomatic Link */}
                            <Link
                                href={route('reports.annual')}
                                className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-500 hover:bg-brand-400 active:bg-brand-600 text-white rounded-2xl text-xs font-black border border-white/25 shadow-lg shadow-purple-950/40 transition-all hover:scale-102"
                            >
                                <FileText className="w-4 h-4 text-amber-300" />
                                <span>{isFr ? "Rapport Annuel Officiel (Diplomatique)" : "التقرير السنوي الرسمي (Diplomatique)"}</span>
                            </Link>

                            {/* Excel Exports */}
                            <a
                                href={route('reports.export.trainees')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 rounded-2xl text-xs font-black backdrop-blur-md border border-emerald-400/30 transition shadow-sm"
                                title="تصدير سجل المتربصين إكسل"
                            >
                                <FileSpreadsheet className="w-4 h-4 text-emerald-300" />
                                <span>{isFr ? "Excel Stagiaires" : "إكسل المتربصين"}</span>
                            </a>

                            <a
                                href={route('reports.export.exams')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 rounded-2xl text-xs font-black backdrop-blur-md border border-blue-400/30 transition shadow-sm"
                                title="تصدير كشف نتائج الامتحانات إكسل"
                            >
                                <FileSpreadsheet className="w-4 h-4 text-blue-300" />
                                <span>{isFr ? "Excel Résultats" : "إكسل النتائج"}</span>
                            </a>

                            <a
                                href={route('reports.export.wilayas')}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 rounded-2xl text-xs font-black backdrop-blur-md border border-purple-400/30 transition shadow-sm"
                                title="تصدير إحصائيات الولايات إكسل"
                            >
                                <FileSpreadsheet className="w-4 h-4 text-purple-300" />
                                <span>{isFr ? "Excel Wilayas" : "إكسل الولايات"}</span>
                            </a>

                            <button
                                type="button"
                                onClick={handlePrintReport}
                                className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-white/15 hover:bg-white/25 active:bg-white/30 text-white rounded-2xl text-xs font-black backdrop-blur-md border border-white/25 transition-all shadow-md hover:scale-102"
                            >
                                <Printer className="w-4 h-4 text-purple-200" />
                                <span>{isFr ? "Imprimer" : "طباعة"}</span>
                            </button>
                        </div>
                    </div>

                    {/* Section Switcher Tabs */}
                    <div className="flex items-center gap-2 mt-6 pt-5 border-t border-white/10 print:hidden">
                        {[
                            { key: 'all', label: isFr ? 'Tous les Indicateurs' : 'كافة المؤشرات والتحليلات' },
                            { key: 'charts', label: isFr ? 'Graphiques & Diagrammes' : 'الأعمدة والدوائر النسبية' },
                            { key: 'foresight', label: isFr ? 'Prospective 2027-2028' : 'الاستشراف والتوقعات 2027-2028' },
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setActiveSection(tab.key as any)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                                    activeSection === tab.key
                                        ? 'bg-white text-brand-950 font-black shadow-md'
                                        : 'text-purple-200/80 hover:text-white hover:bg-white/10'
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 2. Key Metrics Cards (البطاقات الإحصائية الذكية) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Card 1: Total Trainees */}
                    <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:shadow-md transition flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-zinc-400">إجمالي المتربصين</span>
                            <div className="w-10 h-10 rounded-2xl bg-brand-50 dark:bg-purple-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Users className="w-5 h-5" />
                            </div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white font-mono">
                                {metrics.totalTrainees}
                            </div>
                            <div className="flex items-center gap-1.5 mt-2 text-[11px] font-bold text-emerald-600">
                                <TrendingUp className="w-3.5 h-3.5" />
                                <span>{metrics.activeWilayasCount} ولايات نشطة و {metrics.activeInstitutionsCount} مؤسسات تكوينية</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Certified & Verified Rate */}
                    <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:shadow-md transition flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-emerald-600">المصادقة والتأشير</span>
                            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono">
                                %{metrics.certifiedRate ?? (metrics.totalTrainees > 0 ? Math.round((metrics.certifiedCount / metrics.totalTrainees) * 100) : 0)}
                            </div>
                            <div className="text-[11px] text-zinc-400 mt-2 font-semibold">
                                {metrics.certifiedCount} ملف معتمد ({metrics.pendingCount} قيد التدقيق)
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Exam Pass Rate */}
                    <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:shadow-md transition flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-amber-600">نسبة نجاح الامتحانات</span>
                            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                                <Award className="w-5 h-5" />
                            </div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-amber-600 font-mono">
                                %{metrics.passRate}
                            </div>
                            <div className="text-[11px] text-zinc-400 mt-2 font-semibold">
                                {metrics.passedAttempts} ناجح من {metrics.totalAttempts} محاولات ({metrics.failedAttempts} إعادة)
                            </div>
                        </div>
                    </div>

                    {/* Card 4: Average Score */}
                    <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:shadow-md transition flex flex-col justify-between">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-brand-600 dark:text-brand-400">متوسط العلامات</span>
                            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Activity className="w-5 h-5" />
                            </div>
                        </div>
                        <div>
                            <div className="text-2xl sm:text-3xl font-black text-brand-600 dark:text-brand-400 font-mono">
                                {metrics.averageScore} <span className="text-sm text-zinc-400 font-normal">/ 20</span>
                            </div>
                            <div className="text-[11px] text-zinc-400 mt-2 font-semibold">
                                {metrics.averageScore >= 15 ? 'تقييم عام: امتياز' : (metrics.averageScore >= 12 ? 'تقييم عام: جيد جداً' : (metrics.averageScore >= 10 ? 'تقييم عام: مقبول' : 'يحتاج دعم واستدراك'))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Section: الدوائر النسبية (Relative Circles & Donut Charts) */}
                {(activeSection === 'all' || activeSection === 'charts') && (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                <PieChart className="w-5 h-5 text-brand-600" />
                                <span>الدوائر النسبية والتحليل التناسبي للمنظومة</span>
                            </h2>
                            <span className="text-xs text-zinc-400">توزيع النسب المئوية الدقيقة</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Donut 1: Gender Demographic */}
                            <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs flex flex-col items-center justify-between">
                                <div className="w-full text-center pb-3 border-b border-zinc-100 dark:border-white/5 mb-4">
                                    <h3 className="text-xs font-black text-zinc-800 dark:text-zinc-200">
                                        التوزيع الديموغرافي النسبي حسب الجنس
                                    </h3>
                                    <p className="text-[10px] text-zinc-400 mt-0.5">نسبة تمثيل الذكور والإناث في البرنامج</p>
                                </div>

                                <DonutChart
                                    size={180}
                                    strokeWidth={22}
                                    centerValue={`${metrics.totalTrainees}`}
                                    centerLabel="إجمالي المتربصين"
                                    data={[
                                        { label: 'ذكور', percentage: metrics.malePercentage || 100, color: '#8b5cf6', count: metrics.maleCount },
                                        { label: 'إناث', percentage: metrics.femalePercentage || 0, color: '#ec4899', count: metrics.femaleCount },
                                    ]}
                                />
                            </div>

                            {/* Donut 2: Exam Pass vs Fail */}
                            <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs flex flex-col items-center justify-between">
                                <div className="w-full text-center pb-3 border-b border-zinc-100 dark:border-white/5 mb-4">
                                    <h3 className="text-xs font-black text-zinc-800 dark:text-zinc-200">
                                        الدائرة النسبية لنتائج الامتحانات
                                    </h3>
                                    <p className="text-[10px] text-zinc-400 mt-0.5">معدل النجاح مقابل المحاولات التي تتطلب إعادة</p>
                                </div>

                                <DonutChart
                                    size={180}
                                    strokeWidth={22}
                                    centerValue={`%${metrics.passRate}`}
                                    centerLabel="نسبة النجاح"
                                    data={[
                                        { label: 'ناجح ومصادق', percentage: metrics.passRate || 100, color: '#10b981', count: metrics.passedAttempts },
                                        { label: 'يتطلب إعادة', percentage: metrics.passRate > 0 ? (100 - metrics.passRate) : 0, color: '#f43f5e', count: metrics.failedAttempts },
                                    ]}
                                />
                            </div>

                            {/* Donut 3: Certification & File Status */}
                            <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs flex flex-col items-center justify-between">
                                <div className="w-full text-center pb-3 border-b border-zinc-100 dark:border-white/5 mb-4">
                                    <h3 className="text-xs font-black text-zinc-800 dark:text-zinc-200">
                                        الدائرة النسبية للمصادقة الرقمية
                                    </h3>
                                    <p className="text-[10px] text-zinc-400 mt-0.5">الملفات المعتمدة رقمياً بالختم الرسمي</p>
                                </div>

                                <DonutChart
                                    size={180}
                                    strokeWidth={22}
                                    centerValue={`%${metrics.totalTrainees > 0 ? Math.round((metrics.certifiedCount / metrics.totalTrainees) * 100) : 100}`}
                                    centerLabel="ملفات معتمدة"
                                    data={statusDistribution.map(s => ({
                                        label: s.label || s.status || '',
                                        percentage: s.percentage,
                                        color: s.color,
                                        count: s.count
                                    }))}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* 4. Section: مخططات الأعمدة (Column & Bar Charts) */}
                {(activeSection === 'all' || activeSection === 'charts') && (
                    <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                        <div className="flex items-center justify-between">
                            <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                <BarChart3 className="w-5 h-5 text-brand-600" />
                                <span>مخططات الأعمدة وتوزيع الأداء الإقليمي والبيداغوجي</span>
                            </h2>
                            <span className="text-xs text-zinc-400">مقارنة المؤشرات والكميات</span>
                        </div>

                        {/* Top: 2-column layout (Wilayas Vertical Columns + Score Brackets Columns) */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            
                            {/* Column Chart 1: Trainees per Wilaya (Vertical Columns) */}
                            <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs space-y-6">
                                <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                                    <div>
                                        <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-brand-600" />
                                            <span>مخطط الأعمدة: توزيع المتربصين حسب الولايات</span>
                                        </h3>
                                        <p className="text-[11px] text-zinc-400 mt-0.5">كثافة استيعاب المعاهد والمراكز التكوينية عبر الولايات</p>
                                    </div>
                                    <span className="text-xs font-mono font-bold text-brand-600 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-800/40">
                                        {byWilaya.length} ولايات حاضنة
                                    </span>
                                </div>

                                {/* Vertical Column Bars Canvas */}
                                <div className="pt-6 pb-2">
                                    <div className="h-56 flex items-end justify-around gap-2 sm:gap-6 border-b-2 border-zinc-200 dark:border-white/10 px-2">
                                        {byWilaya.map((w, idx) => {
                                            const heightPct = Math.max(Math.round((w.count / maxWilaya) * 100), 12);

                                            return (
                                                <div key={w.id} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                                                    {/* Count tooltip on hover */}
                                                    <span className="text-[11px] font-black font-mono text-brand-600 dark:text-brand-400 group-hover:scale-110 transition">
                                                        {w.count}
                                                    </span>

                                                    {/* The Column Bar */}
                                                    <div className="w-full max-w-[48px] bg-zinc-100 dark:bg-white/5 rounded-t-xl overflow-hidden h-full flex items-end">
                                                        <div 
                                                            className="w-full bg-gradient-to-t from-brand-700 via-brand-600 to-purple-400 rounded-t-xl transition-all duration-700 ease-out group-hover:brightness-110 shadow-md shadow-brand-900/20"
                                                            style={{ height: `${heightPct}%` }}
                                                        />
                                                    </div>

                                                    {/* Label below axis */}
                                                    <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 truncate max-w-[70px] text-center mt-1">
                                                        {w.name}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Column Chart 2: Grade Brackets Distribution */}
                            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs space-y-6">
                                <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                                    <div>
                                        <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                            <Award className="w-4 h-4 text-amber-500" />
                                            <span>توزيع فئات العلامات والتحصيل</span>
                                        </h3>
                                        <p className="text-[11px] text-zinc-400 mt-0.5">توزيع علامات الامتحانات الإلكترونية</p>
                                    </div>
                                    <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                                        معدل: {metrics.averageScore}/20
                                    </span>
                                </div>

                                <div className="space-y-4 pt-2">
                                    {scoreDistribution.map((item, idx) => (
                                        <div key={idx} className="space-y-1.5">
                                            <div className="flex items-center justify-between text-xs font-bold">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-3 h-3 rounded-md shrink-0" style={{ backgroundColor: item.color }} />
                                                    <span className="text-zinc-800 dark:text-zinc-200">{item.label}</span>
                                                </div>
                                                <span className="font-mono text-zinc-900 dark:text-white font-extrabold">
                                                    %{item.percentage} <span className="text-zinc-400 font-normal">({item.count} محاولة)</span>
                                                </span>
                                            </div>

                                            <div className="w-full h-3 rounded-full bg-zinc-100 dark:bg-white/5 overflow-hidden">
                                                <div 
                                                    className="h-full rounded-full transition-all duration-700 ease-out"
                                                    style={{ 
                                                        width: `${Math.max(item.percentage, 4)}%`,
                                                        backgroundColor: item.color
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Horizontal Bar Chart: Trainees by Specialty */}
                        <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs space-y-5">
                            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                                <div>
                                    <h3 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                        <Building2 className="w-4 h-4 text-brand-600" />
                                        <span>مخطط الأشرطة: توزيع المتربصين حسب التخصصات التكوينية</span>
                                    </h3>
                                    <p className="text-[11px] text-zinc-400 mt-0.5">حجم الاستقطاب والمهارات التكوينية لكل شعبة معتمدة</p>
                                </div>
                                <span className="text-xs font-mono font-bold text-brand-600 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-800/40">
                                    {bySpecialty.length} تخصصات معتمدة
                                </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {bySpecialty.map((s) => {
                                    const pct = Math.max(Math.round((s.count / maxSpecialty) * 100), 8);

                                    return (
                                        <div key={s.id} className="p-3.5 rounded-2xl bg-zinc-50/70 dark:bg-white/5 border border-zinc-200/60 dark:border-white/5 space-y-2">
                                            <div className="flex items-center justify-between text-xs">
                                                <div className="font-bold text-zinc-900 dark:text-white truncate max-w-xs">
                                                    {s.name}
                                                </div>
                                                <span className="font-mono font-black text-brand-600 dark:text-brand-400 shrink-0">
                                                    {s.count} متربص
                                                </span>
                                            </div>

                                            <div className="w-full bg-zinc-200/70 dark:bg-white/10 h-2.5 rounded-full overflow-hidden">
                                                <div 
                                                    className="bg-gradient-to-r from-brand-600 to-indigo-500 h-full rounded-full transition-all duration-700 ease-out"
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>

                                            <div className="flex items-center justify-between text-[10px] text-zinc-400">
                                                <span className="font-mono">{s.code}</span>
                                                <span>%{s.percentage} من إجمالي المتدربين</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* 5. Section: التحليلات الاستشرافية والتوقعات 2027-2028 (Foresight & Predictive Analytics) */}
                {(activeSection === 'all' || activeSection === 'foresight') && (
                    <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                        <div className="flex items-center justify-between">
                            <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                <Compass className="w-5 h-5 text-indigo-500" />
                                <span>التحليلات الاستشرافية والنمذجة التنبؤية (Foresight 2027-2028)</span>
                            </h2>
                            <span className="text-xs text-zinc-400 font-mono">الخطة الاستراتيجية الجزائرية النيجرية</span>
                        </div>

                        {/* Foresight KPI Indices */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 shadow-xs">
                                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 block">
                                    توقع نسبة التخرج النهائي
                                </span>
                                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono mt-1">
                                    %{foresight.indices.projectedGraduationRate}
                                </div>
                                <span className="text-[10px] text-zinc-500 mt-1 block">
                                    بناءً على الأداء والتقييم السداسي
                                </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 to-indigo-500/5 border border-purple-500/20 shadow-xs">
                                <span className="text-[11px] font-bold text-brand-700 dark:text-brand-300 block">
                                    مؤشر الاستيعاب الوطني
                                </span>
                                <div className="text-2xl font-black text-brand-600 dark:text-brand-400 font-mono mt-1">
                                    %{foresight.indices.nationalCapacityIndex}
                                </div>
                                <span className="text-[10px] text-zinc-500 mt-1 block">
                                    استغلال المقاعد البيداغوجية المتوفرة
                                </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/5 border border-blue-500/20 shadow-xs">
                                <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 block">
                                    مؤشر التوازن الإقليمي
                                </span>
                                <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono mt-1">
                                    %{foresight.indices.geographicBalanceIndex}
                                </div>
                                <span className="text-[10px] text-zinc-500 mt-1 block">
                                    توزيع بين أقطاب الشمال والجنوب
                                </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20 shadow-xs">
                                <span className="text-[11px] font-bold text-amber-700 dark:text-amber-300 block">
                                    مواءمة سوق العمل الإفريقي
                                </span>
                                <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono mt-1">
                                    %{foresight.indices.laborMarketAlignmentScore}
                                </div>
                                <span className="text-[10px] text-zinc-500 mt-1 block">
                                    مطابقة المعايير التنموية المشتركة
                                </span>
                            </div>
                        </div>

                        {/* Cohort Multi-Year Projection Roadmap */}
                        <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs p-6 space-y-4">
                            <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-brand-600" />
                                        <span>خارطة التنبؤ الاستشرافي للأفواج التكوينية القادمة (2026 - 2028)</span>
                                    </h3>
                                    <p className="text-[11px] text-zinc-400 mt-0.5">
                                        تقدير الطاقة الاستيعابية، أعداد المتدربين المستهدفين، ومعدلات التخرج التقديرية
                                    </p>
                                </div>
                                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                                    نموذج استشرافي معتمد
                                </span>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-right text-xs">
                                    <thead className="bg-zinc-50/80 dark:bg-white/5 text-zinc-500 font-bold border-b border-zinc-100 dark:border-white/10">
                                        <tr>
                                            <th className="py-3 px-4">الفترة والرمز</th>
                                            <th className="py-3 px-4 text-center">المقاعد المستهدفة</th>
                                            <th className="py-3 px-4 text-center">الخريجون المتوقعون</th>
                                            <th className="py-3 px-4 text-center">نسبة الاستيعاب</th>
                                            <th className="py-3 px-4 text-center">الحالة الإدارية</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                                        {foresight.forecastCohorts.map((cohort, idx) => (
                                            <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition">
                                                <td className="py-3 px-4">
                                                    <div className="font-black text-zinc-900 dark:text-white">
                                                        {cohort.period}
                                                    </div>
                                                    <span className="text-[10px] font-mono text-brand-600 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded">
                                                        {cohort.period_code}
                                                    </span>
                                                </td>

                                                <td className="py-3 px-4 text-center font-mono font-bold text-zinc-800 dark:text-zinc-200">
                                                    {cohort.projected_intake} متربص
                                                </td>

                                                <td className="py-3 px-4 text-center font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                                    {cohort.projected_graduates} خريج
                                                </td>

                                                <td className="py-3 px-4 text-center">
                                                    <div className="inline-flex items-center gap-2">
                                                        <span className="font-mono font-bold text-[11px]">%{cohort.capacity_rate}</span>
                                                        <div className="w-16 h-1.5 rounded-full bg-zinc-200 dark:bg-white/10 overflow-hidden">
                                                            <div 
                                                                className="h-full bg-brand-600 rounded-full"
                                                                style={{ width: `${cohort.capacity_rate}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="py-3 px-4 text-center">
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-purple-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-purple-800/40">
                                                        {cohort.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Sectoral Readiness & Strategic Recommendations */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                            
                            {/* Left: Sectoral Capacity Utilization */}
                            <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs space-y-4">
                                <div className="pb-3 border-b border-zinc-100 dark:border-white/5">
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                        <Target className="w-4 h-4 text-brand-600" />
                                        <span>الجاهزية القطاعية ومعدل التوسع</span>
                                    </h3>
                                    <p className="text-[11px] text-zinc-400 mt-0.5">جاهزية الورشات والمخابر لاستيعاب الأفواج</p>
                                </div>

                                <div className="space-y-4">
                                    {foresight.sectorReadiness.map((sec, idx) => (
                                        <div key={idx} className="space-y-1.5 text-xs">
                                            <div className="flex items-center justify-between font-bold">
                                                <span className="text-zinc-800 dark:text-zinc-200">{sec.sector}</span>
                                                <div className="flex items-center gap-2">
                                                    {sec.count !== undefined && (
                                                        <span className="text-[10px] text-zinc-400 font-mono">
                                                            {sec.count} متربص
                                                        </span>
                                                    )}
                                                    <span className="font-mono text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded">
                                                        {sec.growth}
                                                    </span>
                                                    <span className="font-mono font-black text-zinc-900 dark:text-white">
                                                        %{sec.rate}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="w-full h-2.5 rounded-full bg-zinc-100 dark:bg-white/5 overflow-hidden">
                                                <div 
                                                    className="h-full rounded-full transition-all duration-700"
                                                    style={{ width: `${sec.rate}%`, backgroundColor: sec.color }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right: AI Strategic Recommendations */}
                            <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 shadow-xs space-y-4">
                                <div className="pb-3 border-b border-zinc-100 dark:border-white/5 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                            <Lightbulb className="w-4 h-4 text-amber-500" />
                                            <span>التوصيات الاستشرافية الاستراتيجية</span>
                                        </h3>
                                        <p className="text-[11px] text-zinc-400 mt-0.5">موجهات صنع القرار المستخلصة من التحليل البياني</p>
                                    </div>
                                    <span className="text-xs font-mono font-bold text-brand-700 dark:text-brand-300 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-800/40">
                                        {foresight.recommendations.length} موجهات مستنبطة آلياً
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    {foresight.recommendations.map((rec, idx) => (
                                        <div 
                                            key={idx}
                                            className="p-3.5 rounded-2xl bg-zinc-50/70 dark:bg-white/5 border border-zinc-200/70 dark:border-white/5 space-y-1.5 hover:border-brand-300 dark:hover:border-purple-800/60 transition"
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <h4 className="text-xs font-black text-zinc-900 dark:text-white flex items-center gap-1.5">
                                                    <span className="w-2 h-2 rounded-full bg-brand-600" />
                                                    {rec.title}
                                                </h4>
                                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-50 dark:bg-purple-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-purple-800/40">
                                                    {rec.badge}
                                                </span>
                                            </div>

                                            <p className="text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                                {rec.description}
                                            </p>

                                            <div className="pt-1 flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                                                <ChevronRight className="w-3 h-3 text-emerald-500" />
                                                <span>الأثر المتوقع: {rec.impact}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
