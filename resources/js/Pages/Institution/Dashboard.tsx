import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { Building2, Users, FilePlus2, CheckCircle2 } from 'lucide-react';

interface Props {
    institution: {
        IDetablissement: number;
        Nom: string;
        NomFr: string;
        Code: string;
    } | null;
    stats: {
        traineesCount: number;
    };
}

export default function InstitutionDashboard({ institution, stats }: Props) {
    const user = usePage<PageProps>().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                                لوحة قيادة المؤسسة التكوينية
                            </h2>
                            <Badge variant="info">INSTITUTION_ADMIN</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            المسؤول: <span className="font-bold text-slate-700 dark:text-slate-200">{user.name}</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-xs font-semibold text-sky-800 dark:text-sky-200">
                            <Building2 className="w-4 h-4 text-sky-600" />
                            <span>المؤسسة: {institution ? institution.Nom : 'غير محدد'}</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة المؤسسة التكوينية — المنصة" />

            <div className="space-y-6">
                <Alert type="info" title="فضاء المؤسسة التكوينية">
                    أنت مسؤول عن إدارة وتسجيل متربصي دولة النيجر الشقيقة في: <span className="font-bold">{institution?.Nom || 'مؤسستك التكوينية'}</span>. صلاحياتك مقيدة فقط بمتربصي مؤسستك ولا يمكنك الوصول إلى بيانات أي مؤسسة أخرى.
                </Alert>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">المتربصون المسجلون بالمؤسسة</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.traineesCount}</p>
                                <span className="text-[11px] text-slate-400">متربص في هذا المركز/المعهد</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">حالة الربط المؤسسي</p>
                                <p className="text-base font-extrabold text-emerald-600 mt-1">مفعل ومعتمد</p>
                                <span className="text-[11px] text-slate-400">رمز المؤسسة: {institution?.Code || institution?.IDetablissement}</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
