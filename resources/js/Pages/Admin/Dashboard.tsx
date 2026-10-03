import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { ShieldCheck, Building2, Users, MapPin, Database, History, ArrowLeft, UserPlus } from 'lucide-react';

interface Props {
    stats: {
        wilayasCount: number;
        etablissementsCount: number;
        usersCount: number;
        traineesCount: number;
    };
    recentLogs: {
        id: number;
        action: string;
        description: string;
        ip_address: string;
        created_at: string;
        user: { name: string; role: string } | null;
    }[];
}

export default function AdminDashboard({ stats, recentLogs }: Props) {
    const user = usePage<PageProps>().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                                لوحة قيادة المشرف العام (Super Admin)
                            </h2>
                            <Badge variant="success">إدارة شاملة</Badge>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            المسؤول: <span className="font-bold text-zinc-700 dark:text-zinc-200">{user.name}</span> — صلاحية الوصول المركزية
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/trainees/create"
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition"
                        >
                            <UserPlus className="w-3.5 h-3.5" />
                            <span>تسجيل متربص</span>
                        </Link>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-xs font-semibold text-brand-700 dark:text-brand-300">
                            <ShieldCheck className="w-4 h-4 text-brand-600" />
                            <span>النظام يعمل بصلاحية عليا</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة المشرف العام — المنصة" />

            <div className="space-y-6">
                <Alert type="info" title="منظومة الإدارة المركزية والرقابة">
                    بصفتك مشرفاً عاماً، لديك صلاحية الوصول الشامل لكافة مديريات التكوين، المؤسسات، ومتربصي دولة النيجر الشقيقة عبر 58 ولاية، مع التتبع اللحظي للعمليات عبر سجل التدقيق الأمني.
                </Alert>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">إجمالي الولايات</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{stats.wilayasCount}</p>
                                <span className="text-[11px] text-zinc-400">ولايات الجمهورية</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <MapPin className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">المؤسسات والمراكز</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{stats.etablissementsCount.toLocaleString()}</p>
                                <span className="text-[11px] text-zinc-400">مؤسسة رسمية معتمدة</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">مستخدمو المنصة</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{stats.usersCount}</p>
                                <span className="text-[11px] text-zinc-400">حساب معتمد ومفعل</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">سجلات المتربصين</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{stats.traineesCount}</p>
                                <span className="text-[11px] text-brand-600 dark:text-brand-400 font-medium">متربص مسجل بالمنصة</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Database className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Direct Action Hub */}
                <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <Users className="w-5 h-5 text-brand-600" />
                            السجل الوطني الشامل لمتربصي دولة النيجر
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            تصفية حسب الولاية، المؤسسة، التخصص، فحص البطاقات داخل Drawer، ومعاينة الوثائق الرسمية مباشرة.
                        </p>
                    </div>

                    <Link
                        href="/trainees"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all shrink-0"
                    >
                        <span>فتح السجل الوطني الكامل</span>
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                </div>

                {/* Audit Logs Table */}
                <Card
                    title={
                        <div className="flex items-center gap-2">
                            <History className="w-4 h-4 text-brand-600" />
                            <span>سجل التدقيق الأمني المباشر (Audit Logs)</span>
                        </div>
                    }
                    subtitle="أحدث العمليات الأمنية ومحاولات الولوج المسجلة على مستوى النظام"
                >
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-right text-xs divide-y divide-zinc-200 dark:divide-[#2D2247]">
                            <thead>
                                <tr className="text-zinc-500 dark:text-zinc-400 font-bold bg-zinc-50 dark:bg-[#0F0B1A]">
                                    <th className="py-2.5 px-3">العملية</th>
                                    <th className="py-2.5 px-3">المستخدم</th>
                                    <th className="py-2.5 px-3">الوصف</th>
                                    <th className="py-2.5 px-3">عنوان IP</th>
                                    <th className="py-2.5 px-3">التوقيت</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-[#2D2247]">
                                {recentLogs.length > 0 ? (
                                    recentLogs.map((log) => (
                                        <tr key={log.id} className="hover:bg-zinc-50 dark:hover:bg-[#1E1733]">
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
                                                {log.user ? `${log.user.name} (${log.user.role})` : 'مجهول / نظام'}
                                            </td>
                                            <td className="py-2.5 px-3 text-zinc-600 dark:text-zinc-300 max-w-xs truncate">
                                                {log.description || '—'}
                                            </td>
                                            <td className="py-2.5 px-3 font-mono text-zinc-500">{log.ip_address}</td>
                                            <td className="py-2.5 px-3 text-zinc-400 font-mono">
                                                {new Date(log.created_at).toLocaleTimeString('ar-DZ')}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-6 text-center text-zinc-400">
                                            لا توجد سجلات بعد
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
