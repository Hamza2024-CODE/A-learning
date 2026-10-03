import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { ShieldCheck, Database, Building2, MapPin, Users, History, Activity } from 'lucide-react';

interface Props {
    stats: {
        wilayasCount: number;
        etablissementsCount: number;
        usersCount: number;
        traineesCount: number;
    };
    recentLogs: Array<{
        id: number;
        action: string;
        description: string;
        ip_address: string;
        created_at: string;
        user?: { name: string; username: string; role: string };
    }>;
}

export default function AdminDashboard({ stats, recentLogs }: Props) {
    const user = usePage<PageProps>().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                                لوحة تحكم المشرف العام المركزي
                            </h2>
                            <Badge variant="danger">SUPER_ADMIN</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            المستخدم: <span className="font-bold text-slate-700 dark:text-slate-200">{user.name}</span> — صلاحيات كاملة وشاملة على مستوى النظام
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <ShieldCheck className="w-4 h-4" />
                            <span>نطاق الوصول: القطر الوطني بالكامل (58 ولاية)</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة المشرف العام — المنصة المركزية" />

            <div className="space-y-6">
                <Alert type="success" title="نظام الصلاحيات والعزل النشط (RBAC & Isolation)">
                    تم تفعيل منظومة عزل البيانات المركزية وسياسات الأمان (Policies) بنجاح. بصفتك مشرفاً عاماً، لديك صلاحية الوصول البانورامي لكافة مديريات التكوين، المؤسسات، والمتربصين مع تسجيل جميع العمليات في سجل التدقيق.
                </Alert>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">إجمالي الولايات</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.wilayasCount}</p>
                                <span className="text-[11px] text-slate-400">ولايات الجمهورية</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                                <MapPin className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">المؤسسات والمراكز</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.etablissementsCount.toLocaleString()}</p>
                                <span className="text-[11px] text-slate-400">مؤسسة رسمية</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">مستخدمو المنصة</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.usersCount}</p>
                                <span className="text-[11px] text-slate-400">حساب معتمد</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">سجلات المتربصين</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.traineesCount}</p>
                                <span className="text-[11px] text-slate-400">متربص مسجل</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                <Database className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Audit Logs Table */}
                <Card
                    title={
                        <div className="flex items-center gap-2">
                            <History className="w-4 h-4 text-emerald-600" />
                            <span>سجل التدقيق الأمني المباشر (Audit Logs)</span>
                        </div>
                    }
                    subtitle="أحدث العمليات الأمنية ومحاولات الولوج المسجلة على مستوى النظام"
                >
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-right text-xs divide-y divide-slate-100 dark:divide-slate-700">
                            <thead>
                                <tr className="text-slate-400 font-semibold">
                                    <th className="py-2.5 px-3">العملية</th>
                                    <th className="py-2.5 px-3">المستخدم</th>
                                    <th className="py-2.5 px-3">الوصف</th>
                                    <th className="py-2.5 px-3">عنوان IP</th>
                                    <th className="py-2.5 px-3">التوقيت</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                {recentLogs.length > 0 ? (
                                    recentLogs.map((log) => (
                                        <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/40">
                                            <td className="py-2.5 px-3">
                                                <Badge
                                                    variant={
                                                        log.action === 'LOGIN_SUCCESS' ? 'success' :
                                                        log.action === 'LOGIN_FAILED' || log.action === 'UNAUTHORIZED_ACCESS_ATTEMPT' ? 'danger' :
                                                        'info'
                                                    }
                                                >
                                                    {log.action}
                                                </Badge>
                                            </td>
                                            <td className="py-2.5 px-3 font-bold text-slate-700 dark:text-slate-200">
                                                {log.user ? `${log.user.name} (${log.user.role})` : 'مجهول / نظام'}
                                            </td>
                                            <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 max-w-xs truncate">
                                                {log.description || '—'}
                                            </td>
                                            <td className="py-2.5 px-3 font-mono text-slate-500">{log.ip_address}</td>
                                            <td className="py-2.5 px-3 text-slate-400 font-mono">
                                                {new Date(log.created_at).toLocaleTimeString('ar-DZ')}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-6 text-center text-slate-400">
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
