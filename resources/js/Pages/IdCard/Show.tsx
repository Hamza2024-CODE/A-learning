import React, { useEffect, useRef, useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
import { Head, Link } from '@inertiajs/react';
import { 
    Globe,
    Printer, 
    RotateCw, 
    Download, 
    Copy, 
    Check, 
    ShieldCheck, 
    QrCode, 
    Sparkles, 
    ArrowRight, 
    Building2, 
    MapPin, 
    Calendar, 
    User, 
    Award, 
    FileText, 
    CheckCircle2, 
    ExternalLink,
    Stamp,
    Layers,
    BadgeCheck
} from 'lucide-react';
import QRCode from 'qrcode';

interface CardData {
    type: 'TRAINEE' | 'ADMIN';
    isOwner: boolean;
    title_ar: string;
    title_fr: string;
    country_badge: string;
    name: string;
    first_name?: string;
    last_name?: string;
    role_ar: string;
    role_fr: string;
    id_number: string;
    passport_number?: string;
    specialty_ar?: string;
    specialty_fr?: string;
    specialty_code?: string;
    etablissement?: string;
    wilaya?: string;
    wilaya_code?: string;
    issue_date: string;
    expiry_date: string;
    photo_url?: string;
    status: string;
    blood_type?: string;
    verification_code: string;
    verification_url: string;
    signature_hash: string;
    trainee_id?: number;
    user_id?: number;
}

interface Props {
    card: CardData;
}

export default function IdCardShow({ card }: Props) {
    const { isFr, isRtl, l, t, locale } = useLanguage();
    const frontQrRef = useRef<HTMLCanvasElement>(null);
    const backQrRef = useRef<HTMLCanvasElement>(null);

    const [isFlipped, setIsFlipped] = useState(false);
    const [viewMode, setViewMode] = useState<'both' | 'flip' | 'front' | 'back'>('both');
    const [copiedId, setCopiedId] = useState(false);

    useEffect(() => {
        const renderQr = (canvas: HTMLCanvasElement | null, size: number) => {
            if (!canvas) return;
            QRCode.toCanvas(canvas, card.verification_url, {
                width: size,
                margin: 0,
                color: {
                    dark: '#0f172a',
                    light: '#ffffff',
                },
                errorCorrectionLevel: 'M',
            });
        };

        renderQr(frontQrRef.current, 72);
        renderQr(backQrRef.current, 84);
    }, [card.verification_url, viewMode]);

    const handlePrint = () => {
        window.print();
    };

    const copyId = () => {
        navigator.clipboard.writeText(card.id_number);
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 2000);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`${isFr ? (card.title_fr || card.title_ar) : card.title_ar} - ${card.name}`} />

            <div className="space-y-6 max-w-6xl mx-auto print:max-w-none print:m-0 print:p-0">
                
                {/* 1. Header Banner (Hidden in Print) */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 print:hidden animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="space-y-2">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-purple-200 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Carte Professionnelle & Numérique Homologuée" : "البطاقة التعريفية والمهنية الرقمية المعتمدة"}</span>
                            </div>
                            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                                {isFr ? (card.title_fr || card.title_ar) : card.title_ar}
                            </h1>
                            <p className="text-xs sm:text-sm text-purple-200/80 max-w-2xl leading-relaxed">
                                {isFr ? "Document officiel d'identité émis par le Ministère, doté du sceau numérique et du code QR chiffré." : "وثيقة إثبات الهوية والصفة الرسمية الصادرة عن وزارة التكوين والتعليم المهنيين، مزودة بالختم الرقمي ورمز التحقق المشفر."}
                            </p>
                        </div>

                        {/* Top Action Buttons */}
                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={handlePrint}
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white rounded-2xl text-xs font-black shadow-lg shadow-purple-900/40 border border-white/20 transition-all hover:scale-102"
                            >
                                <Printer className="w-4 h-4" />
                                <span>{isFr ? "Imprimer la Carte Officielle (Recto-Verso)" : "طباعة البطاقة الرسمية (وجه وظهر)"}</span>
                            </button>

                            <Link
                                href={card.verification_url}
                                target="_blank"
                                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 active:bg-white/30 text-white rounded-2xl text-xs font-black backdrop-blur-md border border-white/25 transition-all hover:scale-102"
                            >
                                <QrCode className="w-4 h-4 text-purple-200" />
                                <span>{isFr ? "Certificat d'Authenticité QR" : "فحص شهادة التحقق"}</span>
                                <ExternalLink className="w-3 h-3 text-purple-300" />
                            </Link>
                        </div>
                    </div>

                    {/* View Mode Switcher */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-purple-200/70 font-bold ml-2">طريقة العرض:</span>
                            {[
                                { key: 'both', label: 'الواجهتان معاً (وجه وظهر)' },
                                { key: 'flip', label: 'عرض تفاعلي ثلاثي الأبعاد (Flip 3D)' },
                                { key: 'front', label: 'الواجهة الأمامية' },
                                { key: 'back', label: 'الواجهة الخلفية (القوانين)' },
                            ].map((mode) => (
                                <button
                                    key={mode.key}
                                    type="button"
                                    onClick={() => setViewMode(mode.key as any)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                        viewMode === mode.key
                                            ? 'bg-white text-brand-950 font-black shadow-sm'
                                            : 'text-purple-200/80 hover:text-white hover:bg-white/10'
                                    }`}
                                >
                                    {mode.label}
                                </button>
                            ))}
                        </div>

                        {viewMode === 'flip' && (
                            <button
                                type="button"
                                onClick={() => setIsFlipped(!isFlipped)}
                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-purple-500/30 hover:bg-purple-500/40 text-white text-xs font-bold transition border border-white/20"
                            >
                                <RotateCw className="w-3.5 h-3.5" />
                                <span>قلب البطاقة ({isFlipped ? 'إظهار الوجه' : 'إظهار الظهر'})</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* 2. Card Presentation Canvas */}
                <div className="flex flex-col items-center justify-center py-4 print:py-0">
                    
                    {/* MODE 1: BOTH SIDES SIDE-BY-SIDE */}
                    {viewMode === 'both' && (
                        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 w-full print:flex-row print:gap-8 print:justify-center">
                            
                            {/* FRONT SIDE WRAPPER */}
                            <div className="flex flex-col items-center gap-3">
                                <span className="text-xs font-black text-zinc-500 dark:text-zinc-400 print:hidden flex items-center gap-1.5">
                                    <BadgeCheck className="w-4 h-4 text-brand-600" />
                                    <span>الواجهة الأمامية (Recto)</span>
                                </span>
                                <CardFront card={card} qrRef={frontQrRef} onCopyId={copyId} copiedId={copiedId} />
                            </div>

                            {/* BACK SIDE WRAPPER */}
                            <div className="flex flex-col items-center gap-3">
                                <span className="text-xs font-black text-zinc-500 dark:text-zinc-400 print:hidden flex items-center gap-1.5">
                                    <FileText className="w-4 h-4 text-brand-600" />
                                    <span>الواجهة الخلفية — قوانين البطاقة (Verso)</span>
                                </span>
                                <CardBack card={card} qrRef={backQrRef} />
                            </div>
                        </div>
                    )}

                    {/* MODE 2: 3D FLIP CARD */}
                    {viewMode === 'flip' && (
                        <div className="flex flex-col items-center gap-4 py-6">
                            <div 
                                className="relative cursor-pointer select-none"
                                style={{
                                    perspective: 1200,
                                    width: 340,
                                    height: 578,
                                }}
                                onClick={() => setIsFlipped(!isFlipped)}
                            >
                                <div 
                                    className="w-full h-full relative transition-transform duration-700 ease-out"
                                    style={{
                                        transformStyle: 'preserve-3d',
                                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                                    }}
                                >
                                    {/* Front Face */}
                                    <div 
                                        className="absolute inset-0 w-full h-full"
                                        style={{ backfaceVisibility: 'hidden' }}
                                    >
                                        <CardFront card={card} qrRef={frontQrRef} onCopyId={copyId} copiedId={copiedId} />
                                    </div>

                                    {/* Back Face */}
                                    <div 
                                        className="absolute inset-0 w-full h-full"
                                        style={{ 
                                            backfaceVisibility: 'hidden',
                                            transform: 'rotateY(180deg)',
                                        }}
                                    >
                                        <CardBack card={card} qrRef={backQrRef} />
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-zinc-400 font-bold flex items-center gap-1.5 mt-2">
                                <RotateCw className="w-3.5 h-3.5 text-brand-600" />
                                <span>انقر على البطاقة لقلبها بين الوجه الأمامي وقوانين الاستخدام بالخلف</span>
                            </p>
                        </div>
                    )}

                    {/* MODE 3: FRONT ONLY */}
                    {viewMode === 'front' && (
                        <div className="flex flex-col items-center gap-3">
                            <CardFront card={card} qrRef={frontQrRef} onCopyId={copyId} copiedId={copiedId} />
                        </div>
                    )}

                    {/* MODE 4: BACK ONLY */}
                    {viewMode === 'back' && (
                        <div className="flex flex-col items-center gap-3">
                            <CardBack card={card} qrRef={backQrRef} />
                        </div>
                    )}
                </div>

                {/* 3. Instructions & Technical Specifications Box (Hidden in Print) */}
                <div className="rounded-3xl bg-zinc-50 dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-6 print:hidden space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/10">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-emerald-600" />
                            <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                المواصفات والمعايير الأمنية المعتمدة للبطاقة
                            </h3>
                        </div>
                        <span className="text-xs font-mono font-bold text-brand-600 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-full border border-purple-200 dark:border-purple-800/40">
                            Standard ISO/IEC 7810 ID-1 (CR80)
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-zinc-600 dark:text-zinc-300">
                        <div className="space-y-1">
                            <span className="font-bold text-zinc-800 dark:text-zinc-200 block">الأبعاد والطباعة:</span>
                            <p className="text-[11px] leading-relaxed">
                                قياس البطاقة القياسي: <span className="font-mono font-bold">54 × 85.6 مم</span> بنسبة تقريبية مطابقة لبطاقات PVC البلاستيكية والبادجات المغناطيسية مع زوايا دائرية.
                            </p>
                        </div>

                        <div className="space-y-1">
                            <span className="font-bold text-zinc-800 dark:text-zinc-200 block">التأمين والتشفير:</span>
                            <p className="text-[11px] leading-relaxed">
                                تحتوي البطاقة على باركود ورمز QR مشفر برابط مباشر إلى سجل المنظومة الوطنية للتحقق من هوية وحالة حاملها في أجزاء من الثانية.
                            </p>
                        </div>

                        <div className="space-y-1">
                            <span className="font-bold text-zinc-800 dark:text-zinc-200 block">الصلاحية والاسترجاع:</span>
                            <p className="text-[11px] leading-relaxed">
                                البطاقة سارية المفعول طيلة فترة التكوين أو المهام حتى تاريخ <span className="font-mono font-bold text-emerald-600">{card.expiry_date}</span>، وتعتبر وثيقة رسمية خاضعة للقوانين الوزارية.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}

/**
 * COMPONENT: CARD FRONT (Recto)
 * Based on 1.png template with exact circular window and clean typography
 */
function CardFront({
    card,
    qrRef,
    onCopyId,
    copiedId
}: {
    card: CardData;
    qrRef: any;
    onCopyId: () => void;
    copiedId: boolean;
}) {
    return (
        <div 
            className="relative rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-white/10 select-none bg-white print:shadow-none print:border print:border-zinc-400"
            style={{
                width: 340,
                height: 578,
            }}
            dir="rtl"
        >
            {/* Background Template: 1.png */}
            <img 
                src="/images/cards/front.png" 
                alt="Card Front Template" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Circular Photo Window
                Calibrated to exact circle coordinates: top ~18.33%, diameter ~49% */}
            <div 
                className="absolute flex items-center justify-center"
                style={{
                    top: '18.33%',
                    left: '25.55%',
                    width: '48.9%',
                    height: '28.8%',
                }}
            >
                <div className="w-full h-full rounded-full border-4 border-white shadow-md overflow-hidden bg-zinc-100 relative group">
                    <img 
                        src={card.photo_url || '/images/default-avatar.png'} 
                        alt={card.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="%236366f1" stroke-width="1.5"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
                        }}
                    />
                </div>
            </div>

            {/* Trainee / Admin Identity & Details Area (Under Photo) */}
            <div 
                className="absolute inset-x-5 flex flex-col items-center justify-between text-center"
                style={{
                    top: '48.5%',
                    bottom: '5.5%',
                }}
            >
                {/* 1. Name & Role Title */}
                <div className="w-full space-y-1">
                    <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug line-clamp-1">
                        {card.name}
                    </h2>

                    {/* Role Pill Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-black bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-xs">
                        <Award className="w-3 h-3 text-amber-300" />
                        <span>{card.role_ar}</span>
                    </div>
                </div>

                {/* 2. Structured Meta Details Grid */}
                <div className="w-full bg-white/85 backdrop-blur-xs p-2.5 rounded-xl border border-blue-100 shadow-xs text-right space-y-1.5 text-[10.5px]">
                    
                    {/* ID / Registration Code */}
                    <div className="flex items-center justify-between">
                        <span className="text-zinc-500 font-bold text-[10px]">المعرف / N° ID:</span>
                        <div className="flex items-center gap-1">
                            <span className="font-mono font-black text-blue-900 text-xs tracking-wider">
                                {card.id_number}
                            </span>
                            <button
                                type="button"
                                onClick={onCopyId}
                                className="text-zinc-400 hover:text-blue-600 print:hidden"
                                title="نسخ المعرف"
                            >
                                {copiedId ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            </button>
                        </div>
                    </div>

                    {/* Specialty or Department */}
                    <div className="flex items-start justify-between gap-1 border-t border-zinc-100 pt-1">
                        <span className="text-zinc-500 font-bold text-[10px] shrink-0">الشعبة / الهيئة:</span>
                        <span className="font-bold text-zinc-900 line-clamp-1 text-left" dir="auto">
                            {card.specialty_ar || 'تكوين مهني متخصص'}
                        </span>
                    </div>

                    {/* Institution / Establishment */}
                    <div className="flex items-start justify-between gap-1 border-t border-zinc-100 pt-1">
                        <span className="text-zinc-500 font-bold text-[10px] shrink-0">المؤسسة:</span>
                        <span className="font-semibold text-zinc-800 line-clamp-1 text-left text-[10px]" dir="auto">
                            {card.etablissement}
                        </span>
                    </div>

                    {/* Wilaya & Validity */}
                    <div className="flex items-center justify-between border-t border-zinc-100 pt-1 text-[10px]">
                        <div>
                            <span className="text-zinc-500 font-bold">الولاية: </span>
                            <span className="font-bold text-zinc-900">{card.wilaya}</span>
                        </div>
                        <div>
                            <span className="text-zinc-500 font-bold">الصلاحية: </span>
                            <span className="font-mono font-bold text-emerald-700">{card.expiry_date}</span>
                        </div>
                    </div>
                </div>

                {/* 3. Bottom Bar: QR Code + Micro Seal */}
                <div className="w-full flex items-center justify-between px-2 pt-1 border-t border-blue-200/50">
                    <div className="flex items-center gap-2">
                        <div className="p-0.5 bg-white rounded-md border border-zinc-300 shadow-xs">
                            <canvas ref={qrRef as any} className="block w-12 h-12" />
                        </div>
                        <div className="text-right">
                            <span className="text-[8.5px] font-black text-blue-950 block leading-tight">
                                مسح للتحقق الرقمي
                            </span>
                            <span className="text-[7.5px] font-mono text-zinc-500 block">
                                Scan to Verify
                            </span>
                        </div>
                    </div>

                    {/* Verification & Official Code (Clean & Verified) */}
                    <div className="text-left font-mono space-y-0.5">
                        <span className="text-[7.5px] text-zinc-400 block font-bold tracking-tight uppercase">Vérification</span>
                        <span className="text-[10px] font-black text-blue-900 block tracking-wider">{card.id_number}</span>
                        <div className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[7px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <BadgeCheck className="w-2.5 h-2.5" />
                            <span>OFFICIEL • معتمد</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * COMPONENT: CARD BACK (Verso)
 * Based on 2.png template containing the Official Card Regulations & Terms
 */
function CardBack({
    card,
    qrRef
}: {
    card: CardData;
    qrRef: any;
}) {
    return (
        <div 
            className="relative rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-white/10 select-none bg-white print:shadow-none print:border print:border-zinc-400"
            style={{
                width: 340,
                height: 578,
            }}
            dir="rtl"
        >
            {/* Background Template: 2.png */}
            <img 
                src="/images/cards/back.png" 
                alt="Card Back Template" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Back Content Area - Harmonized with White & Purple/Violet Theme */}
            <div 
                className="absolute inset-x-5 flex flex-col justify-between"
                style={{
                    top: '6.5%',
                    bottom: '8.5%',
                }}
            >
                {/* 1. Header: Elegant & Dignified Official Title */}
                <div className="text-center pb-2 border-b border-indigo-200/70 space-y-0.5">
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 border border-indigo-200 text-indigo-950 text-[10px] font-black shadow-2xs backdrop-blur-xs">
                        <ShieldCheck className="w-3.5 h-3.5 text-indigo-700" />
                        <span>شروط وقواعد استخدام البطاقة الرسمية</span>
                    </div>
                    <p className="text-[7.5px] font-mono text-indigo-800 font-bold uppercase tracking-wider">
                        RÈGLEMENT GÉNÉRAL D'UTILISATION
                    </p>
                </div>

                {/* 2. Official Regulations Box (قوانين وشروط استخدام البطاقة) */}
                <div className="bg-white/90 backdrop-blur-xs p-3 rounded-2xl border border-indigo-100 shadow-2xs space-y-2 text-[9.5px] leading-relaxed text-slate-800 text-justify">
                    <div className="flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 font-black font-mono text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                            1
                        </span>
                        <p>
                            هذه البطاقة <strong>وثيقة رسمية وشخصية</strong> تُثبت هوية وصفة صاحبها لدى كافة مؤسسات ومصالح التكوين والتعليم المهنيين.
                        </p>
                    </div>

                    <div className="flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 font-black font-mono text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                            2
                        </span>
                        <p>
                            يُلزم الحامل بإبراز البطاقة عند كل مراقبة أو دخول للمؤسسة التكوينية، الورشات التطبيقية، والمرافق البيداغوجية.
                        </p>
                    </div>

                    <div className="flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 font-black font-mono text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                            3
                        </span>
                        <p>
                            يُمنع منعاً باتاً إعارة هذه البطاقة أو التنازل عنها للغير. كل تزوير أو استخدام غير قانوني يُعرّض صاحبه للمتابعة الإدارية والقانونية.
                        </p>
                    </div>

                    <div className="flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 font-black font-mono text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                            4
                        </span>
                        <p>
                            في حالة ضياع أو تلف البطاقة، يتعين إبلاغ إدارة المؤسسة فوراً لإلغائها واستصدار بطاقة بديلة رسمية.
                        </p>
                    </div>

                    <div className="flex items-start gap-2">
                        <span className="w-4 h-4 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 font-black font-mono text-[9px] flex items-center justify-center shrink-0 mt-0.5">
                            5
                        </span>
                        <p>
                            تظل هذه الوثيقة ملكاً للإدارة، ويجب إرجاعها فور انتهاء فترة التكوين أو عند انقطاع العلاقة النظامية.
                        </p>
                    </div>
                </div>

                {/* 3. Official ISO Certification (التعريف والاعتماد الدولي الموحد - تصميم أبيض وبنفسجي رسمي متناسق) */}
                <div className="bg-gradient-to-br from-white via-indigo-50/50 to-purple-50/40 p-3 rounded-2xl border border-indigo-200/90 shadow-2xs space-y-2 relative overflow-hidden">
                    
                    {/* ISO Header Badge */}
                    <div className="flex items-center justify-between border-b border-indigo-100 pb-1.5">
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-700 via-indigo-800 to-purple-900 text-white flex items-center justify-center font-black text-xs shadow-xs tracking-wider">
                                ISO
                            </div>
                            <div>
                                <span className="text-[10px] font-black text-indigo-950 block leading-tight">
                                    الاعتماد والتعريف الدولي الموحد
                                </span>
                                <span className="text-[7.5px] font-mono text-indigo-700 block uppercase font-bold tracking-tight">
                                    CERTIFICAT INTERNATIONAL ISO
                                </span>
                            </div>
                        </div>

                        <div className="text-left font-mono">
                            <span className="text-[6.5px] text-zinc-400 block uppercase font-bold">Standard</span>
                            <span className="text-[8px] font-black text-indigo-900 px-1.5 py-0.5 rounded bg-indigo-100/70 border border-indigo-200">
                                ISO 21001 • 9001
                            </span>
                        </div>
                    </div>

                    {/* Twin Standards Badges */}
                    <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="p-1.5 rounded-xl bg-white/95 border border-indigo-100 shadow-2xs">
                            <span className="text-[8.5px] font-black text-indigo-900 block font-mono">ISO 21001:2018</span>
                            <span className="text-[7px] text-slate-600 block leading-tight mt-0.5 font-bold">
                                إدارة المؤسسات التعليمية والتكوينية
                            </span>
                        </div>
                        <div className="p-1.5 rounded-xl bg-white/95 border border-indigo-100 shadow-2xs">
                            <span className="text-[8.5px] font-black text-purple-900 block font-mono">ISO 9001:2015</span>
                            <span className="text-[7px] text-slate-600 block leading-tight mt-0.5 font-bold">
                                نظام إدارة الجودة والامتياز الدولي
                            </span>
                        </div>
                    </div>

                    {/* Accreditation Statement */}
                    <p className="text-[8px] text-slate-700 leading-relaxed text-justify border-t border-indigo-100 pt-1.5 font-medium">
                        برنامج تكويني دولي معتمد ومطابق للمعايير الدولية للتربية والتأهيل المهني وضمان جودة الكفاءات والاعتراف المتبادل للشهادات بين البلدين.
                    </p>

                    {/* Certificate Serial & International Security */}
                    <div className="flex items-center justify-between pt-1 border-t border-indigo-100 text-[7px] font-mono">
                        <span className="text-zinc-500 font-bold">
                            RÉF : <strong className="text-indigo-900">ISO/DZ-NE-2026</strong>
                        </span>
                        <span className="text-indigo-800 font-black">
                            STANDARD CERTIFIÉ • معتمد رسمياً
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
