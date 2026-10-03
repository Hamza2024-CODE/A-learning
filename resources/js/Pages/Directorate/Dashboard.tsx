import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { ShieldAlert, Building2, Users, MapPin } from 'lucide-react';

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
                            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                                لوحة قيادة مديرية التكوين المهني (DFEP)
                            </h2>
                            <Badge variant="warning">DIRECTORATE_ADMIN</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            المسؤول: <span className="font-bold text-slate-700 dark:text-slate-200">{user.name}</span> — مديرية الولاية
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-200">
                            <MapPin className="w-4 h-4 text-amber-600" />
                            <span>نطاق الولاية: {wilaya ? `${wilaya.Code} - ${wilaya.Nom}` : 'غير محدد'}</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة مديرية التكوين المهني — الولاية" />

            <div className="space-y-6">
                <Alert type="warning" title="نطاق العزل الولائي الصارم (Directorate Scope)">
                    أنت مسجل كمسؤول مديرية التكوين والتعليم المهنيين لولاية <span className="font-bold">{wilaya?.Nom || '—'}</span>. النظام يقيدك برؤية ومتابعة المؤسسات والمتربصين التابعين لولايتك فقط، ولا يسمح بالوصول لأي مؤسسة خارج هذه الولاية.
                </Alert>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">المؤسسات التابعة للولاية</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.etablissementsCount}</p>
                                <span className="text-[11px] text-slate-400">مركز ومعهد تكويني بالولاية</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500">المتربصون المسجلون بالولاية</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">{stats.traineesCount}</p>
                                <span className="text-[11px] text-slate-400">متربص في معاهد الولاية</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
