import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
import { Head, Link } from '@inertiajs/react';
import { 
    Printer, 
    Download, 
    FileSpreadsheet, 
    FileText, 
    ArrowRight, 
    Building2, 
    MapPin, 
    Users, 
    Award, 
    ShieldCheck, 
    CheckCircle2, 
    Globe, 
    Sparkles, 
    TrendingUp, 
    Calendar,
    ChevronLeft,
    Check
} from 'lucide-react';

interface WilayaRow {
    code: string;
    name_ar: string;
    name_fr: string;
    count: number;
    percentage: number;
}

interface SpecialtyRow {
    code: string;
    name_ar: string;
    name_fr: string;
    count: number;
    percentage: number;
}

interface Props {
    metrics: {
        totalTrainees: number;
        certifiedCount: number;
        pendingCount: number;
        certifiedRate: number;
        maleCount: number;
        femaleCount: number;
        malePercentage: number;
        femalePercentage: number;
        activeWilayasCount: number;
        activeInstitutionsCount: number;
        totalAttempts: number;
        passedAttempts: number;
        failedAttempts: number;
        passRate: number;
        averageScore: number;
    };
    wilayas: WilayaRow[];
    specialties: SpecialtyRow[];
    generatedAt: string;
    reportNumber: string;
}

export default function AnnualReport({
    metrics,
    wilayas,
    specialties,
    generatedAt,
    reportNumber,
}: Props) {
    const { isFr, isRtl, l } = useLanguage();
    const [lang, setLang] = useState<'ar' | 'fr'>('ar');

    const handlePrint = () => {
        window.print();
    };

    const isAr = lang === 'ar';

    return (
        <AuthenticatedLayout>
            <Head title={isAr ? "التقرير الإحصائي السنوي الرسمي — التعاون الجزائري النيجيري" : "Rapport Statistique Annuel Officiel — Coopération Algéro-Nigérienne"} />

            <div className="space-y-6 print:space-y-4 print:p-0" dir={isAr ? "rtl" : "ltr"}>
                
                {/* Top Action Bar (Hidden in Print) */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-[#151026] border border-zinc-200 dark:border-white/10 shadow-xs print:hidden">
                    <div className="flex items-center gap-3">
                        <Link 
                            href={route('analytics.index')} 
                            className="p-2 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5 transition flex items-center gap-1.5 text-xs font-bold"
                        >
                            <ArrowRight className="w-4 h-4 rtl:rotate-0 ltr:rotate-180" />
                            <span>{isAr ? "العودة للتحليلات" : "Retour à l'analytique"}</span>
                        </Link>
                        
                        <div className="h-6 w-px bg-zinc-200 dark:bg-white/10" />
                        
                        <div className="text-xs font-mono font-bold text-zinc-500">
                            {reportNumber}
                        </div>
                    </div>

                    {/* Action buttons & Language Switcher */}
                    <div className="flex flex-wrap items-center gap-2.5">
                        {/* Language Toggle */}
                        <div className="inline-flex rounded-xl bg-zinc-100 dark:bg-white/5 p-1 border border-zinc-200 dark:border-white/10 text-xs font-bold">
                            <button
                                type="button"
                                onClick={() => setLang('ar')}
                                className={`px-3 py-1 rounded-lg transition ${isAr ? 'bg-white dark:bg-brand-950 text-brand-700 dark:text-brand-300 shadow-xs font-black' : 'text-zinc-500 hover:text-zinc-900'}`}
                            >
                                العربية (DZ)
                            </button>
                            <button
                                type="button"
                                onClick={() => setLang('fr')}
                                className={`px-3 py-1 rounded-lg transition ${!isAr ? 'bg-white dark:bg-brand-950 text-brand-700 dark:text-brand-300 shadow-xs font-black' : 'text-zinc-500 hover:text-zinc-900'}`}
                            >
                                Français (NE)
                            </button>
                        </div>

                        {/* Export Dropdown / Buttons */}
                        <a
                            href={route('reports.export.trainees')}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40 hover:bg-emerald-100 transition shadow-2xs"
                        >
                            <FileSpreadsheet className="w-4 h-4" />
                            <span>{isAr ? "سجل المتدربين (Excel)" : "Stagiaires (Excel)"}</span>
                        </a>

                        <a
                            href={route('reports.export.exams')}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/40 hover:bg-blue-100 transition shadow-2xs"
                        >
                            <FileSpreadsheet className="w-4 h-4" />
                            <span>{isAr ? "النتائج (Excel)" : "Examens (Excel)"}</span>
                        </a>

                        <a
                            href={route('reports.export.wilayas')}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/40 hover:bg-purple-100 transition shadow-2xs"
                        >
                            <FileSpreadsheet className="w-4 h-4" />
                            <span>{isAr ? "الولايات (Excel)" : "Wilayas (Excel)"}</span>
                        </a>

                        {/* Print Button */}
                        <button
                            type="button"
                            onClick={handlePrint}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-600 to-indigo-700 text-white rounded-xl text-xs font-black shadow-md hover:scale-102 active:scale-98 transition"
                        >
                            <Printer className="w-4 h-4" />
                            <span>{isAr ? "طباعة التقرير الرسمي (PDF)" : "Imprimer le Rapport (PDF)"}</span>
                        </button>
                    </div>
                </div>

                {/* Printable Official Document Container */}
                <div className="bg-white text-zinc-900 rounded-3xl p-8 sm:p-12 border border-zinc-200/90 shadow-xl print:shadow-none print:border-none print:p-0 space-y-8">
                    
                    {/* 1. Official Republic & Bilateral Header */}
                    <div className="border-b-2 border-zinc-900/80 pb-6 space-y-4">
                        <div className="flex items-center justify-between gap-6">
                            {/* Algeria Header Side */}
                            <div className="text-right space-y-1 max-w-xs">
                                <p className="text-xs font-black text-zinc-950">
                                    {isFr ? "République Algérienne Démocratique et Populaire" : "الجمهورية الجزائرية الديمقراطية الشعبية"}
                                </p>
                                <p className="text-[11px] font-bold text-zinc-700">
                                    {isFr ? "Ministère de la Formation et de l'Enseignement Professionnels" : "وزارة التكوين والتعليم المهنيين"}
                                </p>
                                <p className="text-[10px] text-zinc-500 font-medium">
                                    الديوان المركزي للتعاون والشراكة الدولية
                                </p>
                            </div>

                            {/* Center Emblem / Seal */}
                            <div className="text-center flex flex-col items-center">
                                <div className="w-16 h-16 rounded-full border-2 border-brand-800 p-1 flex items-center justify-center bg-zinc-50 mb-1">
                                    <img 
                                        src="/images/ministry-logo-trimmed.png" 
                                        alt="Emblem" 
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <span className="text-[9px] font-black uppercase tracking-wider text-brand-900">
                                    COOPÉRATION BILATÉRALE
                                </span>
                            </div>

                            {/* Niger Header Side */}
                            <div className="text-left space-y-1 max-w-xs" dir="ltr">
                                <p className="text-xs font-black text-zinc-950">
                                    RÉPUBLIQUE DU NIGER
                                </p>
                                <p className="text-[11px] font-bold text-zinc-700">
                                    Ministère de la Formation Professionnelle
                                </p>
                                <p className="text-[10px] text-zinc-500 font-medium">
                                    Direction des Bourses & Stages Extérieurs
                                </p>
                            </div>
                        </div>

                        {/* Title Banner */}
                        <div className="text-center pt-4">
                            <span className="inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-zinc-100 text-zinc-700 border border-zinc-300 mb-2">
                                {isAr ? "وثيقة رسمية معتمدة • DOCUMENT OFFICIEL DU PROGRAMME" : "DOCUMENT OFFICIEL DU PROGRAMME • OFFICIAL RECORD"}
                            </span>
                            <h1 className="text-xl sm:text-2xl font-black text-zinc-900 tracking-tight leading-snug">
                                {isAr 
                                    ? "التقرير الإحصائي البيداغوجي السنوي العام — دفعة متدربي دولة النيجر الشقيقة"
                                    : "Rapport Statistique Pédagogique Annuel — Cohorte des Stagiaires du Niger"}
                            </h1>
                            <p className="text-xs text-zinc-500 mt-1">
                                {isAr 
                                    ? "الحصيلة الرقمية للأفواج التكوينية، نسب التحصيل في الامتحانات، والتوزيع الجغرافي والقطاعي عبر المعاهد الجزائرية"
                                    : "Bilan consolidé des cohortes, taux de réussite aux examens et répartition géographique et sectorielle"}
                            </p>
                        </div>

                        {/* Metadata Strip */}
                        <div className="flex flex-wrap items-center justify-between pt-2 text-[11px] font-mono text-zinc-600 border-t border-zinc-200">
                            <div>
                                <span>{isAr ? "رقم المرجع الوزاري: " : "Réf. Ministérielle : "}</span>
                                <strong className="text-zinc-900">{reportNumber}</strong>
                            </div>
                            <div>
                                <span>{isAr ? "تاريخ الإصدار: " : "Date d'émission : "}</span>
                                <strong className="text-zinc-900">{generatedAt}</strong>
                            </div>
                            <div>
                                <span>{isAr ? "المرصد الإحصائي: " : "Observatoire : "}</span>
                                <strong className="text-brand-700">MFEP-STAT-2026</strong>
                            </div>
                        </div>
                    </div>

                    {/* 2. Executive Key Metrics Grid */}
                    <div className="space-y-3">
                        <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2 border-b border-zinc-200 pb-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                            <span>{isAr ? "1. المؤشرات الإحصائية العامة للبرنامج" : "1. Indicateurs Statistiques Globaux"}</span>
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                                <span className="text-[10px] font-bold text-zinc-500 block uppercase">
                                    {isAr ? "إجمالي المتربصين" : "Total Stagiaires"}
                                </span>
                                <div className="text-2xl font-black font-mono text-zinc-900 mt-1">
                                    {metrics.totalTrainees}
                                </div>
                                <span className="text-[9.5px] text-zinc-500 mt-1 block">
                                    {isAr ? `${metrics.maleCount} ذكور (${metrics.malePercentage}%) • ${metrics.femaleCount} إناث (${metrics.femalePercentage}%)` : `${metrics.maleCount} H • ${metrics.femaleCount} F`}
                                </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                                <span className="text-[10px] font-bold text-zinc-500 block uppercase">
                                    {isAr ? "المصادقة الإدارية" : "Dossiers Certifiés"}
                                </span>
                                <div className="text-2xl font-black font-mono text-emerald-700 mt-1">
                                    %{metrics.certifiedRate}
                                </div>
                                <span className="text-[9.5px] text-zinc-500 mt-1 block">
                                    {isAr ? `${metrics.certifiedCount} ملف معتمد رسمي` : `${metrics.certifiedCount} dossiers validés`}
                                </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                                <span className="text-[10px] font-bold text-zinc-500 block uppercase">
                                    {isAr ? "نسبة نجاح الامتحانات" : "Taux de Réussite Examens"}
                                </span>
                                <div className="text-2xl font-black font-mono text-blue-700 mt-1">
                                    %{metrics.passRate}
                                </div>
                                <span className="text-[9.5px] text-zinc-500 mt-1 block">
                                    {isAr ? `${metrics.passedAttempts} ناجح من ${metrics.totalAttempts} محاولات` : `${metrics.passedAttempts} admis sur ${metrics.totalAttempts}`}
                                </span>
                            </div>

                            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                                <span className="text-[10px] font-bold text-zinc-500 block uppercase">
                                    {isAr ? "متوسط العلامات العام" : "Moyenne Générale"}
                                </span>
                                <div className="text-2xl font-black font-mono text-purple-700 mt-1">
                                    {metrics.averageScore} <span className="text-xs text-zinc-400 font-normal">/ 20</span>
                                </div>
                                <span className="text-[9.5px] text-zinc-500 mt-1 block">
                                    {isAr ? `${metrics.activeWilayasCount} ولايات • ${metrics.activeInstitutionsCount} مؤسسات` : `${metrics.activeWilayasCount} Wilayas`}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* 3. Geographic Allocation Table across Wilayas */}
                    <div className="space-y-3">
                        <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2 border-b border-zinc-200 pb-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                            <span>{isAr ? "2. التوزيع الجغرافي للمتربصين عبر الولايات الجزائرية" : "2. Répartition Géographique par Wilaya"}</span>
                        </h2>

                        <div className="overflow-x-auto">
                            <table className="w-full text-right text-xs border border-zinc-200 rounded-xl overflow-hidden">
                                <thead className="bg-zinc-100 text-zinc-700 font-bold border-b border-zinc-200">
                                    <tr>
                                        <th className="py-2.5 px-3">#</th>
                                        <th className="py-2.5 px-3">{isAr ? "الولاية الحاضنة" : "Wilaya d'Accueil"}</th>
                                        <th className="py-2.5 px-3 text-center">{isAr ? "التسمية الرسمية بالفرنسية" : "Dénomination Officielle"}</th>
                                        <th className="py-2.5 px-3 text-center">{isAr ? "عدد المتربصين" : "Effectif Stagiaires"}</th>
                                        <th className="py-2.5 px-3 text-center">{isAr ? "النسبة من الإجمالي" : "Pourcentage"}</th>
                                        <th className="py-2.5 px-3 text-center">{isAr ? "الرسم التوضيحي" : "Indicateur Graphique"}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-200">
                                    {wilayas.map((w, idx) => (
                                        <tr key={idx} className="hover:bg-zinc-50 transition">
                                            <td className="py-2 px-3 font-mono font-bold text-zinc-400">{w.code}</td>
                                            <td className="py-2 px-3 font-black text-zinc-900">{w.name_ar}</td>
                                            <td className="py-2 px-3 text-center font-mono text-zinc-600">{w.name_fr}</td>
                                            <td className="py-2 px-3 text-center font-mono font-bold text-zinc-900">{w.count}</td>
                                            <td className="py-2 px-3 text-center font-mono font-extrabold text-brand-700">%{w.percentage}</td>
                                            <td className="py-2 px-3 text-center">
                                                <div className="w-24 h-2 rounded-full bg-zinc-100 mx-auto overflow-hidden">
                                                    <div 
                                                        className="h-full bg-brand-600 rounded-full"
                                                        style={{ width: `${w.percentage}%` }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* 4. Technical Specialty Allocations Table */}
                    <div className="space-y-3">
                        <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2 border-b border-zinc-200 pb-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                            <span>{isAr ? "3. التوزيع حسب الشعب والتخصصات التقنية ذات الأولوية" : "3. Répartition par Spécialité et Filière"}</span>
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {specialties.filter(s => s.count > 0).map((s, idx) => (
                                <div key={idx} className="p-3 rounded-xl border border-zinc-200 bg-zinc-50/50 flex items-center justify-between gap-3 text-xs">
                                    <div className="space-y-0.5 min-w-0">
                                        <div className="font-bold text-zinc-900 truncate">{s.name_ar}</div>
                                        <div className="text-[10px] text-zinc-500 font-mono truncate">{s.name_fr}</div>
                                    </div>
                                    <div className="text-left font-mono shrink-0">
                                        <span className="font-black text-zinc-900 block">{s.count} {isAr ? "متربص" : "stagiaires"}</span>
                                        <span className="text-[10px] text-brand-600 font-bold block">%{s.percentage}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 5. International Standards & ISO Quality Assurance */}
                    <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-brand-700" />
                                <span className="font-black text-xs text-zinc-900 uppercase">
                                    {isAr ? "الاعتماد والجودة الدولية (ISO International Standards)" : "Assurance Qualité & Accréditation ISO"}
                                </span>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-brand-800 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
                                ISO 21001:2018 & ISO 9001:2015
                            </span>
                        </div>
                        <p className="text-[11px] text-zinc-600 leading-relaxed text-justify">
                            {isAr 
                                ? "تُشهد وزارة التكوين والتعليم المهنيين بالجمهورية الجزائرية الديمقراطية الشعبية أن كافة المسارات البيداغوجية والامتحانات المنفذة لفائدة متدربي جمهورية النيجر مطابقة لمعايير الجودة الدولية المعتمدة، مع تفعيل آليات الرقابة والمصادقة الرقمية بالرمز الثنائي QR والختم الإلكتروني الرسمي."
                                : "Le Ministère certifie la pleine conformité des programmes pédagogiques aux standards internationaux ISO, assurant la reconnaissance réciproque des diplômes et qualifications professionnelles."}
                        </p>
                    </div>

                    {/* 6. Signatures and Official Seals Area */}
                    <div className="pt-6 border-t-2 border-zinc-900/80 grid grid-cols-2 gap-8 text-center text-xs">
                        <div className="space-y-12">
                            <div>
                                <p className="font-black text-zinc-900">{isAr ? "تأشيرة مديرية التكوين والشراكة الدولية" : "Visa de la Direction du Partenariat"}</p>
                                <p className="text-[10px] text-zinc-500">{isAr ? "وزارة التكوين والتعليم المهنيين — الجزائر" : "MFEP — Alger"}</p>
                            </div>
                            <div className="inline-block border border-dashed border-zinc-300 rounded-xl px-8 py-4 text-zinc-400 italic text-[10px]">
                                {isAr ? "الختم والتأشيرة الرسمية المعتمدة" : "Cachet et Signature Officielle"}
                            </div>
                        </div>

                        <div className="space-y-12">
                            <div>
                                <p className="font-black text-zinc-900">{isAr ? "اعتماد ممثلية جمهورية النيجر الشقيقة" : "Visa de la Représentation du Niger"}</p>
                                <p className="text-[10px] text-zinc-500">{isAr ? "السفارة / الملحقية الثقافية والتكوينية" : "Ambassade / Mission Pédagogique"}</p>
                            </div>
                            <div className="inline-block border border-dashed border-zinc-300 rounded-xl px-8 py-4 text-zinc-400 italic text-[10px]">
                                {isAr ? "خاتم المصادقة الدبلوماسية الرسمية" : "Homologation Diplomatique"}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
