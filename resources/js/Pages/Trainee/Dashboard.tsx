import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { GraduationCap, User, BookOpen, ShieldCheck, FileText } from 'lucide-react';

interface Props {
    trainee: {
        id: number;
        registration_code: string;
        first_name: string;
        last_name: string;
        gender: string;
        passport_number: string;
        birth_date: string;
        status: string;
        etablissement?: { Nom: string };
        wilaya?: { Nom: string };
        specialty?: { name_ar: string };
    } | null;
}

export default function TraineeDashboard({ trainee }: Props) {
    const user = usePage<PageProps>().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                                الفضاء الشخصي للمتربص
                            </h2>
                            <Badge variant="primary">TRAINEE</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            مرحباً بك، <span className="font-bold text-slate-700 dark:text-slate-200">{user.name}</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <GraduationCap className="w-4 h-4" />
                            <span>رقم التسجيل: {trainee?.registration_code || 'قيد المعالجة'}</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="فضاء المتربص — المنصة" />

            <div className="space-y-6">
                <Alert type="info" title="فضاء المتربص الشخصي">
                    أهلاً بك في منصتك التكوينية. يمكنك هنا متابعة مسارك التكويني، الاطلاع على معلومات تسجيلك، واجتياز الاختبارات التقييمية الإلكترونية في المواعيد المحددة.
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card
                        title="المعلومات الشخصية والتكوينية"
                        subtitle="بياناتك المسجلة بمؤسسة التكوين المهني"
                    >
                        <div className="space-y-3 text-xs">
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">الاسم الكامل:</span>
                                <span className="font-bold text-slate-800 dark:text-slate-100">{user.name}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">رقم جواز السفر:</span>
                                <span className="font-bold font-mono text-slate-800 dark:text-slate-100">{trainee?.passport_number || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">المؤسسة التكوينية:</span>
                                <span className="font-bold text-slate-800 dark:text-slate-100">{trainee?.etablissement?.Nom || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">الولاية:</span>
                                <span className="font-bold text-slate-800 dark:text-slate-100">{trainee?.wilaya?.Nom || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="text-slate-500">حالة التسجيل:</span>
                                <Badge variant={trainee?.status === 'ACTIVE' ? 'success' : 'info'}>
                                    {trainee?.status || 'مسجل'}
                                </Badge>
                            </div>
                        </div>
                    </Card>

                    <Card
                        title="الاختبارات الإلكترونية والتقييمات"
                        subtitle="بوابة الاختبارات المقررة"
                    >
                        <div className="flex flex-col items-center justify-center py-8 text-center text-slate-400">
                            <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mb-3" />
                            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">لا توجد اختبارات مجدولة حالياً</p>
                            <p className="text-[11px] text-slate-400 mt-1 max-w-xs">
                                سيتم إشعارك فور إطلاق الاختبارات التقييمية من طرف الإدارة المركزية
                            </p>
                        </div>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
