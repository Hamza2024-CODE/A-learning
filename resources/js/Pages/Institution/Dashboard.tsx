import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { Building2, Users, UserPlus, ShieldCheck, ArrowLeft } from 'lucide-react';

interface Props {
    institution: {
        IDetablissement: number;
        Nom: string;
        NomFr: string;
        NomAr?: string;
        Code: string;
    } | null;
    stats: {
        traineesCount: number;
    };
}

export default function InstitutionDashboard({ institution, stats }: Props) {
    const user = usePage<PageProps>().props.auth.user;
    const instName = institution ? (institution.NomAr || institution.NomFr || institution.Nom) : 'مؤسستك التكوينية';

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                                لوحة قيادة المؤسسة التكوينية
                            </h2>
                            <Badge variant="info">مستوى المؤسسة</Badge>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            المسؤول المعتمد: <span className="font-bold text-zinc-700 dark:text-zinc-200">{user.name}</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-xs font-semibold text-brand-700 dark:text-brand-300">
                            <Building2 className="w-4 h-4 text-brand-600" />
                            <span>المؤسسة: {instName}</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة المؤسسة التكوينية — المنصة" />

            <div className="space-y-6">
                <Alert type="info" title="فضاء المؤسسة التكوينية المعتمد">
                    أنت مسؤول عن إدارة وتسجيل واعتماد متربصي دولة النيجر الشقيقة في: <span className="font-bold">{instName}</span>. يقتصر نطاق صلاحياتك الحصرية على متربصي هذه المؤسسة فقط.
                </Alert>

                {/* Primary Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">المتربصون المسجلون بالمؤسسة</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{stats.traineesCount}</p>
                                <span className="text-[11px] text-brand-600 dark:text-brand-400 font-medium">متربص مسجل ومعتمد</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-emerald-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">حالة الربط والاعتماد</p>
                                <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1">مفعل ومعتمد رسميًا</p>
                                <span className="text-[11px] text-zinc-400 font-mono">معرف المؤسسة: #{institution?.IDetablissement}</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="sm:col-span-2 lg:col-span-1 bg-gradient-to-br from-brand-600 to-brand-800 text-white border-none shadow-md">
                        <div className="flex flex-col justify-between h-full space-y-4">
                            <div>
                                <p className="text-xs font-medium text-brand-100">الإجراء السريع</p>
                                <p className="text-lg font-bold mt-1">تسجيل متربص جديد</p>
                                <p className="text-xs text-brand-200 mt-1">تسجيل ملف واستخراج وصل التسجيل والـ QR</p>
                            </div>
                            <Link
                                href="/trainees/create"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white text-brand-700 hover:bg-brand-50 rounded-xl text-xs font-bold transition-all shadow-sm self-start"
                            >
                                <UserPlus className="w-4 h-4" />
                                فتح استمارة التسجيل
                            </Link>
                        </div>
                    </Card>
                </div>

                {/* Direct Action Hub */}
                <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <Users className="w-5 h-5 text-brand-600" />
                            سجل وبطاقات متربصي المؤسسة
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            تصفح القائمة الكاملة مع ميزة الفحص السريع داخل النافذة الجانبية (Drawer)، طباعة الوصل ومعاينة الجوازات.
                        </p>
                    </div>

                    <Link
                        href="/trainees"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all shrink-0"
                    >
                        <span>فتح سجل المتربصين الكامل</span>
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
