import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { KeyRound, ShieldAlert, CheckCircle2, Lock, Eye, EyeOff } from 'lucide-react';

export default function ChangePassword({
    mustChange,
    warning,
    status,
}: {
    mustChange: boolean;
    warning?: string;
    status?: string;
}) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.change.update'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="تغيير كلمة المرور — المنصة المؤسسية" />

            <div className="mb-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 mb-3 shadow-xs">
                    <KeyRound className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {mustChange ? 'تغيير كلمة المرور الإلزامي' : 'تحديث كلمة المرور'}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {mustChange
                        ? 'لحماية حسابك وبيانات النظام، يجب تعيين كلمة مرور قوية جديدة للمتابعة.'
                        : 'أدخل كلمة المرور الحالية ثم كلمة المرور الجديدة.'}
                </p>
            </div>

            {warning && (
                <div className="mb-4 flex items-start gap-2.5 text-xs font-semibold p-3.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                    <span>{warning}</span>
                </div>
            )}

            {status && (
                <div className="mb-4 text-xs font-semibold p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <InputLabel htmlFor="current_password" value="كلمة المرور الحالية" className="text-xs font-bold mb-1" />
                    <div className="relative">
                        <TextInput
                            id="current_password"
                            type="password"
                            name="current_password"
                            value={data.current_password}
                            className="block w-full pe-3 ps-10 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                            autoComplete="current-password"
                            placeholder="كلمة المرور الحالية"
                            onChange={(e) => setData('current_password', e.target.value)}
                        />
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                            <Lock className="w-4 h-4" />
                        </div>
                    </div>
                    <InputError message={errors.current_password} className="mt-1 text-xs" />
                </div>

                <div>
                    <InputLabel htmlFor="password" value="كلمة المرور الجديدة" className="text-xs font-bold mb-1" />
                    <div className="relative">
                        <TextInput
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            className="block w-full pe-10 ps-10 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                            autoComplete="new-password"
                            placeholder="8 أحرف على الأقل تشمل أرقاماً وأحرفاً"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                            <Lock className="w-4 h-4" />
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                            tabIndex={-1}
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                    <InputError message={errors.password} className="mt-1 text-xs" />
                </div>

                <div>
                    <InputLabel htmlFor="password_confirmation" value="تأكيد كلمة المرور الجديدة" className="text-xs font-bold mb-1" />
                    <div className="relative">
                        <TextInput
                            id="password_confirmation"
                            type={showPassword ? 'text' : 'password'}
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="block w-full pe-3 ps-10 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                            autoComplete="new-password"
                            placeholder="أعد إدخال كلمة المرور الجديدة"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                        />
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                            <Lock className="w-4 h-4" />
                        </div>
                    </div>
                    <InputError message={errors.password_confirmation} className="mt-1 text-xs" />
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                    <p className="font-bold text-slate-700 dark:text-slate-300">متطلبات الأمان:</p>
                    <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>ألا تقل كلمة المرور عن 8 خانات.</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>أن تحتوي على مزيج من الحروف والأرقام.</span>
                    </div>
                </div>

                <div className="pt-2">
                    <PrimaryButton
                        className="w-full justify-center py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-sm font-bold gap-2 disabled:opacity-50"
                        disabled={processing}
                    >
                        <span>{processing ? 'جاري الحفظ...' : 'حفظ كلمة المرور ومتابعة الدخول'}</span>
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
