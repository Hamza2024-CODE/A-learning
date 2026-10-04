import React from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DashboardCalendar from '@/Components/DashboardCalendar';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { ShieldCheck, Building2, MapPin, Users, ArrowLeft, BarChart3, Sparkles } from 'lucide-react';

interface Props {
    stats: {
        nationalTraineesCount: number;
        activeInstitutionsCount: number;
        coveredWilayasCount: number;
    };
}

export default function MinistryDashboard({ stats }: Props) {
    const user = usePage<PageProps>().props.auth.user;
    const { isFr, isRtl } = useLanguage();

    return (
        <AuthenticatedLayout>
            <Head title="لوحة الإدارة المركزية — وزارة التكوين المهني" />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Top Disera Royal Purple Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Administration Centrale Ministérielle (Ministry Admin)" : "لوحة قيادة الإدارة المركزية بالوزارة (Ministry Admin)"}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                {isFr ? `Bienvenue, ${user.name} !` : `مرحباً بعودتك، ${user.name}!`}
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                إشراف ومتابعة تنفيذ برنامج التعاون والشراكة مع جمهورية النيجر عبر كافة مديريات ومعاهد التكوين المهني الوطنية.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <Link
                                href="/trainees"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-purple-50 text-brand-950 font-black text-xs shadow-lg transition-all hover:scale-105"
                            >
                                <Users className="w-4 h-4 text-brand-600" />
                                <span>{isFr ? "Registre National des Stagiaires" : "السجل الوطني للمتربصين"}</span>
                            </Link>

                            <Link
                                href="/analytics"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-xs backdrop-blur-md transition-all hover:scale-105"
                            >
                                <BarChart3 className="w-4 h-4 text-purple-200" />
                                <span>{isFr ? "Indicateurs & Statistiques" : "المؤشرات والتقارير"}</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* 2. Disera Metric Stat Cards (Real DB Numbers) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Total National des Stagiaires" : "إجمالي المتربصين وطنياً"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Users className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">{stats.nationalTraineesCount}</p>
                        <span className="text-[10px] text-zinc-400 block mt-1">متربص مسجل بالجمهورية</span>
                    </div>

                    <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Établissements & Centres Agréés" : "المؤسسات والمراكز المعتمدة"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Building2 className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">{stats.activeInstitutionsCount.toLocaleString()}</p>
                        <span className="text-[10px] text-zinc-400 block mt-1">معهد ومركز عبر التراب الوطني</span>
                    </div>

                    <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Wilayas Couvertes" : "الولايات المشمولة"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <MapPin className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">{stats.coveredWilayasCount}</p>
                        <span className="text-[10px] text-zinc-400 block mt-1">ولاية بالجمهورية الجزائرية</span>
                    </div>
                </div>

                {/* 3. Disera Main Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 space-y-6">
                        <div className="p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="space-y-1 text-right">
                                <h3 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                    <Users className="w-5 h-5 text-brand-600" />
                                    <span>السجل الوطني الشامل للمتربصين الدوليين</span>
                                </h3>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    إمكانية الاطلاع على ملفات المتربصين بكافة المعاهد، وتوليد إحصائيات ولائية دقيقة.
                                </p>
                            </div>

                            <Link
                                href="/trainees"
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-2xl text-xs font-black shadow-md shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all shrink-0"
                            >
                                <span>فتح السجل الوطني الكامل</span>
                                <ArrowLeft className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <DashboardCalendar />
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
