import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/Types';
import { Head, usePage } from '@inertiajs/react';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { 
    User, 
    ShieldCheck, 
    Sparkles, 
    KeyRound, 
    Mail, 
    Building2, 
    MapPin, 
    Clock, 
    Shield
} from 'lucide-react';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    const user = usePage<PageProps>().props.auth.user;

    const roleLabels: Record<string, string> = {
        'SUPER_ADMIN': 'مدير النظام العام',
        'MINISTRY_ADMIN': 'مسؤول الإدارة المركزية بالوزارة',
        'DIRECTORATE_ADMIN': 'مديرية التكوين المهني (DFEP)',
        'INSTITUTION_ADMIN': 'إدارة المؤسسة التكوينية',
        'TRAINEE': 'متربص دولة النيجر الشقيقة',
    };

    return (
        <AuthenticatedLayout>
            <Head title="الملف الشخصي وإعدادات الأمان" />

            <div className="space-y-6">
                
                {/* 1. Top Disera Royal Purple Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-brand-600 to-purple-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-brand-500/30 border-2 border-white/20 shrink-0">
                                {user.name ? user.name.charAt(0) : 'U'}
                            </div>
                            <div className="text-right">
                                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-1.5 backdrop-blur-md">
                                    <Sparkles className="w-3 h-3 text-brand-300" />
                                    <span>{(user.role && roleLabels[user.role]) || user.role}</span>
                                </div>
                                <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                                    {user.name}
                                </h1>
                                <p className="text-xs text-purple-200/80 font-mono mt-0.5">
                                    اسم الدخول: {user.username || user.email}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-auto bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs text-purple-100">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            <span>جلسة عمل مؤمنة بنظام التشفير الحكومي</span>
                        </div>
                    </div>
                </div>

                {/* 2. Main Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Forms Column (8 cols) */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* Profile Info Card */}
                        <div className="p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                            />
                        </div>

                        {/* Password Card */}
                        <div className="p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                            <UpdatePasswordForm />
                        </div>

                    </div>

                    {/* Account Security & Overview Column (4 cols) */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* Account Details Card */}
                        <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-4">
                            <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-white/5">
                                <Shield className="w-5 h-5 text-brand-600" />
                                <h3 className="text-xs font-black text-zinc-900 dark:text-white">
                                    بيانات الاعتماد الوظيفي
                                </h3>
                            </div>

                            <div className="space-y-3 text-xs">
                                <div>
                                    <span className="text-[10px] text-zinc-400 block">الدور المعتمد</span>
                                    <span className="font-bold text-zinc-800 dark:text-zinc-200">
                                        {(user.role && roleLabels[user.role]) || user.role}
                                    </span>
                                </div>

                                <div>
                                    <span className="text-[10px] text-zinc-400 block">اسم المستخدم (المعرف)</span>
                                    <span className="font-mono text-zinc-800 dark:text-zinc-200 font-bold">
                                        {user.username || '—'}
                                    </span>
                                </div>

                                <div>
                                    <span className="text-[10px] text-zinc-400 block">حالة الحساب</span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full mt-1">
                                        نشط وموثق
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Security Guidelines */}
                        <div className="p-5 rounded-3xl bg-linear-to-br from-purple-50 to-indigo-50/50 dark:from-purple-950/30 dark:to-indigo-950/20 border border-purple-200/60 dark:border-purple-800/30 space-y-2 text-xs">
                            <h4 className="font-bold text-purple-900 dark:text-purple-200">إرشادات السلامة الرقمية</h4>
                            <p className="text-[11px] text-purple-800/80 dark:text-purple-300/80 leading-relaxed">
                                تقع على عاتق المستخدم مسؤولية الحفاظ على سرية حسابه وكلمة مروره وعدم مشاركتها مع أي جهة، حيث يتم تسجيل كافة العمليات والتعديلات في سجل التدقيق الأمني المباشر.
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </AuthenticatedLayout>
    );
}
