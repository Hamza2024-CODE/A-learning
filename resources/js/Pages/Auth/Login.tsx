import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';
import { LogIn, Lock, User, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="تسجيل الدخول الموحد — المنصة المؤسسية" />

            <div className="mb-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 mb-3 shadow-xs">
                    <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    تسجيل الدخول الموحد
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    أدخل بيانات حسابك المعتمد للولوج المباشر إلى فضاء عملك
                </p>
            </div>

            {status && (
                <div className="mb-4 text-xs font-semibold p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                    {status}
                </div>
            )}

            {errors.username && (
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errors.username}</span>
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <InputLabel htmlFor="username" value="اسم المستخدم أو البريد الإلكتروني" className="text-xs font-bold mb-1" />

                    <div className="relative">
                        <TextInput
                            id="username"
                            type="text"
                            name="username"
                            value={data.username}
                            className="block w-full pe-3 ps-10 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                            autoComplete="username"
                            isFocused={true}
                            placeholder="superadmin أو اسم المستخدم"
                            onChange={(e) => setData('username', e.target.value)}
                        />
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                            <User className="w-4 h-4" />
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1">
                        <InputLabel htmlFor="password" value="كلمة المرور" className="text-xs font-bold" />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xs text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 hover:underline"
                            >
                                نسيت كلمة المرور؟
                            </Link>
                        )}
                    </div>

                    <div className="relative">
                        <TextInput
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            className="block w-full pe-10 ps-10 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                            autoComplete="current-password"
                            placeholder="••••••••"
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

                <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData(
                                    'remember',
                                    (e.target.checked || false) as false,
                                )
                            }
                        />
                        <span className="text-xs text-slate-600 dark:text-slate-400">
                            تذكر تسجيل الدخول
                        </span>
                    </label>
                </div>

                <div className="pt-2">
                    <PrimaryButton
                        className="w-full justify-center py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-sm font-bold gap-2 disabled:opacity-50"
                        disabled={processing}
                    >
                        <LogIn className="w-4 h-4" />
                        <span>{processing ? 'جاري التحقق...' : 'تسجيل الدخول'}</span>
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
