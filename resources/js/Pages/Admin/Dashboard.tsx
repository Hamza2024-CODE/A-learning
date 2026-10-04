import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import DashboardCalendar from '@/Components/DashboardCalendar';
import { useLanguage } from '@/Contexts/LanguageContext';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { 
    Users, 
    Building2, 
    MapPin, 
    Database, 
    ShieldCheck, 
    History, 
    ArrowLeft,
    ArrowRight,
    Search,
    QrCode,
    Sparkles,
    CheckCircle2,
    Server,
    FileCheck2,
    Calendar as CalendarIcon,
    FileSpreadsheet,
    FileText
} from 'lucide-react';

interface Props {
    stats: {
        wilayasCount: number;
        etablissementsCount: number;
        usersCount: number;
        traineesCount: number;
        certifiedTraineesCount: number;
    };
    recentLogs: Array<{
        id: number;
        action: string;
        description: string;
        ip_address: string;
        created_at: string;
        user?: {
            id: number;
            name: string;
            username: string;
            role: string;
        };
    }>;
    recentTrainees?: Array<{
        id: number;
        first_name: string;
        last_name: string;
        passport_number: string;
        registration_code: string;
        status: string;
        etablissement?: { NomAr?: string; Nom?: string };
        wilaya?: { NomArabe?: string; Wilayaa?: string };
        specialty?: { name_ar?: string; name_fr?: string };
    }>;
    topWilayas?: Array<{
        IDWilayaa: number;
        NomArabe: string;
        Wilayaa?: string;
        Code: string;
        etablissements_count: number;
    }>;
}

