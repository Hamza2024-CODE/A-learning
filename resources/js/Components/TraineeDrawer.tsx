import React, { useState } from 'react';
import { 
    X, 
    User, 
    FileText, 
    GraduationCap, 
    Award, 
    History, 
    Printer, 
    ShieldCheck, 
    MapPin, 
    Building2, 
    Calendar, 
    CreditCard, 
    ExternalLink,
    Maximize2
} from 'lucide-react';

export interface TraineeDetail {
    id: number;
    registration_code: string;
    first_name: string;
    last_name: string;
    gender: 'MALE' | 'FEMALE';
    birth_date: string;
    birth_place: string;
    passport_number: string;
    photo_path: string | null;
    passport_path: string | null;
    status: 'DRAFT' | 'CERTIFIED' | 'ACTIVE' | 'SUSPENDED' | 'COMPLETED';
    certification_statement?: string;
    certified_at?: string;
    created_at: string;
    wilaya?: {
        IDWilayaa: number;
        Wilayaa: string;
    };
    etablissement?: {
        IDetablissement: number;
        NomFr: string;
        NomAr: string;
    };
    specialty?: {
        id: number;
        name_ar: string;
        code: string;
        description?: string;
    };
    user?: {
        id: number;
        username: string;
        email: string;
        created_at: string;
    };
    certifier?: {
        id: number;
        name: string;
        role: string;
    };
    exam_attempts?: {
        id: number;
        exam_id: number;
        score: number;
        total_possible: number;
        status: string;
        passed: boolean;
        completed_at?: string;
        exam?: {
            title: string;
            passing_score: number;
            total_score: number;
        };
    }[];
}

