import React, { useState, useEffect, FormEventHandler } from 'react';
import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';
import { 
    Mail, 
    Lock, 
    Eye, 
    EyeOff, 
    LogIn, 
    Globe, 
    ChevronDown, 
    Loader2, 
    ShieldCheck, 
    User,
    CheckCircle2,
    Sparkles
} from 'lucide-react';

export default function Login({ status, canResetPassword }: { status?: string; canResetPassword?: boolean }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [selectedLang, setSelectedLang] = useState('ar');

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    const fillCredentials = (roleUsername: string) => {
        setData({
            username: roleUsername,
            password: 'Admin@Nj2026!',
            remember: true,
        });
    };

    return (
        <div 
            className="min-h-screen w-full relative flex items-center justify-center p-4 sm:p-6 lg:p-10 font-sans selection:bg-blue-600 selection:text-white overflow-hidden bg-[#2D5BFF]"
            dir="rtl"
        >
            <Head title="تسجيل الدخول — المنظومة الوطنية الموحدة" />

            {/* Geometric Pattern Background (Matches User Design Reference) */}
            <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="ocula-geo-pattern" width="120" height="120" patternUnits="userSpaceOnUse">
                            {/* Circle */}
                            <circle cx="30" cy="30" r="18" fill="white" />
                            {/* Rotated Diamond */}
                            <rect x="80" y="20" width="22" height="22" transform="rotate(45 91 31)" fill="white" />
                            {/* Quarter Arc */}
                            <path d="M 10 90 A 20 20 0 0 1 30 110 L 10 110 Z" fill="white" />
                            {/* Half Circle */}
                            <path d="M 75 90 A 15 15 0 0 1 105 90 Z" fill="white" />
                            {/* Soft pill */}
                            <rect x="50" y="55" width="20" height="10" rx="5" fill="white" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#ocula-geo-pattern)" />
                </svg>
            </div>

            {/* Subtle Gradient Overlays for Depth */}
            <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/40 rounded-full blur-3xl pointer-events-none" />

            {/* Main Central Card Container */}
            <div className="relative z-10 w-full max-w-5xl bg-white text-zinc-900 rounded-[32px] sm:rounded-[40px] shadow-2xl overflow-hidden border border-white/40">
                <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
                    
                    {/* LEFT COLUMN: Modern Geometric Illustration & Official Brand */}
                    <div className="lg:col-span-6 bg-gradient-to-b from-[#F4F7FF] via-[#EEF3FF] to-[#E5EDFF] p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-e border-blue-100/80 relative overflow-hidden">
                        
                        {/* Brand Header */}
                        <div className="flex items-center gap-3 relative z-10">
                            <div className="h-10 w-auto bg-white p-1.5 rounded-2xl shadow-sm border border-blue-100 flex items-center justify-center">
                                <img 
                                    src="/images/ministry-logo-trimmed.png" 
                                    alt="شعار وزارة التكوين والتعليم المهنيين" 
                                    className="h-7 w-auto object-contain"
                                />
                            </div>
                            <div className="text-right">
                                <span className="text-xs font-black text-[#1E3A8A] block leading-tight">
                                    الجمهورية الجزائرية الديمقراطية الشعبية
                                </span>
                                <span className="text-[10px] text-zinc-500 font-semibold">
                                    وزارة التكوين والتعليم المهنيين
                                </span>
                            </div>
                        </div>

                        {/* High-Fidelity Modern Geometric Vector Illustration */}
                        <div className="my-6 flex items-center justify-center relative z-10">
                            <svg 
                                viewBox="0 0 460 380" 
                                className="w-full max-w-[380px] h-auto drop-shadow-md select-none"
                                fill="none" 
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <defs>
                                    {/* Grid Pattern for the big half-circle */}
                                    <pattern id="grid-pattern" width="12" height="12" patternUnits="userSpaceOnUse">
                                        <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#2D5BFF" strokeWidth="1" strokeOpacity="0.4" />
                                    </pattern>

                                    {/* Dotted pattern for character dress */}
                                    <pattern id="speckle-pattern" width="16" height="16" patternUnits="userSpaceOnUse">
                                        <path d="M3 4 L6 3 M11 12 L14 10 M10 4 L13 6 M2 12 L4 14" stroke="#4B77FF" strokeWidth="1.5" strokeLinecap="round" />
                                    </pattern>
                                </defs>

                                {/* Base geometric blocks & steps */}
                                <rect x="230" y="240" width="120" height="140" fill="#2563EB" rx="4" />
                                <polygon points="170,380 230,240 230,380" fill="#60A5FA" />
                                <rect x="90" y="320" width="80" height="60" fill="#93C5FD" rx="4" />

                                {/* Upper horizontal beam with resting sphere */}
                                <rect x="90" y="140" width="130" height="18" fill="#7FA9FF" rx="4" />
                                <circle cx="98" cy="128" r="12" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />

                                {/* Large Geometric Arch with Grid Texture */}
                                <path 
                                    d="M 150 190 A 90 90 0 0 1 240 100 L 240 190 Z" 
                                    fill="#2563EB" 
                                />
                                <path 
                                    d="M 150 190 A 90 90 0 0 1 240 100 L 240 190 Z" 
                                    fill="url(#grid-pattern)" 
                                />

                                {/* Lower seated collaborator character */}
                                {/* Hair */}
                                <circle cx="118" cy="272" r="10" fill="#1E293B" />
                                <circle cx="124" cy="286" r="6" fill="#1E293B" />
                                {/* Face */}
                                <circle cx="132" cy="292" r="8" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2" />
                                {/* Blue geometric body */}
                                <path d="M 124 300 L 155 315 L 140 365 L 115 350 Z" fill="#2D5BFF" rx="4" />
                                {/* Arms extending towards block */}
                                <path d="M 148 312 L 180 325 L 195 305" stroke="#2D5BFF" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
                                {/* Textured pants */}
                                <path d="M 115 350 L 140 365 L 180 375 L 170 380 L 110 380 Z" fill="#EFF6FF" stroke="#2D5BFF" strokeWidth="2" />
                                <path d="M 115 350 L 140 365 L 180 375 L 170 380 L 110 380 Z" fill="url(#grid-pattern)" />
                                {/* Dark shoes */}
                                <rect x="95" y="372" width="22" height="10" rx="3" fill="#1E293B" />

                                {/* Standing character on top of geometric plinth */}
                                {/* Hair bun */}
                                <circle cx="270" cy="142" r="9" fill="#1E293B" />
                                <circle cx="275" cy="154" r="5" fill="#1E293B" />
                                {/* Face */}
                                <circle cx="265" cy="160" r="7" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2" />
                                {/* Flowing patterned smock/dress */}
                                <path d="M 258 175 L 290 175 L 320 280 L 235 280 Z" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
                                <path d="M 258 175 L 290 175 L 320 280 L 235 280 Z" fill="url(#speckle-pattern)" />
                                {/* Extended arms reaching to adjust the arch */}
                                <path d="M 268 185 L 230 195 L 220 185" stroke="#2D5BFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M 280 185 L 245 205 L 235 200" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M 280 185 L 245 205 L 235 200" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                {/* Dark boots */}
                                <path d="M 240 280 L 255 280 L 265 300 L 235 300 Z" fill="#1E293B" />
                                <path d="M 285 280 L 305 280 L 315 300 L 280 300 Z" fill="#1E293B" />
                            </svg>
                        </div>

                        {/* Motivational Program Banner */}
                        <div className="relative z-10 text-center sm:text-right bg-white/70 backdrop-blur-md p-3.5 rounded-2xl border border-blue-200/60 shadow-xs">
                            <span className="text-[11px] font-black text-[#1E3A8A] block">
                                برنامج التبادل التكويني الجزائري — النيجيري
                            </span>
                            <span className="text-[10px] text-zinc-500 font-medium">
                                تكوين مهني نوعي ومتابعة بيداغوجية موحدة ومعتمدة رسمياً
                            </span>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Sign In Form (Exact Typography & Fields as in Reference Image) */}
                    <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-white">
                        
                        {/* Top Utility Row (Language Selector) */}
                        <div className="flex items-center justify-between pb-4">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-700 bg-zinc-50">
                                <Globe className="w-3.5 h-3.5 text-blue-600" />
                                <span>العربية (الجزائر)</span>
                            </div>

                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                                <span>خادم آمن ومحمي</span>
                            </span>
                        </div>

                        {/* Headings */}
                        <div className="my-3 space-y-1.5">
                            <span className="text-[11px] font-black tracking-widest text-[#2D5BFF] uppercase block">
                                START YOUR JOURNEY
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
                                تسجيل الدخول للمنظومة
                            </h2>
                            <p className="text-xs text-zinc-500">
                                ليس لديك حساب معتمد؟{' '}
                                <Link 
                                    href="/forgot-password" 
                                    className="font-bold text-[#2D5BFF] hover:underline"
                                >
                                    طلب المساعدة والدعم الفني
                                </Link>
                            </p>
                        </div>

                        {/* Status Message */}
                        {status && (
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-bold mb-3 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span>{status}</span>
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={submit} className="space-y-4 my-2">
                            {/* Username or Email Input */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                                    اسم المستخدم أو البريد الإلكتروني (E-Mail / Username)
                                </label>
                                <div className="relative">
                                    <input
                                        id="username"
                                        type="text"
                                        name="username"
                                        value={data.username}
                                        onChange={(e) => setData('username', e.target.value)}
                                        placeholder="youremail@gmail.com أو اسم المستخدم"
                                        className="w-full px-4 py-3.5 pe-11 text-xs rounded-2xl border border-zinc-200 bg-zinc-50/60 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-hidden focus:ring-4 focus:ring-blue-100 focus:border-[#2D5BFF] transition-all"
                                        required
                                        autoFocus
                                    />
                                    <div className="absolute inset-y-0 end-0 flex items-center pe-3.5 pointer-events-none text-zinc-400">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                </div>
                                <InputError message={errors.username} className="mt-1 text-xs" />
                            </div>

                            {/* Password Input */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="block text-xs font-bold text-zinc-700">
                                        كلمة المرور (Password)
                                    </label>
                                    {canResetPassword && (
                                        <Link
                                            href={route('password.request')}
                                            className="text-[11px] font-semibold text-[#2D5BFF] hover:underline"
                                        >
                                            نسيت كلمة المرور؟
                                        </Link>
                                    )}
                                </div>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        placeholder="••••••••••••••••"
                                        className="w-full px-4 py-3.5 pe-11 text-xs rounded-2xl border border-zinc-200 bg-zinc-50/60 text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:outline-hidden focus:ring-4 focus:ring-blue-100 focus:border-[#2D5BFF] font-mono transition-all"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 end-0 flex items-center pe-3.5 text-zinc-400 hover:text-zinc-600 transition-colors"
                                        tabIndex={-1}
                                        title={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                                    </button>
                                </div>
                                <InputError message={errors.password} className="mt-1 text-xs" />
                            </div>

                            {/* Remember Me */}
                            <div className="flex items-center justify-between pt-0.5">
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData('remember', (e.target.checked || false) as false)
                                        }
                                    />
                                    <span className="text-xs text-zinc-600 font-bold">
                                        تذكر تسجيل الدخول
                                    </span>
                                </label>
                            </div>

                            {/* Submit Button (SIGN IN - exact style as image reference) */}
                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#2D5BFF] hover:bg-[#1E4BEF] active:bg-[#153DD8] text-white font-black text-sm tracking-wide shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all duration-200"
                                >
                                    {processing ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" />
                                            <span>جاري التحقق...</span>
                                        </>
                                    ) : (
                                        <>
                                            <LogIn className="w-4 h-4" />
                                            <span>SIGN IN • الدخول إلى الحساب</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        {/* Quick Role Tester Pills */}
                        <div className="mt-4 pt-4 border-t border-zinc-100 space-y-2">
                            <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400">
                                <span>تجربة فورية للحسابات (فحص النظام):</span>
                                <span className="font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                                    Admin@Nj2026!
                                </span>
                            </div>

                            <div className="grid grid-cols-5 gap-1.5 text-[10px]">
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('superadmin')}
                                    className="p-1.5 rounded-xl bg-zinc-50 hover:bg-blue-50 hover:text-blue-700 text-zinc-700 font-bold border border-zinc-200/80 transition-colors text-center truncate"
                                    title="مدير النظام العام"
                                >
                                    مدير النظام
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('ministry')}
                                    className="p-1.5 rounded-xl bg-zinc-50 hover:bg-blue-50 hover:text-blue-700 text-zinc-700 font-bold border border-zinc-200/80 transition-colors text-center truncate"
                                    title="مسؤول الوزارة"
                                >
                                    الوزارة
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('directorate_16')}
                                    className="p-1.5 rounded-xl bg-zinc-50 hover:bg-blue-50 hover:text-blue-700 text-zinc-700 font-bold border border-zinc-200/80 transition-colors text-center truncate"
                                    title="مديرية التكوين المهني"
                                >
                                    المديرية
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('inst_admin_1')}
                                    className="p-1.5 rounded-xl bg-zinc-50 hover:bg-blue-50 hover:text-blue-700 text-zinc-700 font-bold border border-zinc-200/80 transition-colors text-center truncate"
                                    title="مدير المعهد التكويني"
                                >
                                    المعهد
                                </button>
                                <button
                                    type="button"
                                    onClick={() => fillCredentials('NE1234567')}
                                    className="p-1.5 rounded-xl bg-zinc-50 hover:bg-blue-50 hover:text-blue-700 text-zinc-700 font-bold border border-zinc-200/80 transition-colors text-center truncate"
                                    title="متربص نيجيري"
                                >
                                    متربص
                                </button>
                            </div>
                        </div>

                        {/* Bottom Disclaimer */}
                        <div className="pt-3 text-center text-[10px] text-zinc-400">
                            By clicking the Sign In Button, you access the National Vocational Training Information System.
                            <br />
                            الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين © {new Date().getFullYear()}
                        </div>

                    </div>

                </div>
            </div>

        </div>
    );
}
