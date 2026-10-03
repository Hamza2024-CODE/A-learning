import React, { FormEventHandler, useState } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InstitutionalLogo from '@/Components/InstitutionalLogo';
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
    Building2, 
    CheckCircle2, 
    GraduationCap, 
    ArrowRight,
    Loader2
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

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-[#F8FAFC] flex flex-col font-sans select-none" dir="rtl">
            <Head title="تسجيل الدخول الموحد — المنصة المؤسسية" />

            {/* Top National Ribbon */}
            <header className="bg-brand-950 text-brand-100 text-[11px] py-2 px-4 sm:px-8 flex items-center justify-between border-b border-brand-900/60 shadow-xs">
                <div className="flex items-center gap-2 font-medium">
                    <span className="w-2 h-2 rounded-full bg-brand-500 animate-ping inline-block" />
                    <span>الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين</span>
                </div>
                <LiveClock />
            </header>

            {/* Main Interactive Login Section */}
            <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10 relative overflow-hidden">
                
                {/* Background Ambient Glows */}
                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand-600/15 dark:bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-brand-800/10 dark:bg-brand-900/25 rounded-full blur-3xl pointer-events-none" />

                <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
                    
                    {/* Right Column: Institutional Identity & Presentation */}
                    <div className="lg:col-span-6 space-y-6 text-right">
                        
                        {/* Official Ministry Logo */}
                        <div className="inline-block p-2 rounded-2xl bg-white/90 dark:bg-[#171226]/90 border border-zinc-200 dark:border-[#2D2247] shadow-sm">
                            <InstitutionalLogo className="h-14 sm:h-16" showText={false} variant="image-only" />
                        </div>

                        <div className="space-y-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                البوابة الرقمية المعتمدة
                            </span>

                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight">
                                تسجيل الدخول الموحد للمنظومة الوطنية
                            </h1>

                            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                                فضاء موحد يتيح لجميع المتدخلين (الإدارة المركزية، مديريات التكوين DFEP، المؤسسات التكوينية، والمتربصين) الولوج الآمن ومتابعة ملفات التكوين والامتحانات الإلكترونية.
                            </p>
                        </div>

                        {/* Institutional Highlights */}
                        <div className="space-y-3 pt-2">
                            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs">
                                <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 shrink-0">
                                    <Building2 className="w-5 h-5" />
                                </div>
                                <div className="text-xs">
                                    <p className="font-bold text-zinc-900 dark:text-white">ربط مؤسسي مباشر</p>
                                    <p className="text-zinc-500 dark:text-zinc-400">تغطية شاملة لـ 58 ولاية و2046 مؤسسة ومعهد تكويني عبر القطر الوطني</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-[#2D2247] shadow-xs">
                                <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 shrink-0">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <div className="text-xs">
                                    <p className="font-bold text-zinc-900 dark:text-white">برنامج التعاون الدولي</p>
                                    <p className="text-zinc-500 dark:text-zinc-400">متابعة دقيقة وتقييم دوري لمتربصي دولة النيجر الشقيقة بالجزائر</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Left Column: Glassmorphic High-End Login Card */}
                    <div className="lg:col-span-6">
                        <div className="bg-white/95 dark:bg-[#171226]/95 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-zinc-200/80 dark:border-[#2D2247] shadow-2xl shadow-brand-900/10 space-y-6">
                            
                            {/* Card Header */}
                            <div className="text-center pb-2 border-b border-zinc-100 dark:border-[#2D2247]">
                                <h2 className="text-xl font-black text-zinc-900 dark:text-white">
                                    ولوج المستخدمين
                                </h2>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                    أدخل اسم المستخدم أو البريد الإلكتروني وكلمة المرور
                                </p>
                            </div>

                            {status && (
                                <div className="text-xs font-semibold p-3.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-700 dark:text-brand-300">
                                    {status}
                                </div>
                            )}

                            {errors.username && (
                                <div className="flex items-center gap-2 text-xs font-semibold p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400">
                                    <AlertCircle className="w-4 h-4 shrink-0" />
                                    <span>{errors.username}</span>
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-4">
                                {/* Username Input */}
                                <div>
                                    <InputLabel htmlFor="username" value="اسم المستخدم أو البريد الإلكتروني" className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5" />

                                    <div className="relative">
                                        <TextInput
                                            id="username"
                                            type="text"
                                            name="username"
                                            value={data.username}
                                            className="block w-full pe-3 ps-10 text-sm rounded-xl border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                                            autoComplete="username"
                                            isFocused={true}
                                            placeholder="اسم المستخدم (Username)"
                                            onChange={(e) => setData('username', e.target.value)}
                                            required
                                        />
                                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-zinc-400">
                                            <User className="w-4 h-4" />
                                        </div>
                                    </div>
                                </div>

                                {/* Password Input */}
                                <div>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <InputLabel htmlFor="password" value="كلمة المرور" className="text-xs font-bold text-zinc-700 dark:text-zinc-300" />
                                        {canResetPassword && (
                                            <Link
                                                href={route('password.request')}
                                                className="text-xs text-brand-600 dark:text-brand-400 hover:underline font-semibold"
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
                                            className="block w-full pe-10 ps-10 text-sm rounded-xl border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                                            autoComplete="current-password"
                                            placeholder="••••••••"
                                            onChange={(e) => setData('password', e.target.value)}
                                            required
                                        />
                                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none text-zinc-400">
                                            <Lock className="w-4 h-4" />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 end-0 flex items-center pe-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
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
                                        <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                                            تذكر تسجيل الدخول
                                        </span>
                                    </label>
                                </div>

                                {/* Primary Login Button */}
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-bold text-sm shadow-lg shadow-brand-600/30 hover:shadow-brand-600/50 disabled:opacity-50 transition-all duration-200"
                                    >
                                        {processing ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                <span>جاري التحقق...</span>
                                            </>
                                        ) : (
                                            <>
                                                <LogIn className="w-4 h-4" />
                                                <span>تسجيل الدخول</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>

                            {/* Back to Home Link */}
                            <div className="pt-2 text-center border-t border-zinc-100 dark:border-[#2D2247]">
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-brand-600 dark:hover:text-brand-400 font-semibold transition-colors"
                                >
                                    <ArrowRight className="w-3.5 h-3.5" />
                                    <span>العودة إلى الصفحة الرئيسية للمنصة</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Official Footer */}
            <footer className="py-4 text-center text-xs text-zinc-500 dark:text-zinc-400 border-t border-zinc-200/80 dark:border-[#2D2247] bg-white/50 dark:bg-[#171226]/50">
                <p>جميع الحقوق محفوظة © {new Date().getFullYear()} وزارة التكوين والتعليم المهنيين — الجمهورية الجزائرية الديمقراطية الشعبية</p>
            </footer>
        </div>
    );
}