interface TraineeDrawerProps {
    trainee: TraineeDetail | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function TraineeDrawer({ trainee, isOpen, onClose }: TraineeDrawerProps) {
    const [activeTab, setActiveTab] = useState<'info' | 'documents' | 'exams' | 'results' | 'history'>('info');
    const [passportZoom, setPassportZoom] = useState(false);

    if (!isOpen || !trainee) return null;

    const photoUrl = `/trainees/${trainee.id}/document/photo`;
    const passportUrl = `/trainees/${trainee.id}/document/passport`;

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'CERTIFIED':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        مصادق عليه ومعتمد
                    </span>
                );
            case 'ACTIVE':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        متربص قيد التكوين
                    </span>
                );
            case 'DRAFT':
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        مسودة
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border border-zinc-500/20">
                        {status}
                    </span>
                );
        }
    };

    return (
        <div className="fixed inset-0 z-50 overflow-hidden" dir="rtl">
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
                onClick={onClose}
            />

            <div className="fixed inset-y-0 left-0 max-w-full flex pl-0">
                <div className="w-screen max-w-2xl bg-white dark:bg-[#171226] text-zinc-900 dark:text-[#F8FAFC] shadow-2xl flex flex-col border-r border-zinc-200 dark:border-[#2D2247]">
                    
                    {/* Header */}
                    <div className="px-6 py-5 border-b border-zinc-200 dark:border-[#2D2247] flex items-center justify-between bg-zinc-50 dark:bg-[#0F0B1A]">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <img
                                    src={photoUrl}
                                    alt={`${trainee.first_name} ${trainee.last_name}`}
                                    className="w-16 h-16 rounded-xl object-cover border-2 border-brand-500 shadow-md bg-zinc-100 dark:bg-zinc-800"
                                    onError={(e) => {
                                        (e.target as HTMLElement).style.display = 'none';
                                    }}
                                />
                                <div className="w-16 h-16 rounded-xl bg-brand-50 dark:bg-brand-950/40 border-2 border-brand-500/40 items-center justify-center flex text-brand-600 -z-10 absolute inset-0">
                                    <User className="w-8 h-8" />
                                </div>
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                                        {trainee.first_name} {trainee.last_name}
                                    </h2>
                                    {getStatusBadge(trainee.status)}
                                </div>
                                <div className="flex items-center gap-3 mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                                    <span className="font-mono font-semibold text-brand-600 dark:text-brand-400">
                                        {trainee.registration_code}
                                    </span>
                                    <span>•</span>
                                    <span>جواز سفر: <span className="font-mono">{trainee.passport_number}</span></span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-[#2D2247] transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex border-b border-zinc-200 dark:border-[#2D2247] bg-white dark:bg-[#171226] px-4 overflow-x-auto">
                        <button
                            onClick={() => setActiveTab('info')}
                            className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                                activeTab === 'info'
                                    ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400 font-bold'
                                    : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                        >
                            <User className="w-4 h-4" />
                            المعلومات الشخصية
                        </button>
                        <button
                            onClick={() => setActiveTab('documents')}
                            className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                                activeTab === 'documents'
                                    ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400 font-bold'
                                    : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                        >
                            <FileText className="w-4 h-4" />
                            الوثائق والمستندات
                        </button>
                        <button
                            onClick={() => setActiveTab('exams')}
                            className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                                activeTab === 'exams'
                                    ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400 font-bold'
                                    : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                        >
                            <GraduationCap className="w-4 h-4" />
                            الامتحانات
                        </button>
                        <button
                            onClick={() => setActiveTab('results')}
                            className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                                activeTab === 'results'
                                    ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400 font-bold'
                                    : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                        >
                            <Award className="w-4 h-4" />
                            النتائج والتقييم
                        </button>
                        <button
                            onClick={() => setActiveTab('history')}
                            className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                                activeTab === 'history'
                                    ? 'border-brand-600 text-brand-600 dark:text-brand-400 dark:border-brand-400 font-bold'
                                    : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                            }`}
                        >
                            <History className="w-4 h-4" />
                            سجل الإجراءات
                        </button>
                    </div>

                    {/* Tab Content Body */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {/* TAB 1: PERSONAL & INSTITUTIONAL INFO */}
                        {activeTab === 'info' && (
                            <div className="space-y-6">
                                {/* Academic & Institutional Card */}
                                <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-5 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] space-y-4">
                                    <h3 className="text-sm font-bold text-brand-700 dark:text-brand-400 flex items-center gap-2">
                                        <Building2 className="w-4 h-4" />
                                        المؤسسة والتخصص التكويني
                                    </h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">المؤسسة التكوينية المستقبلة:</span>
                                            <p className="font-semibold text-zinc-800 dark:text-zinc-100">
                                                {trainee.etablissement?.NomAr || trainee.etablissement?.NomFr || 'غير محدد'}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">الولاية:</span>
                                            <p className="font-semibold text-zinc-800 dark:text-zinc-100 flex items-center gap-1.5">
                                                <MapPin className="w-4 h-4 text-brand-600" />
                                                {trainee.wilaya?.Wilayaa || 'غير محدد'}
                                            </p>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">الشعبة والتخصص المعتمد:</span>
                                            <p className="font-semibold text-zinc-900 dark:text-zinc-100 bg-white dark:bg-[#171226] p-3 rounded-xl border border-zinc-200 dark:border-[#2D2247]">
                                                {trainee.specialty?.name_ar || 'غير محدد'}
                                                {trainee.specialty?.code && (
                                                    <span className="mr-2 text-xs font-mono bg-brand-500/10 text-brand-600 dark:text-brand-400 px-2 py-0.5 rounded">
                                                        {trainee.specialty.code}
                                                    </span>
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Demographics Card */}
                                <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-5 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] space-y-4">
                                    <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                                        <User className="w-4 h-4 text-brand-600" />
                                        البيانات الديموغرافية والمدنية
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">الاسم:</span>
                                            <p className="font-semibold text-zinc-900 dark:text-zinc-100">{trainee.first_name}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">اللقب:</span>
                                            <p className="font-semibold text-zinc-900 dark:text-zinc-100">{trainee.last_name}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">الجنس:</span>
                                            <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                                                {trainee.gender === 'MALE' ? 'ذكر' : 'أنثى'}
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">تاريخ الميلاد:</span>
                                            <p className="font-semibold text-zinc-900 dark:text-zinc-100 font-mono">
                                                {trainee.birth_date}
                                            </p>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">مكان الميلاد:</span>
                                            <p className="font-semibold text-zinc-900 dark:text-zinc-100">{trainee.birth_place}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">رقم جواز السفر:</span>
                                            <p className="font-semibold text-zinc-900 dark:text-zinc-100 font-mono text-base bg-white dark:bg-[#171226] p-2.5 rounded-lg border border-zinc-200 dark:border-[#2D2247] inline-block">
                                                {trainee.passport_number}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Platform Account Details */}
                                {trainee.user && (
                                    <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-5 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] space-y-3">
                                        <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                                            <CreditCard className="w-4 h-4 text-brand-600" />
                                            معلومات حساب المنصة
                                        </h3>
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">اسم المستخدم (Username):</span>
                                                <p className="font-mono font-semibold text-brand-600 dark:text-brand-400 bg-white dark:bg-[#171226] p-2 rounded border border-zinc-200 dark:border-[#2D2247]">
                                                    {trainee.user.username}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-xs text-zinc-500 dark:text-zinc-400 block mb-1">حالة الحساب:</span>
                                                <p className="font-semibold text-emerald-600 dark:text-emerald-400 pt-2 flex items-center gap-1">
                                                    <ShieldCheck className="w-4 h-4" />
                                                    مفعّل ومحمي
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 2: IN-APP DOCUMENTS PREVIEW */}
                        {activeTab === 'documents' && (
                            <div className="space-y-6">
                                {/* Passport Preview Card */}
                                <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-5 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] space-y-3">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                                            <FileText className="w-4 h-4 text-brand-600" />
                                            معاينة صفحة جواز السفر الرسمية
                                        </h3>
                                        <button
                                            onClick={() => setPassportZoom(true)}
                                            className="inline-flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline"
                                        >
                                            <Maximize2 className="w-3.5 h-3.5" />
                                            تكبير العرض
                                        </button>
                                    </div>
                                    <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-[#2D2247] bg-white dark:bg-[#171226] p-2 flex items-center justify-center min-h-[280px]">
                                        <img
                                            src={passportUrl}
                                            alt={`جواز سفر ${trainee.passport_number}`}
                                            className="max-h-[380px] w-auto object-contain rounded-lg shadow-sm hover:cursor-pointer"
                                            onClick={() => setPassportZoom(true)}
                                            onError={(e) => {
                                                (e.target as HTMLElement).style.display = 'none';
                                                const fallback = document.getElementById('passport-fallback');
                                                if (fallback) fallback.style.display = 'flex';
                                            }}
                                        />
                                        <div id="passport-fallback" className="hidden flex-col items-center justify-center p-8 text-center text-zinc-400">
                                            <FileText className="w-12 h-12 mb-2 text-zinc-500" />
                                            <p className="text-sm">ملف مستند جواز السفر محفوظ بصيغة آمنة</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 pt-1">
                                        <span>رقم الوثيقة: <span className="font-mono font-semibold">{trainee.passport_number}</span></span>
                                        <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                            <ShieldCheck className="w-3.5 h-3.5" />
                                            وثيقة مصادق عليها داخل الخادم الآمن
                                        </span>
                                    </div>
                                </div>

                                {/* Official Photo Card */}
                                <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-5 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] space-y-3">
                                    <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                                        <User className="w-4 h-4 text-brand-600" />
                                        الصورة الشخصية الرسمية للمتربص
                                    </h3>
                                    <div className="flex items-center gap-6">
                                        <img
                                            src={photoUrl}
                                            alt={trainee.first_name}
                                            className="w-28 h-36 rounded-xl object-cover border-2 border-brand-500/40 shadow-sm bg-white"
                                        />
                                        <div className="text-sm space-y-2 text-zinc-600 dark:text-zinc-400">
                                            <p>• مطابقة للمعايير البيومترية الرسمية للبطاقة التكوينية.</p>
                                            <p>• معتمدة في استخراج الشهادات وبطاقات المتربصين الرسمية.</p>
                                            <p className="text-xs text-brand-600 dark:text-brand-400">
                                                مسار التخزين الخاص: <code className="font-mono">storage/app/private/trainees</code>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 3: EXAMS */}
                        {activeTab === 'exams' && (
                            <div className="space-y-4">
                                {(!trainee.exam_attempts || trainee.exam_attempts.length === 0) ? (
                                    <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-8 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] text-center space-y-3">
                                        <div className="w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto">
                                            <GraduationCap className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                                            سجل الامتحانات الدورية
                                        </h3>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
                                            لم يقم المتربص بإجراء أي امتحان إلكتروني مسجل بعد.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {trainee.exam_attempts.map((att) => (
                                            <div key={att.id} className="bg-zinc-50 dark:bg-[#0F0B1A] p-4 rounded-xl border border-zinc-200 dark:border-[#2D2247] flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="text-sm font-bold text-zinc-900 dark:text-white">{att.exam?.title || 'امتحان تقييمي'}</p>
                                                    <p className="text-xs text-zinc-400 mt-0.5">
                                                        بتاريخ: {att.completed_at ? new Date(att.completed_at).toLocaleDateString('ar-DZ') : '—'}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className={`text-base font-mono font-bold ${att.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                                                        {att.score} / {att.total_possible}
                                                    </span>
                                                    <a
                                                        href={`/exams/attempts/${att.id}/result`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-3 py-1.5 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-bold transition"
                                                    >
                                                        كشف النتيجة
                                                    </a>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 4: PEDAGOGICAL RESULTS & DELIBERATION */}
                        {activeTab === 'results' && (
                            <div className="space-y-4">
                                {(!trainee.exam_attempts || trainee.exam_attempts.length === 0) ? (
                                    <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-8 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] text-center space-y-3">
                                        <div className="w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto">
                                            <Award className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                                            كشف النقاط والمداولات النهائية
                                        </h3>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
                                            سجل النتائج والمعدلات الدورية سيكون متاحاً فور انتهاء السداسي وإدخال نقاط المراقبة المستمرة من طرف الأساتذة المشرفين.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-5 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] space-y-4">
                                        <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-[#2D2247]">
                                            <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                                                <Award className="w-4 h-4 text-brand-600" />
                                                المحصلة البيداغوجية والتقييم السداسي
                                            </h3>
                                            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                                متربص في مسار منتظم
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 text-xs">
                                            <div className="p-3 rounded-xl bg-white dark:bg-[#171226] border border-zinc-200 dark:border-[#2D2247]">
                                                <span className="text-zinc-500 block">عدد التقييمات المنجزة:</span>
                                                <span className="text-lg font-black font-mono text-zinc-900 dark:text-white mt-1 block">
                                                    {trainee.exam_attempts.length} تقييم
                                                </span>
                                            </div>
                                            <div className="p-3 rounded-xl bg-white dark:bg-[#171226] border border-zinc-200 dark:border-[#2D2247]">
                                                <span className="text-zinc-500 block">المعدل العام التراكمي:</span>
                                                <span className="text-lg font-black font-mono text-brand-600 dark:text-brand-400 mt-1 block">
                                                    {(trainee.exam_attempts.reduce((acc, curr) => acc + curr.score, 0) / trainee.exam_attempts.length).toFixed(2)} / 20
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 5: AUDIT TRAIL / TIMELINE */}
                        {activeTab === 'history' && (
                            <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-5 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] space-y-5">
                                <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                                    <History className="w-4 h-4 text-brand-600" />
                                    المخطط الزمني وسجل العمليات
                                </h3>
                                
                                <div className="relative border-r border-zinc-200 dark:border-[#2D2247] mr-4 space-y-6">
                                    {/* Action 1: Registration */}
                                    <div className="relative pr-6">
                                        <div className="absolute -right-2 top-0.5 w-4 h-4 rounded-full bg-brand-600 border-2 border-white dark:border-[#171226]" />
                                        <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                                            تسجيل واستيراد بيانات المتربص
                                        </p>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                            بتاريخ: <span className="font-mono">{new Date(trainee.created_at).toLocaleString('ar-DZ')}</span>
                                        </p>
                                    </div>

                                    {/* Action 2: Certification */}
                                    {trainee.certified_at && (
                                        <div className="relative pr-6">
                                            <div className="absolute -right-2 top-0.5 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-[#171226]" />
                                            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                                                المصادقة الرسمية والاعتماد من طرف المؤسسة
                                            </p>
                                            <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1 italic">
                                                «{trainee.certification_statement || 'تمت المصادقة الرسمية على صحة البيانات'}»
                                            </p>
                                            {trainee.certifier && (
                                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                                    بواسطة المسؤول: <span className="font-semibold">{trainee.certifier.name}</span> ({trainee.certifier.role})
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    {/* Action 3: User Provisioning */}
                                    {trainee.user && (
                                        <div className="relative pr-6">
                                            <div className="absolute -right-2 top-0.5 w-4 h-4 rounded-full bg-brand-400 border-2 border-white dark:border-[#171226]" />
                                            <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                                                توليد حساب الدخول الموحد للمتربص
                                            </p>
                                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                                اسم المستخدم: <span className="font-mono font-bold text-brand-600 dark:text-brand-400">{trainee.user.username}</span>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Drawer Footer Actions */}
                    <div className="px-6 py-4 border-t border-zinc-200 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] flex items-center justify-between">
                        <a
                            href={`/trainees/${trainee.id}/receipt`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all"
                        >
                            <Printer className="w-4 h-4" />
                            طباعة وصل التسجيل الرسمي
                        </a>

                        <button
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-[#2D2247] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/50 dark:hover:bg-[#2D2247] text-sm font-semibold transition-colors"
                        >
                            إغلاق الملف
                        </button>
                    </div>
                </div>
            </div>

            {/* Passport Zoom Modal */}
            {passportZoom && (
                <div 
                    className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
                    onClick={() => setPassportZoom(false)}
                >
                    <div 
                        className="relative max-w-4xl max-h-[90vh] bg-white dark:bg-[#171226] rounded-2xl overflow-hidden shadow-2xl p-2 border border-zinc-300 dark:border-[#2D2247]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between p-3 border-b border-zinc-200 dark:border-[#2D2247]">
                            <span className="text-sm font-bold text-zinc-900 dark:text-white">
                                جواز سفر رقم: <span className="font-mono">{trainee.passport_number}</span>
                            </span>
                            <button
                                onClick={() => setPassportZoom(false)}
                                className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-[#2D2247]"
                            >
                                <X className="w-5 h-5 text-zinc-500" />
                            </button>
                        </div>
                        <div className="p-4 flex items-center justify-center max-h-[80vh] overflow-auto">
                            <img
                                src={passportUrl}
                                alt="جواز سفر بالحجم الكامل"
                                className="max-w-full max-h-[75vh] object-contain rounded"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
