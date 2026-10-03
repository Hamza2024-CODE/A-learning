import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';
import { LogIn, Lock, Mail, ShieldAlert } from 'lucide-react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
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
            <Head title="تسجيل الدخول — المنصة المؤسسية" />

            <div className="mb-6 text-center">
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    تسجيل الدخول الموحد
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    أدخل بيانات حسابك المعتمد للولوج إلى فضاء العمل المخصص لك
                </p>
            </div>

            {status && (
                <div className="mb-4 text-xs font-semibold p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <InputLabel htmlFor="email" value="البريد الإلكتروني / اسم المستخدم" className="text-xs font-bold mb-1" />

                    <div className="relative">
                        <TextInput
                            id="email"
                            type="text"
                            name="email"
                            value={data.email}
                            className="block w-full pe-3 ps-10 text-sm"
                            autoComplete="username"
                            isFocused={true}
                            placeholder="user@mfep.gov.dz أو اسم المستخدم"
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                            <Mail className="w-4 h-4" />
                        </div>
                    </div>

                    <InputError message={errors.email} className="mt-1 text-xs" />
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
                            type="password"
                            name="password"
                            value={data.password}
                            className="block w-full pe-3 ps-10 text-sm"
                            autoComplete="current-password"
                            placeholder="••••••••"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-slate-400">
                            <Lock className="w-4 h-4" />
                        </div>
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
                    <PrimaryButton className="w-full justify-center py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-sm font-bold gap-2" disabled={processing}>
                        <LogIn className="w-4 h-4" />
                        <span>تسجيل الدخول</span>
                    </PrimaryButton>
                </div>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 text-center text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    ولوج مقيّد للجهات المخولة فقط طبقاً للتشريع الساري
                </span>
            </div>
        </GuestLayout>
    );
}