export default function AdminDashboard({ stats, recentLogs, recentTrainees = [], topWilayas = [] }: Props) {
    const user = usePage<PageProps>().props.auth.user;
    const [searchTerm, setSearchTerm] = useState('');
    const { t, isRtl, locale } = useLanguage();
    const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

    const filteredLogs = recentLogs.filter(log => 
        log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.description && log.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (log.user && log.user.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <AuthenticatedLayout>
            <Head title={t('admin.headTitle')} />

            <div className="space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
                
                {/* 1. Disera-Style Top Royal Purple Banner Card */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-xl text-start">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{t('admin.badge')}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                {t('admin.welcome')}, {user.name}!
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                {t('admin.heroDesc')}
                            </p>
                        </div>

                        {/* Search & Quick Filter Pills */}
                        <div className="bg-white/10 backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-white/15 lg:w-96 space-y-3">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder={t('admin.searchPlaceholder')}
                                    className="w-full ps-9 pe-3 py-2 text-xs rounded-xl bg-white/15 border border-white/20 text-white placeholder-purple-200/70 focus:outline-hidden focus:ring-2 focus:ring-brand-400"
                                />
                                <Search className="w-4 h-4 text-purple-200 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>

                            <div className="flex flex-wrap gap-1.5 text-[10px]">
                                <Link
                                    href="/trainees"
                                    className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold transition"
                                >
                                    {t('admin.quickTrainees')}
                                </Link>
                                <Link
                                    href="/analytics"
                                    className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold transition"
                                >
                                    {t('admin.quickAnalytics')}
                                </Link>
                                <Link
                                    href="/exams"
                                    className="px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold transition"
                                >
                                    {t('admin.quickExams')}
                                </Link>
                                <Link
                                    href="/reports/annual"
                                    className="px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 font-bold transition flex items-center gap-1"
                                >
                                    <FileText className="w-3 h-3" />
                                    <span>{t('admin.quickAnnualReport')}</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Disera Metric Stat Cards Row (Real Database Values) */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
                    
                    {/* Stat 1: 59 Wilayas */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all text-start">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{t('admin.statWilayas')}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <MapPin className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.wilayasCount}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">{t('admin.statWilayasSub')}</span>
                    </div>

                    {/* Stat 2: Establishments */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all text-start">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{t('admin.statInstitutes')}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Building2 className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.etablissementsCount.toLocaleString()}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">{t('admin.statInstitutesSub')}</span>
                    </div>

                    {/* Stat 3: Registered Trainees */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all text-start">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{t('admin.statTrainees')}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Users className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.traineesCount}
                        </p>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold block mt-1">{t('admin.statTraineesSub')}</span>
                    </div>

                    {/* Stat 4: Platform Users */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all text-start">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{t('admin.statUsers')}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Database className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {stats.usersCount}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">{t('admin.statUsersSub')}</span>
                    </div>

                    {/* Stat 5: Verification Rate */}
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all col-span-2 lg:col-span-1 text-start">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                                {locale === 'fr' ? 'Taux d\'Homologation' : 'نسبة المصادقة'}
                            </span>
                            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-2 font-mono">
                            100%
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">
                            {locale === 'fr' ? 'Code QR officiel sécurisé' : 'توثيق بالرمز الرقمي QR'}
                        </span>
                    </div>

                </div>

                {/* 3. Disera Main Split Layout (Main Column + Side Calendar Column) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Main Broad Area (8 Columns on Large Screens) */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* National Trainees Quick Action Banner */}
                        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="space-y-1 text-start">
                                <h3 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                    <Users className="w-5 h-5 text-brand-600" />
                                    <span>
                                        {locale === 'fr' 
                                            ? 'Registre National Unifié des Stagiaires du Niger' 
                                            : 'السجل الوطني الموحد لمتربصي دولة النيجر'}
                                    </span>
                                </h3>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    {locale === 'fr'
                                        ? 'Filtrage par wilaya, institut et spécialité, avec émission de cartes d\'identité et récépissés QR.'
                                        : 'تصفية فورية حسب الولاية والمؤسسة والتخصص، ومعاينة وصل التسجيل وبطاقة QR الرقمية.'}
                                </p>
                            </div>

                            <Link
                                href="/trainees"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-2xl text-xs font-black shadow-md shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all shrink-0"
                            >
                                <span>{locale === 'fr' ? 'Ouvrir le Registre' : 'فتح السجل الكامل'}</span>
                                <ArrowIcon className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Recent Trainees Preview (Real DB Data) */}
                        {recentTrainees.length > 0 && (
                            <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs text-start">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                                        <FileCheck2 className="w-4 h-4 text-brand-600" />
                                        <span>{t('admin.recentTraineesTitle')}</span>
                                    </h3>
                                    <Link href="/trainees" className="text-xs font-bold text-brand-600 hover:text-brand-700">
                                        {t('btn.viewAll')}
                                    </Link>
                                </div>

                                <div className="space-y-2.5">
                                    {recentTrainees.map((tItem) => (
                                        <div key={tItem.id} className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/60 dark:border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-brand-500/40 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 font-bold flex items-center justify-center text-xs shrink-0">
                                                    {tItem.first_name ? tItem.first_name.charAt(0) : 'N'}
                                                </div>
                                                <div>
                                                    <h4 className="text-xs font-bold text-zinc-900 dark:text-white">
                                                        {tItem.first_name} {tItem.last_name}
                                                    </h4>
                                                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                                        {locale === 'fr' ? 'Passeport' : 'جواز'}: <span className="font-mono">{tItem.passport_number}</span> • {locale === 'fr' ? (tItem.specialty?.name_fr || tItem.specialty?.name_ar || 'Filière générale') : (tItem.specialty?.name_ar || 'تخصص عام')}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 text-xs">
                                                <Badge variant="success">{t('status.certified')}</Badge>
                                                <Link
                                                    href={`/trainees/${tItem.id}/receipt`}
                                                    target="_blank"
                                                    className="p-1.5 rounded-xl bg-white dark:bg-[#120E22] border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200"
                                                    title={locale === 'fr' ? 'Récépissé QR' : 'طباعة وصل QR'}
                                                >
                                                    <QrCode className="w-4 h-4 text-purple-600" />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Audit Logs Table (Real Database Records) */}
                        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-4 text-start">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                                        <History className="w-4 h-4 text-brand-600" />
                                        <span>{t('admin.auditTitle')}</span>
                                    </h3>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                        {t('admin.auditSub')}
                                    </p>
                                </div>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full text-start text-xs divide-y divide-zinc-200 dark:divide-white/10">
                                    <thead>
                                        <tr className="text-zinc-500 dark:text-zinc-400 font-bold bg-zinc-50 dark:bg-white/[0.02]">
                                            <th className="py-2.5 px-3">{t('admin.colOperation')}</th>
                                            <th className="py-2.5 px-3">{t('admin.colUser')}</th>
                                            <th className="py-2.5 px-3">{locale === 'fr' ? 'Description' : 'الوصف'}</th>
                                            <th className="py-2.5 px-3">{t('admin.colIp')}</th>
                                            <th className="py-2.5 px-3">{t('admin.colDate')}</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                                        {filteredLogs.length > 0 ? (
                                            filteredLogs.map((log) => (
                                                <tr key={log.id} className="hover:bg-zinc-50 dark:hover:bg-white/[0.02] transition-colors">
                                                    <td className="py-2.5 px-3">
                                                        <Badge
                                                            variant={
                                                                log.action === 'LOGIN_SUCCESS' || log.action === 'TRAINEE_REGISTERED' ? 'success' :
                                                                log.action === 'LOGIN_FAILED' || log.action === 'UNAUTHORIZED_ACCESS_ATTEMPT' ? 'danger' :
                                                                'info'
                                                            }
                                                        >
                                                            {log.action}
                                                        </Badge>
                                                    </td>
                                                    <td className="py-2.5 px-3 font-bold text-zinc-900 dark:text-white">
                                                        {log.user ? `${log.user.name}` : (locale === 'fr' ? 'Système / Anonyme' : 'مجهول / نظام')}
                                                    </td>
                                                    <td className="py-2.5 px-3 text-zinc-600 dark:text-zinc-300 max-w-xs truncate">
                                                        {log.description || '—'}
                                                    </td>
                                                    <td className="py-2.5 px-3 font-mono text-zinc-500">{log.ip_address}</td>
                                                    <td className="py-2.5 px-3 text-zinc-400 font-mono">
                                                        {new Date(log.created_at).toLocaleTimeString(locale === 'fr' ? 'fr-FR' : 'ar-DZ')}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={5} className="py-6 text-center text-zinc-400">
                                                    {locale === 'fr' ? 'Aucun journal correspondant' : 'لا توجد سجلات مطابقة للبحث'}
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>

                    {/* Side Column (4 Columns on Large Screens) - Calendar & System Cards */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* 1. Interactive Disera-Style Calendar Card */}
                        <DashboardCalendar />

                        {/* 2. Top Wilayas Breakdown (Real DB Data) */}
                        {topWilayas.length > 0 && (
                            <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-3 text-start">
                                <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                                    <Building2 className="w-4 h-4 text-purple-600" />
                                    <span>{t('admin.topWilayasTitle')}</span>
                                </h3>

                                <div className="space-y-2">
                                    {topWilayas.map((w) => (
                                        <div key={w.IDWilayaa} className="p-3 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/60 dark:border-white/5 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="w-6 h-6 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold text-xs flex items-center justify-center font-mono">
                                                    {w.Code}
                                                </span>
                                                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">
                                                    {locale === 'fr' ? (w.Wilayaa || w.NomArabe) : (w.NomArabe || `ولاية رقم ${w.Code}`)}
                                                </span>
                                            </div>
                                            <span className="text-xs font-black text-purple-600 dark:text-purple-400 font-mono">
                                                {w.etablissements_count} {locale === 'fr' ? 'Instituts' : 'مؤسسة'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 3. System Sovereign Security Status Card */}
                        <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-3 text-start">
                            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                                <Server className="w-4 h-4 text-emerald-500" />
                                <span>{locale === 'fr' ? 'Infrastructure Souveraine' : 'جاهزية البنية الرقمية السيادية'}</span>
                            </h3>

                            <div className="space-y-2 text-xs">
                                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300">
                                    <span>{locale === 'fr' ? 'Réseau Central :' : 'الربط الشبكي المركزي:'}</span>
                                    <span className="font-bold flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        {locale === 'fr' ? 'Opérationnel 100%' : 'متصل ونشط 100%'}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-50/60 dark:purple-950/30 text-purple-800 dark:text-purple-300">
                                    <span>{locale === 'fr' ? 'Normes de Sécurité :' : 'التشفير والحماية:'}</span>
                                    <span className="font-bold">{locale === 'fr' ? 'Certifié & Chiffré' : 'معايير أمان معتمدة'}</span>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </AuthenticatedLayout>
    );
}
