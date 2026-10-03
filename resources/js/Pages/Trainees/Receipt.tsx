import React, { useEffect, useRef, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import QRCode from 'qrcode';
import { 
    Printer, 
    ArrowRight, 
    ShieldCheck, 
    User, 
    Building2, 
    MapPin, 
    Calendar, 
    CheckCircle2, 
    KeyRound,
    Lock,
    Copy,
    Check,
    QrCode,
    FileCheck,
    ExternalLink,
    Stamp,
    Fingerprint
} from 'lucide-react';
import { TraineeDetail } from '@/Components/TraineeDrawer';

interface Props {
    trainee: TraineeDetail;
    credentials?: {
        username: string;
        temp_password: string;
        registration_code: string;
        email?: string;
        must_change?: boolean;
    } | null;
    verification?: {
        visa_number: string;
        signature_hash: string;
        verified_at: string;
        issuer: string;
        system_name: string;
        verification_url: string;
    };
}

export default function Receipt({ trainee, credentials, verification }: Props) {
    const qrCanvasRef = useRef<HTMLCanvasElement>(null);
    const [copiedUsername, setCopiedUsername] = useState(false);
    const [copiedPassword, setCopiedPassword] = useState(false);

    useEffect(() => {
        if (qrCanvasRef.current) {
            // Encode verification URL with payload
            const qrUrl = verification?.verification_url || (typeof window !== 'undefined' ? window.location.href : '');
            QRCode.toCanvas(qrCanvasRef.current, qrUrl, {
                width: 148,
                margin: 1,
                color: {
                    dark: '#1e1b4b',
                    light: '#FFFFFF',
                },
                errorCorrectionLevel: 'M',
            });
        }
    }, [trainee, verification]);

    const handlePrint = () => {
        window.print();
    };

    const copyToClipboard = (text: string, type: 'username' | 'password') => {
        navigator.clipboard.writeText(text);
        if (type === 'username') {
            setCopiedUsername(true);
            setTimeout(() => setCopiedUsername(false), 2000);
        } else {
            setCopiedPassword(true);
            setTimeout(() => setCopiedPassword(false), 2000);
        }
    };

    const formatDateArabic = (dateStr?: string) => {
        if (!dateStr) return '—';
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            const months = [
                'جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان',
                'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
            ];
            return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
        } catch {
            return dateStr;
        }
    };

    const formatTimestamp = (dateStr?: string) => {
        if (!dateStr) return '';
        try {
            const date = new Date(dateStr);
            return `${formatDateArabic(dateStr)} على الساعة ${date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`;
        } catch {
            return dateStr;
        }
    };

    const issueDate = formatDateArabic(trainee.certified_at || trainee.created_at);
    const shortHash = verification?.signature_hash ? verification.signature_hash.substring(0, 28) : 'DZ-CERT-SECURE-SHA256';

    return (
        <div className="min-h-screen bg-zinc-100 dark:bg-[#0B0814] py-8 px-4 text-zinc-900 font-sans print:bg-white print:p-0 print:m-0" dir="rtl">
            <Head title={`وصل تسجيل رسمي ومصدق - ${trainee.first_name} ${trainee.last_name}`} />

            {/* Action Bar (Screen Only - Hidden in Print) */}
            <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between print:hidden">
                <Link
                    href="/trainees"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#171226] border border-zinc-200 dark:border-[#2D2247] rounded-xl text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-[#1E1733] transition-all shadow-sm"
                >
                    <ArrowRight className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                    <span>العودة لسجل المتربصين</span>
                </Link>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handlePrint}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all"
                    >
                        <Printer className="w-4 h-4" />
                        <span>طباعة الوصل الرسمي (A4)</span>
                    </button>
                </div>
            </div>

            {/* Official Printable Document Container */}
            <div className="max-w-4xl mx-auto bg-white text-zinc-900 shadow-2xl rounded-2xl print:rounded-none print:shadow-none print:border-none border-2 border-zinc-300 p-8 sm:p-12 relative overflow-hidden print:p-8">
                
                {/* Official Background Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
                    <img 
                        src="/images/ministry-logo-trimmed.png" 
                        alt="Watermark" 
                        className="w-[500px] h-[500px] object-contain grayscale"
                    />
                </div>

                {/* Outer Document Border Line */}
                <div className="border-4 border-double border-zinc-800 p-6 sm:p-8 rounded-lg relative">

                    {/* Official State Header */}
                    <div className="text-center pb-5 mb-5 border-b-2 border-zinc-800">
                        {/* Republic Header */}
                        <div className="text-base sm:text-lg font-black tracking-wide text-zinc-900 mb-0.5">
                            الجمهورية الجزائرية الديمقراطية الشعبية
                        </div>
                        <div className="text-xs font-semibold text-zinc-600 tracking-wider mb-3">
                            République Algérienne Démocratique et Populaire
                        </div>

                        {/* Ministry Branding with Official Logo */}
                        <div className="flex items-center justify-between px-2 sm:px-6 my-2">
                            <div className="text-right text-xs font-bold text-zinc-700 space-y-1 w-1/3">
                                <p className="text-zinc-900 font-extrabold">وزارة التكوين والتعليم المهنيين</p>
                                <p className="text-[11px] text-zinc-600">مديرية التكوين والتعليم المهنيين</p>
                                <p className="text-[11px] text-brand-900">ولاية: {trainee.wilaya?.Wilayaa}</p>
                            </div>

                            <div className="flex flex-col items-center justify-center w-1/3">
                                <img 
                                    src="/images/ministry-logo-trimmed.png" 
                                    alt="شعار وزارة التكوين والتعليم المهنيين" 
                                    className="h-16 w-auto object-contain drop-shadow-sm mb-1"
                                />
                                <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
                                    MFEP • REPUBLIQUE ALGERIENNE
                                </span>
                            </div>

                            <div className="text-left text-xs font-bold text-zinc-700 space-y-1 w-1/3" dir="ltr">
                                <p className="text-zinc-900 font-extrabold">Ministère de la Formation</p>
                                <p className="text-[11px] text-zinc-600">et de l'Enseignement Professionnels</p>
                                <p className="text-[11px] text-brand-900">Direction de Wilaya: {trainee.wilaya?.NomFr || trainee.wilaya?.Wilayaa}</p>
                            </div>
                        </div>

                        {/* Reference and Issuance Line */}
                        <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-zinc-800 pt-3 mt-2 border-t border-zinc-200">
                            <div className="text-right flex items-center gap-1.5">
                                <span className="text-zinc-500">الرقم الإداري للملف:</span>
                                <span className="font-mono font-bold text-zinc-900">{verification?.visa_number || `DZ-MFEP-2026-${trainee.id.toString().padStart(6, '0')}`}</span>
                            </div>
                            <div className="text-left flex items-center justify-end gap-1.5">
                                <span className="text-zinc-500">حُـرّر في:</span>
                                <span className="font-bold text-zinc-900">{trainee.wilaya?.Wilayaa}، بتاريخ {issueDate}</span>
                            </div>
                        </div>
                    </div>

                    {/* Official Document Banner */}
                    <div className="text-center my-5">
                        <div className="inline-block border-2 border-brand-900 bg-brand-900 text-white px-8 py-2 rounded-lg shadow-sm">
                            <h1 className="text-base sm:text-lg font-black tracking-wide">
                                وصــل تـسـجـيـل وبـطـاقـة تـعـريـف مـتـربـص دولــي
                            </h1>
                            <div className="text-[11px] font-light text-brand-100 tracking-wider">
                                RÉCÉPISSÉ D'INSCRIPTION & CARTE D'IDENTIFICATION OFFICIELLE
                            </div>
                        </div>
                        <p className="text-[11px] text-zinc-600 mt-2 font-bold">
                            برنامج التبادل والتعاون التكويني بين الجمهورية الجزائرية الديمقراطية الشعبية ودولة النيجر الشقيقة
                        </p>
                    </div>

                    {/* Trainee Primary Identity Card Strip (Photo + Registry Number + Electronic Status) */}
                    <div className="grid grid-cols-12 gap-5 items-center bg-zinc-50 p-4 rounded-xl border border-zinc-300 mb-5">
                        {/* Trainee Photo */}
                        <div className="col-span-3 flex justify-center">
                            <div className="w-28 h-36 rounded-lg border-2 border-zinc-800 overflow-hidden shadow-sm bg-white relative">
                                <img
                                    src={`/trainees/${trainee.id}/document/photo`}
                                    alt={`${trainee.first_name} ${trainee.last_name}`}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%239ca3af" stroke-width="1.5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
                                    }}
                                />
                                <div className="absolute bottom-0 inset-x-0 bg-brand-950/80 text-[9px] text-white font-bold text-center py-0.5">
                                    صورة رسمية
                                </div>
                            </div>
                        </div>

                        {/* Trainee Core Info */}
                        <div className="col-span-6 space-y-1.5">
                            <div>
                                <span className="text-[10px] text-zinc-500 block">رقم القيد الوطني الموحد (Code d'Enregistrement):</span>
                                <div className="text-xl sm:text-2xl font-black font-mono tracking-wider text-brand-900">
                                    {trainee.registration_code}
                                </div>
                            </div>

                            <div>
                                <span className="text-[10px] text-zinc-500 block">الاسم واللقب الكامل:</span>
                                <div className="text-lg font-black text-zinc-900">
                                    {trainee.first_name} {trainee.last_name}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-700">
                                <div>
                                    <span className="text-zinc-500">الجنسية:</span>{' '}
                                    <span className="font-bold text-zinc-900">جمهورية النيجر 🇳🇪</span>
                                </div>
                                <div>
                                    <span className="text-zinc-500">رقم جواز السفر:</span>{' '}
                                    <span className="font-mono font-bold text-zinc-900 bg-white px-2 py-0.5 rounded border border-zinc-200">
                                        {trainee.passport_number}
                                    </span>
                                </div>
                            </div>

                            {/* Electronic Validation Badge */}
                            <div className="pt-1">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
                                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                                    <span>ملف معتمد ومصادق عليه إلكترونياً</span>
                                </span>
                            </div>
                        </div>

                        {/* Digital Verification QR Code */}
                        <div className="col-span-3 flex flex-col items-center justify-center border-r border-zinc-200 pr-3">
                            <div className="p-1 bg-white rounded-lg border-2 border-zinc-800 shadow-sm">
                                <canvas ref={qrCanvasRef} className="block" />
                            </div>
                            <span className="text-[10px] font-bold text-zinc-700 mt-1 flex items-center gap-1">
                                <QrCode className="w-3 h-3 text-brand-700" />
                                <span>التحقق الرقمي السريع</span>
                            </span>
                            <span className="text-[9px] text-zinc-500 font-mono">
                                Scan to Verify
                            </span>
                        </div>
                    </div>

                    {/* Section 1: Detailed Civil and Pedagogical Information Table */}
                    <div className="mb-5">
                        <div className="bg-zinc-800 text-white px-3 py-1.5 rounded-t-md text-xs font-bold flex items-center justify-between">
                            <span className="flex items-center gap-1.5">
                                <User className="w-3.5 h-3.5" />
                                <span>أولاً: البيانات الشخصية والبيداغوجية المعتمدة</span>
                            </span>
                            <span className="text-[10px] font-normal text-zinc-300">
                                Données Personnelles et Pédagogiques
                            </span>
                        </div>
                        <table className="w-full border-collapse border border-zinc-300 text-xs">
                            <tbody>
                                <tr className="border-b border-zinc-200">
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700 w-1/4">الاسم واللقب:</td>
                                    <td className="py-2 px-3 font-bold text-zinc-900 w-1/4">{trainee.first_name} {trainee.last_name}</td>
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700 w-1/4">الجنس:</td>
                                    <td className="py-2 px-3 font-semibold text-zinc-900 w-1/4">
                                        {trainee.gender === 'MALE' ? 'ذكر (Masculin)' : 'أنثى (Féminin)'}
                                    </td>
                                </tr>
                                <tr className="border-b border-zinc-200">
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700">تاريخ الميلاد:</td>
                                    <td className="py-2 px-3 font-bold text-zinc-900">{formatDateArabic(trainee.birth_date)}</td>
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700">مكان الميلاد:</td>
                                    <td className="py-2 px-3 font-semibold text-zinc-900">{trainee.birth_place}</td>
                                </tr>
                                <tr className="border-b border-zinc-200">
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700">الشعبة / التخصص التكويني:</td>
                                    <td colSpan={3} className="py-2 px-3 font-black text-brand-900 text-sm">
                                        {trainee.specialty?.name_ar} {trainee.specialty?.code && <span className="font-mono text-zinc-600 font-normal">({trainee.specialty.code})</span>}
                                        {trainee.specialty?.name_fr && (
                                            <div className="text-[11px] font-normal text-zinc-600" dir="ltr">
                                                {trainee.specialty.name_fr}
                                            </div>
                                        )}
                                    </td>
                                </tr>
                                <tr className="border-b border-zinc-200">
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700">المؤسسة التكوينية المستقبلة:</td>
                                    <td colSpan={3} className="py-2 px-3 font-bold text-zinc-900">
                                        {trainee.etablissement?.NomAr || trainee.etablissement?.NomFr}
                                    </td>
                                </tr>
                                <tr>
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700">ولاية الإشراف والتكوين:</td>
                                    <td className="py-2 px-3 font-bold text-zinc-900">{trainee.wilaya?.Wilayaa} ({trainee.wilaya?.Code})</td>
                                    <td className="py-2 px-3 bg-zinc-50 font-bold text-zinc-700">نمط التكوين:</td>
                                    <td className="py-2 px-3 font-bold text-zinc-900">إقامي حضوري (Présentiel)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Section 2: Electronic Authentication Box (التصديق الإلكتروني المؤمن) */}
                    <div className="mb-5 border-2 border-emerald-600 bg-emerald-50/60 rounded-xl p-4 relative overflow-hidden">
                        <div className="flex items-center justify-between border-b border-emerald-200 pb-2 mb-3">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-xs font-black text-emerald-950">
                                        ثانياً: التصديق الإلكتروني والتأشيرة الرقمية المعتمدة
                                    </h3>
                                    <p className="text-[10px] text-emerald-800">
                                        CERTIFICATION ÉLECTRONIQUE & SIGNATURE NUMÉRIQUE SÉCURISÉE
                                    </p>
                                </div>
                            </div>

                            <span className="text-[10px] font-extrabold bg-emerald-200 text-emerald-900 px-2.5 py-0.5 rounded-full border border-emerald-400">
                                وثيقة مؤمنة رسمياً
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                            <div className="bg-white p-2.5 rounded-lg border border-emerald-200">
                                <span className="text-[10px] text-zinc-500 block mb-0.5">رقم التأشيرة الإلكترونية الموحدة:</span>
                                <span className="font-mono font-bold text-emerald-900 text-sm">
                                    {verification?.visa_number || `DZ-MFEP-2026-${trainee.id.toString().padStart(6, '0')}`}
                                </span>
                            </div>

                            <div className="bg-white p-2.5 rounded-lg border border-emerald-200">
                                <span className="text-[10px] text-zinc-500 block mb-0.5">ختم الطابع الزمني المعتمد:</span>
                                <span className="font-semibold text-zinc-900 text-[11px] block">
                                    {formatTimestamp(verification?.verified_at || trainee.certified_at || trainee.created_at)}
                                </span>
                            </div>

                            <div className="bg-white p-2.5 rounded-lg border border-emerald-200">
                                <span className="text-[10px] text-zinc-500 block mb-0.5">البصمة المشفرة (SHA-256 Signature):</span>
                                <span className="font-mono font-bold text-zinc-800 text-[10px] block truncate" title={verification?.signature_hash}>
                                    {shortHash}...
                                </span>
                            </div>
                        </div>

                        <div className="mt-3 pt-2 border-t border-emerald-200 text-[10px] text-emerald-900 flex items-center justify-between">
                            <span>
                                الجهة المصدقة: <strong className="text-emerald-950">المنظومة الوطنية الموحدة لوزارة التكوين والتعليم المهنيين</strong>
                            </span>
                            <span className="font-medium text-emerald-800">
                                نظام التشفير: SHA-256 • تدقيق ومطابقة فورية عبر QR Code
                            </span>
                        </div>
                    </div>

                    {/* Section 3: Official Trainee User Credentials Box (اسم المستخدم وكلمة المرور حسب كل شخص) */}
                    <div className="mb-5 border-2 border-dashed border-amber-500 bg-amber-50/70 p-4 rounded-xl relative">
                        <div className="flex items-center justify-between border-b border-amber-200 pb-2 mb-3">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center shadow-sm">
                                    <KeyRound className="w-4 h-4" />
                                </div>
                                <div>
                                    <h3 className="text-xs font-black text-amber-950">
                                        ثالثاً: بيانات الدخول الموحد للمنصة الرقمية (تسلّم للمتربص شخصياً)
                                    </h3>
                                    <p className="text-[10px] text-amber-800">
                                        IDENTIFIANTS D'ACCÈS À LA PLATEFORME NUMÉRIQUE NATIONALE
                                    </p>
                                </div>
                            </div>
                            <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded border border-amber-300">
                                بيانات سرية وشخصية
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Username Box */}
                            <div className="bg-white p-3 rounded-lg border-2 border-amber-300 shadow-sm flex items-center justify-between">
                                <div>
                                    <span className="text-[10px] font-bold text-zinc-500 block">اسم المستخدم (Nom d'utilisateur / ID):</span>
                                    <div className="text-lg font-black font-mono text-brand-900 tracking-wider">
                                        {credentials?.username || trainee.passport_number}
                                    </div>
                                    <span className="text-[10px] text-zinc-500">رقم جواز السفر أو المعرف المعتمد</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copyToClipboard(credentials?.username || trainee.passport_number, 'username')}
                                    className="p-1.5 bg-zinc-100 hover:bg-zinc-200 rounded-lg text-zinc-700 transition-colors print:hidden"
                                    title="نسخ اسم المستخدم"
                                >
                                    {copiedUsername ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>

                            {/* Password Box */}
                            <div className="bg-white p-3 rounded-lg border-2 border-amber-300 shadow-sm flex items-center justify-between">
                                <div>
                                    <span className="text-[10px] font-bold text-zinc-500 block">كلمة المرور الأولية (Mot de passe initial):</span>
                                    <div className="text-lg font-black font-mono text-zinc-900 tracking-wider">
                                        {credentials?.temp_password || 'Admin@Nj2026!'}
                                    </div>
                                    <span className="text-[10px] text-amber-700 font-semibold">مطلوب تغييرها عند أول تسجيل دخول</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copyToClipboard(credentials?.temp_password || 'Admin@Nj2026!', 'password')}
                                    className="p-1.5 bg-zinc-100 hover:bg-zinc-200 rounded-lg text-zinc-700 transition-colors print:hidden"
                                    title="نسخ كلمة المرور"
                                >
                                    {copiedPassword ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Login Instructions */}
                        <div className="mt-3 pt-2 border-t border-amber-200/80 text-[11px] text-amber-900 space-y-1">
                            <p className="flex items-center gap-1.5 font-bold">
                                <span>رابط تسجيل الدخول للمنظومة:</span>
                                <span className="font-mono text-brand-900 underline dir-ltr">http://localhost:8000/login</span>
                            </p>
                            <p className="text-[10px] text-amber-800">
                                • تنبيه نظامي: يتحمل المتربص مسؤولية الحفاظ على سرية حسابه، ويجب عليه الولوج وتغيير كلمة المرور المؤقتة فور استلام هذا الوصل، لإجراء اختبارات التقييم ومتابعة تقدمه البيداغوجي.
                            </p>
                        </div>
                    </div>

                    {/* Official Administrative Legal Attestation */}
                    <div className="text-xs text-zinc-700 bg-zinc-100 p-3 rounded-lg border border-zinc-300 mb-6 text-center leading-relaxed">
                        <strong className="block text-zinc-900 font-extrabold mb-1">
                            إشـهـاد بـيـداغـوجـي ومـصـادقـة إداريـة رسـمـيـة
                        </strong>
                        «يشهد مدير المؤسسة التكوينية الموقّع أدناه أن المتدرب المذكور أعلاه مسجل بصفة نظامية ومصادق على ملفه طبقاً للاتفاقيات الجزائرية النيجرية المبرمة في مجال التكوين والتعليم المهنيين، ويتمتع بكافة الحقوق البيداغوجية والتأطيرية المقررة قانوناً».
                    </div>

                    {/* Official Signatures, Circular Stamp, and Validation Section */}
                    <div className="grid grid-cols-3 gap-6 pt-4 pb-2 text-center text-xs font-bold text-zinc-800 items-end">
                        {/* Stamp 1: Schooling Department */}
                        <div className="border border-zinc-200 p-3 rounded-lg bg-zinc-50/50">
                            <p className="font-black text-zinc-900 mb-1">مصلحة التمدرس والتقييم</p>
                            <p className="text-[10px] text-zinc-500 font-normal">Service Scolarité & Évaluation</p>
                            <div className="h-20 flex items-center justify-center text-zinc-400 text-[10px] font-normal italic">
                                التأشيرة والتوقيع
                            </div>
                        </div>

                        {/* Stamp 2: Official Digital Circular Seal of Republic & Ministry */}
                        <div className="flex flex-col items-center justify-center">
                            <div className="w-28 h-28 rounded-full border-4 border-emerald-700 p-1 flex flex-col items-center justify-center text-center text-emerald-800 shadow-sm relative bg-emerald-50/30">
                                <div className="absolute inset-0 rounded-full border border-dashed border-emerald-600 m-1 pointer-events-none" />
                                <span className="text-[7px] font-black tracking-tighter">الجمهورية الجزائرية الديمقراطية الشعبية</span>
                                <div className="my-0.5 text-emerald-700">
                                    <Stamp className="w-5 h-5 mx-auto" />
                                </div>
                                <span className="text-[7.5px] font-black leading-tight">وزارة التكوين والتعليم المهنيين</span>
                                <span className="text-[6.5px] font-extrabold text-emerald-900 uppercase">تصديق رسمي معتمد</span>
                                <span className="text-[6px] font-mono text-emerald-700">{trainee.registration_code}</span>
                            </div>
                            <span className="text-[9px] font-bold text-emerald-900 mt-1">الختم الإلكتروني الرسمي المعتمد</span>
                        </div>

                        {/* Stamp 3: Institution Director */}
                        <div className="border border-zinc-200 p-3 rounded-lg bg-zinc-50/50">
                            <p className="font-black text-zinc-900 mb-1">مدير المؤسسة التكوينية</p>
                            <p className="text-[10px] text-zinc-500 font-normal">Le Directeur de l'Établissement</p>
                            <div className="h-20 flex items-center justify-center text-zinc-400 text-[10px] font-normal italic">
                                الختم الرسمي والتوقيع الحي
                            </div>
                        </div>
                    </div>

                    {/* Official Document Footer Bar */}
                    <div className="text-center text-[10px] text-zinc-500 mt-6 pt-3 border-t-2 border-zinc-300 space-y-0.5">
                        <div className="flex items-center justify-between text-zinc-600">
                            <span>المنظومة الوطنية لمتابعة وتقييم متربصي دولة النيجر الشقيقة بالجزائر</span>
                            <span className="font-mono">Document généré automatiquement • صفحة 1 / 1</span>
                            <span>وزارة التكوين والتعليم المهنيين © 2026</span>
                        </div>
                        <div className="text-[9px] text-zinc-400 font-mono">
                            Digital Seal ID: {verification?.signature_hash ? verification.signature_hash.substring(0, 36) : 'MFEP-ALG-NER-SECURE'} • Visa: {verification?.visa_number || `DZ-MFEP-2026-${trainee.id}`}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
