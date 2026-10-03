import React, { FormEventHandler, useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import LiveClock from '@/Components/LiveClock';
import { Head, Link, useForm } from '@inertiajs/react';
import { 
    LogIn, 
    Lock, 
    User, 
    Eye, 
    EyeOff, 
    ShieldCheck, 
    AlertCircle, 
    ArrowRight,
    Loader2,
    Home,
    KeyRound
} from 'lucide-react';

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

    const fillCredentials = (username: string, pass: string = 'Admin@Nj2026!') => {
        setData(prev => ({
            ...prev,
            username,
            password: pass,
        }));
    };

    return (
        <div className="min-h-screen bg-[#0F0B1A] text-zinc-900 dark:text-zinc-100 flex flex-col justify-between font-sans selection:bg-brand-500 selection:text-white relative overflow-hidden" dir="rtl">
            <Head title="تسجيل الدخول الموحد — المنظومة الوطنية لمتابعة متربصي دولة النيجر" />

            {/* Ambient Background with Control Center Image & Purple Light Orbs */}
            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
                <img 
                    src="/images/hero-bg.jpg" 
                    alt="خلفية المنظومة" 
                    className="w-full h-full object-cover filter blur-[2px] opacity-15 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F0B1A]/95 via-[#171226]/90 to-[#0F0B1A]" />
                <div className="absolute top-1/4 right-1/4 w-[36rem] h-[36rem] bg-brand-600/15 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-1/4 w-[36rem] h-[36rem] bg-purple-700/15 rounded-full blur-3xl" />
            </div>

            {/* Floating Top Navbar (WorldSkills Capsule Style) */}
            <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 z-20">
                <div className="rounded-full bg-white/95 dark:bg-[#171226]/95 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-xl px-4 sm:px-6 py-2.5 flex items-center justify-between">
                    
                    {/* Official Ministry Logo */}
                    <Link href="/" className="flex items-center gap-3 group focus:outline-hidden">
                        <div className="p-1 rounded-full bg-white shadow-xs border border-zinc-200 dark:border-white/20 hover:scale-105 transition-transform">
                            <img 
                                src="/images/ministry-logo.png" 
                                alt="وزارة التكوين والتعليم المهنيين" 
                                className="h-9 sm:h-11 w-auto object-contain"
                            />
                        </div>
                    </Link>

                    {/* Clock & Back to Home */}
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:inline-flex">
                            <LiveClock variant="card" showDate={false} className="py-1 px-3 text-xs rounded-full border-zinc-200 dark:border-white/10" />
                        </div>

                        <Link
                            href="/"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-white/10 dark:hover:bg-white/15 text-zinc-800 dark:text-zinc-200 text-xs font-bold transition-all"
                        >
                            <Home className="w-3.5 h-3.5" />
                            <span>الرئيسية</span>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Center Login Container */}
            <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 z-10">
                <div className="w-full max-w-lg">
                    
                    {/* Grand Chrome Glass Login Card */}
                    <div className="rounded-[2.5rem] bg-white/95 dark:bg-[#171226]/95 backdrop-blur-2xl border-2 border-white/80 dark:border-white/10 shadow-2xl shadow-black/40 p-7 sm:p-10 text-right">
                        
                        {/* Header within Card */}
                        <div className="text-center mb-8">
                            <div className="inline-flex p-3 rounded-2xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800/80 text-brand-600 dark:text-brand-400 mb-3 shadow-xs">
                                <KeyRound className="w-7 h-7" />
                            </div>
                            
                            <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
                                تسجيل الدخول الموحد
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                                المنظومة الوطنية لمتابعة وتقييم متربصي دولة النيجر الشقيقة
                            </p>
                        </div>

                        {/* Status Message */}
                        {status && (
                            <div className="mb-6 p-3.5 rounded-2xl bg-brand-50 dark:bg-brand-950/50 border border-brand-200 dark:border-brand-800 text-xs font-bold text-brand-700 dark:text-brand-300 text-center">
                                {status}
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={submit} className="space-y-4">
                            
                            {/* Username or Email */}
                            <div>
                                <InputLabel htmlFor="username" value="اسم المستخدم أو البريد الإلكتروني" className="text-xs font-black text-zinc-700 dark:text-zinc-300 mb-1.5" />
                                <div className="relative">
                                    <TextInput
                                        id="username"
                                        type="text"
                                        name="username"
                                        value={data.username}
                                        className="block w-full pe-3 ps-11 text-sm rounded-2xl border-zinc-200 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent py-3"
                                        autoComplete="username"
                                        placeholder="اسم المستخدم أو البريد الإلكتروني"
                                        onChange={(e) => setData('username', e.target.value)}
                                        required
                                    />
                                    <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-zinc-400">
                                        <User className="w-4 h-4" />
                                    </div>
                                </div>
                                <InputError message={errors.username} className="mt-1 text-xs" />
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <InputLabel htmlFor="password" value="كلمة المرور" className="text-xs font-black text-zinc-700 dark:text-zinc-300" />
                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-[11px] text-brand-600 dark:text-brand-400 hover:underline font-bold"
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
                                        className="block w-full pe-10 ps-11 text-sm rounded-2xl border-zinc-200 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent py-3"
                                        autoComplete="current-password"
                                        placeholder="••••••••"
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                    />
                                    <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-zinc-400">
                                        <Lock className="w-4 h-4" />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 end-0 flex items-center pe-3.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                                        tabIndex={-1}
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                <InputError message={errors.password} className="mt-1 text-xs" />
                            </div>

                            {/* Remember Me */}
                            <div className="flex items-center justify-between pt-1">
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData('remember', (e.target.checked || false) as false)
                                        }
                                    />
                                    <span className="text-xs text-zinc-600 dark:text-zinc-400 font-bold">
                                        تذكر تسجيل الدخول
                                    </span>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-brand-600 via-purple-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-black text-sm shadow-xl shadow-brand-600/30 hover:shadow-brand-600/50 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all duration-200"
                                >
                                    {processing ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            <span>جاري التحقق من البيانات...</span>
                                        </>
                                    ) : (
                                        <>
                                            <LogIn className="w-4 h-4" />
                                            <span>الدخول إلى الحساب</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        {/* Quick Test Roles Selector */}
                        <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-white/10">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-[11px] font-bold text-zinc-400">
                                <span>تجربة فورية حسب الدور (فحص النظام):</span>
                                <span className="text-[10px] text-purple-300 font-mono bg-purple-950/80 px-2.5 py-1 rounded-lg border border-purple-500/30 flex items-center gap-1.5">
                                    <span className="text-zinc-400 font-sans">كلمة المرور:</span>
                                    <strong className="text-white tracking-wider">Admin@Nj2026!</strong>
                                </span>
                            </div>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('superadmin')}
                                    className="p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200/60 dark:border-white/10 transition-colors text-center"
                                >
                                    مدير النظام العام
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('ministry')}
                                    className="p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200/60 dark:border-white/10 transition-colors text-center"
                                >
                                    مسؤول الوزارة
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('directorate_16')}
                                    className="p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200/60 dark:border-white/10 transition-colors text-center"
                                >
                                    مديرية الجزائر DFEP
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('inst_admin_1')}
                                    className="p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200/60 dark:border-white/10 transition-colors text-center"
                                >
                                    مدير المعهد التكويني
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('NE1234567')}
                                    className="p-2 rounded-xl bg-zinc-100 dark:bg-white/5 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-300 font-bold border border-zinc-200/60 dark:border-white/10 transition-colors text-center col-span-2 sm:col-span-1"
                                >
                                    متربص نيجيري
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            {/* Clean Official Footer */}
            <footer className="py-4 text-center text-[11px] text-zinc-400 z-10">
                <p>الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين © {new Date().getFullYear()}</p>
            </footer>
        </div>
    );
}
