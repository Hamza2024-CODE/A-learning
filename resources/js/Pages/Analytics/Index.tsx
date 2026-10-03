import React from 'react';
import { Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import { 
    BarChart3, 
    Users, 
    GraduationCap, 
    Award, 
    MapPin, 
    Building2, 
    ShieldCheck, 
    TrendingUp, 
    CheckCircle2
} from 'lucide-react';

interface Props {
    metrics: {
        totalTrainees: number;
        certifiedCount: number;
        maleCount: number;
        femaleCount: number;
        malePercentage: number;
        femalePercentage: number;
        totalAttempts: number;
        passedAttempts: number;
        passRate: number;
        averageScore: number;
    };
    byWilaya: {
        IDWilayaa: number;
        name: string;
        count: number;
    }[];
    bySpecialty: {
        id: number;
        name: string;
        count: number;
    }[];
}

export default function Index({ metrics, byWilaya, bySpecialty }: Props) {
    const maxWilaya = byWilaya.length > 0 ? Math.max(...byWilaya.map((w) => w.count), 1) : 1;
    const maxSpecialty = bySpecialty.length > 0 ? Math.max(...bySpecialty.map((s) => s.count), 1) : 1;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <BarChart3 className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                            لوحة المؤشرات والتقارير الإحصائية المركزية
                        </h1>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            تحليل بياني مباشر لتوزيع المتربصين، التخصصات، ونسب النجاح في الامتحانات التقييمية
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="المؤشرات والتقارير الإحصائية" />

            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Core KPIs 4-grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">إجمالي المتربصين</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{metrics.totalTrainees}</p>
                                <span className="text-[11px] text-brand-600 dark:text-brand-400 font-medium">متربص مسجل بالمنصة</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-emerald-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">الملفات المصادق عليها</p>
                                <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1 font-mono">{metrics.certifiedCount}</p>
                                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">ملف معتمد رسميًا</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">نسبة النجاح العامة</p>
                                <p className="text-3xl font-black text-brand-600 dark:text-brand-400 mt-1 font-mono">{metrics.passRate}%</p>
                                <span className="text-[11px] text-zinc-400">من أصل {metrics.totalAttempts} امتحان</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">معدل النقاط الوطني</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{metrics.averageScore} <span className="text-base text-zinc-400 font-normal">/ 20</span></p>
                                <span className="text-[11px] text-zinc-400">متوسط علامات الامتحانات</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Award className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Gender Distribution Bar Card */}
                <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <Users className="w-4 h-4 text-brand-600" />
                            التوزيع الديموغرافي حسب الجنس
                        </h3>
                        <span className="text-xs text-zinc-500">إجمالي: {metrics.totalTrainees}</span>
                    </div>

                    <div className="space-y-2">
                        <div className="w-full h-4 rounded-full overflow-hidden flex bg-zinc-100 dark:bg-[#0F0B1A]">
                            <div 
                                className="bg-brand-600 h-full transition-all" 
                                style={{ width: `${metrics.malePercentage}%` }} 
                                title={`ذكور: ${metrics.malePercentage}%`}
                            />
                            <div 
                                className="bg-pink-500 h-full transition-all" 
                                style={{ width: `${metrics.femalePercentage}%` }} 
                                title={`إناث: ${metrics.femalePercentage}%`}
                            />
                        </div>
                        <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="flex items-center gap-1.5 text-brand-600 dark:text-brand-400">
                                <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
                                ذكور: {metrics.maleCount} ({metrics.malePercentage}%)
                            </span>
                            <span className="flex items-center gap-1.5 text-pink-600 dark:text-pink-400">
                                <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                                إناث: {metrics.femaleCount} ({metrics.femalePercentage}%)
                            </span>
                        </div>
                    </div>
                </div>

                {/* Two Column Layout: Wilayas & Specialties */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Top Wilayas */}
                    <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm space-y-5">
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-[#2D2247]">
                            <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-brand-600" />
                                توزيع المتربصين حسب الولايات (أعلى 10)
                            </h3>
                            <span className="text-xs text-zinc-400 font-mono">العدد الإجمالي</span>
                        </div>

                        <div className="space-y-3">
                            {byWilaya.length === 0 ? (
                                <p className="text-xs text-zinc-400 text-center py-6">لا توجد بيانات مسجلة بعد</p>
                            ) : (
                                byWilaya.map((w) => {
                                    const pct = Math.round((w.count / maxWilaya) * 100);

                                    return (
                                        <div key={w.IDWilayaa} className="space-y-1">
                                            <div className="flex justify-between text-xs font-semibold">
                                                <span className="text-zinc-800 dark:text-zinc-200">{w.name}</span>
                                                <span className="font-mono text-brand-600 dark:text-brand-400">{w.count} متربص</span>
                                            </div>
                                            <div className="w-full bg-zinc-100 dark:bg-[#0F0B1A] h-2 rounded-full overflow-hidden">
                                                <div 
                                                    className="bg-brand-600 h-full rounded-full transition-all"
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Top Specialties */}
                    <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm space-y-5">
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-[#2D2247]">
                            <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                                <Building2 className="w-4 h-4 text-brand-600" />
                                توزيع المتربصين حسب التخصصات التكوينية
                            </h3>
                            <span className="text-xs text-zinc-400 font-mono">العدد الإجمالي</span>
                        </div>

                        <div className="space-y-3">
                            {bySpecialty.length === 0 ? (
                                <p className="text-xs text-zinc-400 text-center py-6">لا توجد بيانات مسجلة بعد</p>
                            ) : (
                                bySpecialty.map((s) => {
                                    const pct = Math.round((s.count / maxSpecialty) * 100);

                                    return (
                                        <div key={s.id} className="space-y-1">
                                            <div className="flex justify-between text-xs font-semibold">
                                                <span className="text-zinc-800 dark:text-zinc-200 truncate max-w-xs">{s.name}</span>
                                                <span className="font-mono text-brand-600 dark:text-brand-400 shrink-0">{s.count} متربص</span>
                                            </div>
                                            <div className="w-full bg-zinc-100 dark:bg-[#0F0B1A] h-2 rounded-full overflow-hidden">
                                                <div 
                                                    className="bg-brand-500 h-full rounded-full transition-all"
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
