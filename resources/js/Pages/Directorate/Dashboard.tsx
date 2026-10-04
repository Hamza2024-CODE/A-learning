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
    MapPin, 
    ArrowLeft, 
    ShieldCheck, 
    Sparkles, 
    Search, 
    Award, 
    ExternalLink,
    GraduationCap,
    Clock
} from 'lucide-react';

interface Props {
    wilaya: {
        IDWilayaa: number;
        Nom: string;
        NomFr: string;
        Code: string;
    } | null;
    stats: {
        etablissementsCount: number;
        traineesCount: number;
        certifiedTraineesCount?: number;
    };
    recentTrainees?: Array<{
        id: number;
        first_name: string;
        last_name: string;
        passport_number: string;
        registration_code: string;
        status: string;
        etablissement?: { NomAr?: string; Nom?: string };
        specialty?: { name_ar?: string };
    }>;
    institutions?: Array<{
        IDetablissement: number;
        Nom?: string;
        NomFr?: string;
        NomAr?: string;
        trainees_count?: number;
    }>;
}

export default function DirectorateDashboard({ wilaya, stats, recentTrainees = [], institutions = [] }: Props) {
    const { isFr, isRtl } = useLanguage();
    const user = usePage<PageProps>().props.auth.user;
    const [searchTerm, setSearchTerm] = useState('');

    const filteredInstitutions = institutions.filter(inst => {
        const name = inst.NomAr || inst.Nom || inst.NomFr || '';
        return name.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <AuthenticatedLayout>
            <Head title={isFr ? `Direction de Wilaya — ${wilaya?.NomFr || wilaya?.Nom || ""}` : `لوحة مديرية التكوين المهني — ولاية ${wilaya?.Nom || ""}`} />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Disera Top Royal Purple Gradient Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Direction de la Formation et de l'Enseignement Professionnels (DFEP)" : "لوحة قيادة مديرية التكوين والتعليم المهنيين (DFEP)"}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                {isFr ? `Bienvenue, ${user.name} !` : `مرحباً بعودتك، ${user.name}!`}
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                إشراف ولائي مباشر على مؤسسات التكوين المهني ومتابعة مسار متربصي دولة النيجر الشقيقة بولاية {wilaya?.Nom || 'الولاية'}.
                            </p>
                        </div>

                        {/* Search & Action Chips */}
                        <div className="bg-white/10 backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-white/15 lg:w-96 space-y-3">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={isFr ? "Recherche rapide dans les établissements..." : "بحث سريع في مؤسسات الولاية..."}
                                    className="w-full ps-9 pe-3 py-2 text-xs rounded-xl bg-white/15 border border-white/20 text-white placeholder-purple-200/70 focus:outline-hidden focus:ring-2 focus:ring-brand-400"
                                />
                                <Search className="w-4 h-4 text-purple-200 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>

                            <div className="flex flex-wrap gap-1.5 text-[10px]">
                                <Link
                                    href="/trainees"
                                    className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold transition"
                                >
                                    {isFr ? "Registre des Stagiaires de la Wilaya" : "سجل متربصي الولاية"}
                                </Link>
                                <span className="px-2.5 py-1 rounded-lg bg-white/10 text-purple-200 font-mono">
                                    رمز الولاية: {wilaya?.Code || '—'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Disera Metric Stat Cards (Real Database Values) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                    
                    {/* Stat 1: Wilaya Institutions */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">مؤسسات الولاية</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Building2 className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.etablissementsCount}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">معهد ومركز معتمد</span>
                    </div>

                    {/* Stat 2: Registered Trainees */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Stagiaires de la Wilaya" : "متربصو الولاية"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Users className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.traineesCount}
                        </p>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold block mt-1">متربص مسجل بالمعاهد</span>
                    </div>

                    {/* Stat 3: Certified Trainees */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">المتخرجون المؤهلون</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Award className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.certifiedTraineesCount ?? 0}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">حاصل على شهادة رسمية</span>
                    </div>

                    {/* Stat 4: Wilaya Scope */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">النطاق الإداري</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <MapPin className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-base sm:text-lg font-black text-zinc-900 dark:text-white mt-2 truncate">
                            {wilaya?.Nom || '—'}
                        </p>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold block mt-1">مديرية ولائية معتمدة</span>
                    </div>
                </div>

                {/* 3. Disera Main Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Left/Main Column: 8 Columns */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* Direct Trainees Register CTA Card */}
                        <div className="p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="space-y-1 text-right">
                                <h3 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                    <Users className="w-5 h-5 text-brand-600" />
                                    <span>سجل متربصي ولاية {wilaya?.Nom || ''}</span>
                                </h3>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    معاينة وفحص كافة ملفات المتربصين المسجلين بمؤسسات ولايتك، مع إمكانية الفحص عبر النافذة الجانبية وطباعة الوثائق.
                                </p>
                            </div>

                            <Link
                                href="/trainees"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-2xl text-xs font-black shadow-md shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all shrink-0"
                            >
                                <span>تصفح سجل المتربصين</span>
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Recent Trainees in Wilaya */}
                        {recentTrainees.length > 0 && (
                            <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs overflow-hidden">
                                <div className="p-5 sm:p-6 border-b border-zinc-100 dark:border-white/5 flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                            <GraduationCap className="w-4 h-4" />
                                        </div>
                                        <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                            أحدث المتربصين المسجلين بالولاية
                                        </h3>
                                    </div>
                                    <Link
                                        href="/trainees"
                                        className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
                                    >
                                        <span>عرض الكل</span>
                                        <ArrowLeft className="w-3.5 h-3.5" />
                                    </Link>
                                </div>

                                <div className="divide-y divide-zinc-100 dark:divide-white/5">
                                    {recentTrainees.map((trainee) => (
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
                                                        {trainee.specialty?.name_ar || 'تكوين مهني'} — {trainee.etablissement?.NomAr || trainee.etablissement?.Nom || 'معهد ولائي'}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Badge variant="success" className="text-[10px]">
                                                    {trainee.status || 'مسجل'}
                                                </Badge>
                                                <Link
                                                    href={`/trainees?id=${trainee.id}`}
                                                    className="p-1.5 rounded-lg text-zinc-400 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-purple-950/50 transition"
                                                    title="معاينة الملف"
                                                >
                                                    <ExternalLink className="w-4 h-4" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Institutions under Wilaya */}
                        <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs p-5 sm:p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                        <Building2 className="w-4 h-4" />
                                    </div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        المؤسسات والمراكز التكوينية بولاية {wilaya?.Nom || ''}
                                    </h3>
                                </div>
                                <span className="text-xs text-zinc-400 font-mono">
                                    {filteredInstitutions.length} مؤسسة
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {filteredInstitutions.slice(0, 6).map((inst) => (
                                    <div
                                        key={inst.IDetablissement}
                                        className="p-4 rounded-2xl border border-zinc-100 dark:border-white/5 bg-zinc-50/50 dark:bg-white/[0.02] flex items-center justify-between hover:border-brand-500/30 transition"
                                    >
                                        <div className="min-w-0 pr-1">
                                            <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 truncate">
                                                {inst.NomAr || inst.Nom || inst.NomFr}
                                            </p>
                                            <p className="text-[10px] text-zinc-400 mt-1 font-mono">
                                                المعرف: #{inst.IDetablissement}
                                            </p>
                                        </div>
                                        <div className="text-left shrink-0">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-mono">
                                                {inst.trainees_count ?? 0} متربص
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Right Column: 4 Columns (Disera Calendar & Wilaya Isolation) */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* Interactive Calendar Widget */}
                        <DashboardCalendar />

                        {/* Wilaya Isolation Assurance Card */}
                        <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-50 to-indigo-50/50 dark:from-purple-950/30 dark:to-indigo-950/20 border border-purple-200/60 dark:border-purple-800/30">
                            <div className="flex items-center gap-2 text-purple-800 dark:text-purple-200">
                                <ShieldCheck className="w-5 h-5 text-brand-600" />
                                <h4 className="text-xs font-black">نطاق الاختصاص الولائي الصارم</h4>
                            </div>
                            <p className="text-[11px] text-purple-900/80 dark:text-purple-200/70 mt-2 leading-relaxed">
                                بصفتك مديراً لولاية <strong className="font-bold">{wilaya?.Nom || 'الولاية'}</strong>، يضمن النظام عزل البيانات ولائياً، حيث تقتصر الصلاحيات على المؤسسات والمتربصين التابعين لنطاقك فقط.
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </AuthenticatedLayout>
    );
}
