import React, { useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Badge from '@/Components/Badge';
import DashboardCalendar from '@/Components/DashboardCalendar';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { 
    Building2, 
    Users, 
    UserPlus, 
    ShieldCheck, 
    ArrowLeft, 
    Sparkles, 
    Award, 
    GraduationCap, 
    ExternalLink, 
    CheckCircle2, 
    MapPin, 
    Search
} from 'lucide-react';

interface Props {
    institution: {
        IDetablissement: number;
        Nom?: string;
        NomFr?: string;
        NomAr?: string;
        Code?: string;
        wilaya?: {
            IDWilayaa: number;
            Nom: string;
            Code: string;
        };
    } | null;
    stats: {
        traineesCount: number;
        certifiedCount?: number;
        maleCount?: number;
        femaleCount?: number;
    };
    recentTrainees?: Array<{
        id: number;
        first_name: string;
        last_name: string;
        passport_number: string;
        registration_code: string;
        gender: string;
        status: string;
        specialty?: { name_ar?: string };
    }>;
}

export default function InstitutionDashboard({ institution, stats, recentTrainees = [] }: Props) {
    const { isFr, isRtl } = useLanguage();
    const user = usePage<PageProps>().props.auth.user;
    const instName = institution ? (institution.NomAr || institution.NomFr || institution.Nom || 'المؤسسة التكوينية') : 'مؤسستك التكوينية';
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTrainees = recentTrainees.filter(trainee => {
        const full = `${trainee.first_name} ${trainee.last_name} ${trainee.registration_code} ${trainee.passport_number}`.toLowerCase();
        return full.includes(searchTerm.toLowerCase());
    });

    return (
        <AuthenticatedLayout>
            <Head title={isFr ? `Tableau de Bord — ${institution?.NomFr || instName}` : `لوحة قيادة ${instName} — المنظومة الوطنية`} />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Disera Top Royal Purple Gradient Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Tableau de Bord de l'Établissement (Administration)" : "لوحة قيادة المؤسسة التكوينية (Institution Admin)"}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                {isFr ? `Bienvenue, ${user.name} !` : `مرحباً بعودتك، ${user.name}!`}
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                فضاء إدارة ومتابعة متربصي دولة النيجر الشقيقة في: <strong className="font-bold text-white">{instName}</strong>. تسجيل الملفات وإصدار وصولات التسجيل بالباركود والـ QR.
                            </p>
                        </div>

                        {/* Quick CTA Actions */}
                        <div className="flex flex-wrap items-center gap-3">
                            <Link
                                href="/trainees/create"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-purple-50 text-brand-950 font-black text-xs shadow-lg transition-all hover:scale-105 active:scale-95"
                            >
                                <UserPlus className="w-4 h-4 text-brand-600" />
                                <span>{isFr ? "Nouvelle Inscription" : "تسجيل متربص جديد"}</span>
                            </Link>

                            <Link
                                href="/trainees"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-xs backdrop-blur-md transition-all hover:scale-105"
                            >
                                <Users className="w-4 h-4 text-purple-200" />
                                <span>{isFr ? "Registre des Stagiaires" : "سجل المتربصين الكامل"}</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* 2. Disera Metric Stat Cards (Real Database Values) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                    
                    {/* Stat 1: Total Trainees */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Stagiaires de l'Institut" : "متربصو المؤسسة"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Users className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.traineesCount}
                        </p>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold block mt-1">متربص مسجل بالمؤسسة</span>
                    </div>

                    {/* Stat 2: Certified Trainees */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Attestations Délivrées" : "الشهادات الممنوحة"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Award className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.certifiedCount ?? 0}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">شهادة تخرج رسمية</span>
                    </div>

                    {/* Stat 3: Male Trainees */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Hommes" : "الذكور"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Users className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.maleCount ?? 0}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">متربص ذكر</span>
                    </div>

                    {/* Stat 4: Female Trainees */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Femmes" : "الإناث"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Users className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.femaleCount ?? 0}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">متربصة أنثى</span>
                    </div>
                </div>

                {/* 3. Disera Main Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left/Main Column: 8 Columns */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* New Trainee Registration Banner */}
                        <div className="rounded-3xl bg-gradient-to-r from-purple-900 to-brand-900 p-6 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="space-y-1 text-right">
                                <div className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-200 bg-white/10 px-2.5 py-0.5 rounded-full">
                                    <Sparkles className="w-3 h-3 text-brand-300" />
                                    <span>تسجيل رسمي فوري</span>
                                </div>
                                <h3 className="text-base font-black">تسجيل متربص نيجيري جديد بالمؤسسة</h3>
                                <p className="text-xs text-purple-200/90">
                                    تعبئة بيانات جواز السفر، الصورة، التخصص وتوليد الوصل الرقمي مع رمز QR فور الحفظ.
                                </p>
                            </div>

                            <Link
                                href="/trainees/create"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-brand-950 hover:bg-purple-50 rounded-2xl text-xs font-black shadow-md hover:scale-105 active:scale-95 transition-all shrink-0"
                            >
                                <UserPlus className="w-4 h-4 text-brand-600" />
                                <span>فتح استمارة التسجيل</span>
                            </Link>
                        </div>

                        {/* Recent Trainees in this Institution */}
                        <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs overflow-hidden">
                            <div className="p-5 sm:p-6 border-b border-zinc-100 dark:border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                        <GraduationCap className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                            {isFr ? "Stagiaires de l'Institut" : "متربصو المؤسسة"} المسجلون
                                        </h3>
                                        <p className="text-[11px] text-zinc-400">بيانات حقيقية مسترجعة من قاعدة البيانات</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder="بحث في المتربصين..."
                                            className="w-44 ps-7 pe-2 py-1 text-xs rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-zinc-800 dark:text-white placeholder-zinc-400 focus:outline-hidden"
                                        />
                                        <Search className="w-3.5 h-3.5 text-zinc-400 absolute start-2 top-1/2 -translate-y-1/2" />
                                    </div>
                                    <Link
                                        href="/trainees"
                                        className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 shrink-0"
                                    >
                                        <span>السجل الكامل</span>
                                        <ArrowLeft className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {filteredTrainees.length > 0 ? (
                                <div className="divide-y divide-zinc-100 dark:divide-white/5">
                                    {filteredTrainees.map((trainee) => (
                                        <div key={trainee.id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-zinc-50/60 dark:hover:bg-white/2 transition">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold text-xs">
                                                    {trainee.first_name[0]}{trainee.last_name[0]}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-black text-zinc-900 dark:text-white">
                                                        {trainee.first_name} {trainee.last_name}
                                                    </p>
                                                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                                                        رقم الجواز: <span className="font-mono text-zinc-700 dark:text-zinc-300">{trainee.passport_number}</span> — التخصص: {trainee.specialty?.name_ar || 'تكوين عام'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 font-mono">
                                                    {trainee.registration_code}
                                                </span>
                                                <Link
                                                    href={`/trainees?id=${trainee.id}`}
                                                    className="p-1.5 rounded-lg text-zinc-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-purple-950/50 transition"
                                                    title="معاينة الملف والوصل"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-zinc-400 text-xs">
                                    {searchTerm ? 'لا توجد نتائج مطابقة لبحثك' : 'لا يوجد متربصون مسجلون حالياً بهذه المؤسسة.'}
                                </div>
                            )}
                        </div>

                    </div>

                    {/* Right Column: 4 Columns (Disera Calendar & Institution Details) */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* Interactive Calendar Widget */}
                        <DashboardCalendar />

                        {/* Institution Info & Accreditation Card */}
                        <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-50 to-indigo-50/50 dark:from-purple-950/30 dark:to-indigo-950/20 border border-purple-200/60 dark:border-purple-800/30 space-y-3">
                            <div className="flex items-center gap-2 text-purple-800 dark:text-purple-200">
                                <ShieldCheck className="w-5 h-5 text-brand-600" />
                                <h4 className="text-xs font-black">بيانات الاعتماد المؤسساتي</h4>
                            </div>

                            <div className="text-xs text-zinc-700 dark:text-zinc-300 space-y-1.5 pt-1">
                                <p className="font-bold">{instName}</p>
                                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                    الولاية: <span className="font-semibold text-zinc-700 dark:text-zinc-200">{institution?.wilaya?.Nom || 'غير محدد'}</span>
                                </p>
                                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                                    معرف المؤسسة: #{institution?.IDetablissement}
                                </p>
                            </div>

                            <div className="pt-2 border-t border-purple-200/50 dark:border-purple-800/40 flex items-center gap-1.5 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>حساب موثق ومعتمد لتسجيل المتربصين الدوليين</span>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </AuthenticatedLayout>
    );
}
