import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { Building2, Users, MapPin, ArrowLeft } from 'lucide-react';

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
    };
}

export default function DirectorateDashboard({ wilaya, stats }: Props) {
    const user = usePage<PageProps>().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                                لوحة قيادة مديرية التكوين المهني (DFEP)
                            </h2>
                            <Badge variant="warning">مستوى المديرية الولائية</Badge>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            المسؤول: <span className="font-bold text-zinc-700 dark:text-zinc-200">{user.name}</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-xs font-semibold text-brand-700 dark:text-brand-300">
                            <MapPin className="w-4 h-4 text-brand-600" />
                            <span>نطاق الولاية: {wilaya ? `${wilaya.Code} - ${wilaya.Nom}` : 'غير محدد'}</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة مديرية التكوين المهني — الولاية" />

            <div className="space-y-6">
                <Alert type="info" title="نطاق العزل الولائي الصارم">
                    أنت مسجل كمسؤول مديرية التكوين والتعليم المهنيين لولاية <span className="font-bold">{wilaya?.Nom || '—'}</span>. النظام يقيدك حصرياً بمتابعة المؤسسات والمتربصين التابعين لولايتك فقط.
                </Alert>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">المؤسسات التابعة للولاية</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{stats.etablissementsCount}</p>
                                <span className="text-[11px] text-zinc-400">مركز ومعهد تكويني معتمد</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">المتربصون المسجلون بالولاية</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{stats.traineesCount}</p>
                                <span className="text-[11px] text-brand-600 dark:text-brand-400 font-medium">متربص في معاهد الولاية</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Direct Action Hub */}
                <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <Users className="w-5 h-5 text-brand-600" />
                            سجل متربصي الولاية
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            فحص ملفات جميع المتربصين التابعين للمؤسسات التكوينية بولايتك، معاينة الوثائق والجوازات عبر النافذة الجانبية.
                        </p>
                    </div>

                    <Link
                        href="/trainees"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all shrink-0"
                    >
                        <span>تصفح سجل متربصي الولاية</span>
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
