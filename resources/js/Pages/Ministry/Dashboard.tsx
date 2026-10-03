import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { ShieldCheck, Building2, MapPin, Users } from 'lucide-react';

interface Props {
    stats: {
        nationalTraineesCount: number;
        activeInstitutionsCount: number;
        coveredWilayasCount: number;
    };
}

export default function MinistryDashboard({ stats }: Props) {
    const user = usePage<PageProps>().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                                لوحة قيادة الإدارة المركزية بالوزارة
                            </h2>
                            <Badge variant="primary">MINISTRY_ADMIN</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            المستخدم: <span className="font-bold text-slate-700 dark:text-slate-200">{user.name}</span> — إشراف ومتابعة وطنية
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-xs font-semibold text-sky-700 dark:text-sky-300">
                            <ShieldCheck className="w-4 h-4" />
                            <span>نطاق الوصول: الرقابة والمتابعة الوطنية الشاملة</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة الوزارة المركزية — المنصة الوطنية" />

            <div className="space-y-6">
                <Alert type="info" title="فضاء المتابعة الوزاري المركزي">
                    أنت متصل بصفتك إدارياً مركزياً في وزارة التكوين والتعليم المهنيين. يمكنك متابعة مؤشرات تسجيل المتربصين القادمين من دولة النيجر الشقيقة عبر كافة الولايات ومراكز ومعاهد التكوين.
                </Alert>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">إجمالي المتربصين وطنياً</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.nationalTraineesCount}</p>
                                <span className="text-[11px] text-slate-400">متربص مسجل</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">المؤسسات المؤهلة للاستقبال</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.activeInstitutionsCount.toLocaleString()}</p>
                                <span className="text-[11px] text-slate-400">معهد ومركز عبر الوطن</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">الولايات المشمولة</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.coveredWilayasCount}</p>
                                <span className="text-[11px] text-slate-400">ولاية بالجمهورية</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                                <MapPin className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
