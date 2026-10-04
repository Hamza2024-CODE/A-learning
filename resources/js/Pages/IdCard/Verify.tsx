import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    CheckCircle2, 
    XCircle, 
    ShieldCheck, 
    Sparkles, 
    Building2, 
    MapPin, 
    Calendar, 
    ArrowLeft, 
    Stamp, 
    QrCode, 
    Award,
    ExternalLink
} from 'lucide-react';

interface Props {
    isValid: boolean;
    cardType?: 'TRAINEE' | 'ADMIN';
    code: string;
    name?: string;
    roleTitle?: string;
    entity?: string;
    institution?: string;
    wilaya?: string;
    issueDate?: string;
    expiryDate?: string;
    status?: string;
    signatureHash?: string;
    message?: string;
}

export default function IdCardVerify({
    isValid,
    cardType,
    code,
    name,
    roleTitle,
    entity,
    institution,
    wilaya,
    issueDate,
    expiryDate,
    status,
    signatureHash,
    message
}: Props) {
    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans flex flex-col justify-between p-4 sm:p-6" dir="rtl">
            <Head title={`التحقق من صحة البطاقة - ${code}`} />

            {/* Top Minimal Branding */}
            <div className="max-w-xl mx-auto w-full pt-4 pb-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img 
                        src="/images/ministry-logo-trimmed.png" 
                        alt="MFEP" 
                        className="h-10 w-auto object-contain brightness-200"
                    />
                    <div>
                        <span className="text-[11px] font-black text-slate-300 block">
                            الجمهورية الجزائرية الديمقراطية الشعبية
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 block">
                            وزارة التكوين والتعليم المهنيين
                        </span>
                    </div>
                </div>

                <Link
                    href="/"
                    className="text-xs font-bold text-slate-400 hover:text-white transition flex items-center gap-1"
                >
                    <span>البوابة الرئيسية</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                </Link>
            </div>

            {/* Center Verification Card */}
            <div className="max-w-xl mx-auto w-full my-6 bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md space-y-6">
                
                {/* Result Header */}
                <div className="text-center space-y-2">
                    {isValid ? (
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/40 shadow-lg shadow-emerald-950/40">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                    ) : (
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 border-2 border-rose-500/40 shadow-lg shadow-rose-950/40">
                            <XCircle className="w-8 h-8" />
                        </div>
                    )}

                    <h1 className="text-lg sm:text-xl font-black">
                        {isValid ? 'بطاقة رسمية معتمدة ومصادق عليها' : 'فشل التحقق من البطاقة'}
                    </h1>

                    <p className="text-xs text-slate-400">
                        {isValid 
                            ? 'تمت مطابقة بيانات البطاقة مع السجل الرقمي المركزي لوزارة التكوين والتعليم المهنيين.' 
                            : (message || 'الرمز المدخل غير مسجل أو منتهي الصلاحية.')}
                    </p>
                </div>

                {/* Details Section when Valid */}
                {isValid && (
                    <div className="space-y-4">
                        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700/60 space-y-3 text-xs">
                            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                                <span className="text-slate-400">رمز البطاقة / المعرف:</span>
                                <span className="font-mono font-black text-brand-400 text-sm">{code}</span>
                            </div>

                            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                                <span className="text-slate-400">الاسم واللقب:</span>
                                <span className="font-black text-white text-sm">{name}</span>
                            </div>

                            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                                <span className="text-slate-400">الصفة / الرتبة:</span>
                                <span className="font-bold text-amber-300">{roleTitle}</span>
                            </div>

                            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                                <span className="text-slate-400">الشعبة / الهيئة:</span>
                                <span className="font-bold text-slate-200">{entity}</span>
                            </div>

                            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                                <span className="text-slate-400">المؤسسة والولاية:</span>
                                <span className="font-semibold text-slate-200">{institution} • {wilaya}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                                <div>
                                    <span className="text-slate-500 block">تاريخ الإصدار:</span>
                                    <span className="font-mono text-slate-300">{issueDate}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500 block">صالحة إلى غاية:</span>
                                    <span className="font-mono text-emerald-400 font-bold">{expiryDate}</span>
                                </div>
                            </div>
                        </div>

                        {/* Cryptographic Hash Validation */}
                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-300 space-y-1">
                            <div className="flex items-center gap-1.5 font-bold">
                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                <span>البصمة المشفرة المعتمدة (SHA-256):</span>
                            </div>
                            <p className="font-mono text-slate-400 truncate dir-ltr">{signatureHash}</p>
                        </div>
                    </div>
                )}

                {/* Footer Info */}
                <div className="pt-4 border-t border-slate-700/80 text-center text-[10px] text-slate-500 space-y-1">
                    <p>برنامج التبادل والتكوين المهني بين الجمهورية الجزائرية الديمقراطية الشعبية ودولة النيجر الشقيقة</p>
                    <p className="font-mono">Système National Sécurisé de Certification Numérique © 2026</p>
                </div>
            </div>

            {/* Bottom spacer */}
            <div className="py-2 text-center text-xs text-slate-500">
                وزارة التكوين والتعليم المهنيين — الجزائر
            </div>
        </div>
    );
}
