import InstitutionalLogo from '@/Components/InstitutionalLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-100 via-slate-50 to-emerald-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-800 dark:text-slate-100">
            <div className="w-full sm:max-w-md flex flex-col items-center mb-6">
                <Link href="/" className="transition hover:opacity-90">
                    <InstitutionalLogo className="w-14 h-14" />
                </Link>
            </div>

            <div className="w-full sm:max-w-md bg-white dark:bg-slate-800/90 shadow-xl shadow-slate-200/50 dark:shadow-black/40 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-8 backdrop-blur-sm">
                {children}
            </div>

            <div className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400 flex flex-col gap-1">
                <span>وزارة التكوين والتعليم المهنيين — الجمهورية الجزائرية الديمقراطية الشعبية</span>
                <span>برنامج الشراكة والتبادل التكويني مع دولة النيجر الشقيقة</span>
            </div>
        </div>
    );
}
