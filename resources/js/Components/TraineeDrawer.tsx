import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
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
    Maximize2,
    Minimize2,
    Sparkles,
    CheckCircle2,
    Clock,
    AlertCircle,
    Eye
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
        NomFr?: string;
        Code?: string | number;
    };
    etablissement?: {
        IDetablissement: number;
        NomFr: string;
        NomAr: string;
    };
    specialty?: {
        id: number;
        name_ar: string;
        name_fr?: string;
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
    const { isFr, isRtl } = useLanguage();
    const [activeTab, setActiveTab] = useState<'info' | 'documents' | 'exams' | 'results' | 'history'>('info');
    const [passportZoom, setPassportZoom] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        setImgError(false);
    }, [trainee?.id]);

    if (!isOpen || !trainee) return null;

    const photoUrl = `/trainees/${trainee.id}/document/photo`;
    const passportUrl = `/trainees/${trainee.id}/document/passport`;

    // Format ISO string to readable Arabic date
    const formatDate = (dateStr?: string) => {
        if (!dateStr) return '—';
        try {
            const d = new Date(dateStr);
            if (isNaN(d.getTime())) return dateStr.split('T')[0];
            return d.toLocaleDateString('ar-DZ', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch {
            return dateStr.split('T')[0];
        }
    };

    const formatDateTime = (dateStr?: string) => {
        if (!dateStr) return '—';
        try {
            const d = new Date(dateStr);
            if (isNaN(d.getTime())) return dateStr;
            return d.toLocaleString('ar-DZ', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        } catch {
            return dateStr;
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'CERTIFIED':
                return (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {isFr ? "Homologué & Certifié" : "مصادق عليه ومعتمد"}
                    </span>
                );
            case 'ACTIVE':
                return (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                        <Sparkles className="w-3.5 h-3.5" />
                        {isFr ? "En Formation Active" : "قيد التكوين النشط"}
                    </span>
                );
            case 'DRAFT':
                return (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                        {isFr ? "Brouillon" : "مسودة"}
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-zinc-100 dark:bg-white/10 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-white/10">
                        {status}
                    </span>
                );
        }
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto p-2 sm:p-4 md:p-6 flex items-center justify-center" dir={isRtl ? "rtl" : "ltr"}>
            
            {/* Backdrop Blur */}
            <div 
                className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity" 
                onClick={onClose}
            />

            {/* Expansive Centered Modal Container */}
            <div 
                className={`relative w-full bg-white dark:bg-[#151028] text-zinc-900 dark:text-[#F8FAFC] rounded-3xl shadow-2xl flex flex-col border border-zinc-200 dark:border-white/10 overflow-hidden transition-all duration-300 z-10 ${
                    isExpanded 
                        ? 'fixed inset-2 md:inset-4 w-auto h-auto max-w-none max-h-none' 
                        : 'max-w-5xl max-h-[92vh] my-auto'
                }`}
            >
                
                {/* 1. Modal Top Royal Purple Header */}
                <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            {!imgError ? (
                                <img
                                    src={photoUrl}
                                    alt={`${trainee.first_name} ${trainee.last_name}`}
                                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border-2 border-white/40 shadow-lg bg-white/10 shrink-0"
                                    onError={() => setImgError(true)}
                                />
                            ) : (
                                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border-2 border-white/20 items-center justify-center flex text-purple-200 shadow-lg shrink-0">
                                    <User className="w-8 h-8" />
                                </div>
                            )}
                        </div>

                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-lg sm:text-xl font-black tracking-tight text-white">
                                    {trainee.first_name} {trainee.last_name}
                                </h2>
                                {getStatusBadge(trainee.status)}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-1.5 text-xs text-purple-200">
                                <span className="font-mono font-bold bg-white/15 px-2.5 py-0.5 rounded-lg text-white">
                                    {trainee.registration_code}
                                </span>
                                <span>•</span>
                                <span>{isFr ? "Passeport : " : "جواز السفر: "}<strong className="font-mono text-white">{trainee.passport_number}</strong></span>
                                <span>•</span>
                                <span>{trainee.gender === 'MALE' ? (isFr ? 'Masculin' : 'ذكر') : (isFr ? 'Féminin' : 'أنثى')}</span>
                            </div>
                        </div>
                    </div>

                    {/* Window Controls: Expand & Close */}
                    <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                            type="button"
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
                            title={isExpanded ? (isFr ? 'Réduire' : 'تصغير النافذة') : (isFr ? 'Plein écran' : 'توسيع لعرض الشاشة الكامل')}
                        >
                            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                            className="p-2 rounded-xl bg-white/10 hover:bg-rose-500/80 text-white transition"
                            title={isFr ? "Fermer" : "إغلاق"}
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* 2. Spacious Horizontal Navigation Tabs */}
                <div className="flex items-center gap-1 border-b border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.02] px-5 py-2.5 overflow-x-auto shrink-0">
                    <button
                        onClick={() => setActiveTab('info')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                            activeTab === 'info'
                                ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 shadow-xs'
                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-white/5'
                        }`}
                    >
                        <User className="w-4 h-4" />
                        <span>{isFr ? "Informations Personnelles & Formation" : "المعلومات الشخصية والأكاديمية"}</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('documents')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                            activeTab === 'documents'
                                ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 shadow-xs'
                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-white/5'
                        }`}
                    >
                        <FileText className="w-4 h-4" />
                        <span>{isFr ? "Documents & Passeport" : "الوثائق والجواز"}</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('exams')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                            activeTab === 'exams'
                                ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 shadow-xs'
                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-white/5'
                        }`}
                    >
                        <GraduationCap className="w-4 h-4" />
                        <span>{isFr ? "Examens & Évaluations" : "الامتحانات والتقييم"}</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('history')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                            activeTab === 'history'
                                ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 shadow-xs'
                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-white/5'
                        }`}
                    >
                        <History className="w-4 h-4" />
                        <span>{isFr ? "Historique & Traçabilité" : "المخطط الزمني وسجل العمليات"}</span>
                    </button>
                </div>

                {/* 3. Modal Body Content (Scrollable & Comfortable) */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
                    
                    {/* TAB 1: PERSONAL & INSTITUTIONAL INFO */}
                    {activeTab === 'info' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            
                            {/* Card 1: Academic & Institutional */}
                            <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5 space-y-4">
                                <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 pb-3 border-b border-zinc-200/60 dark:border-white/5">
                                    <Building2 className="w-4 h-4" />
                                    <h3 className="text-xs font-black">{isFr ? "Établissement & Affectation Pédagogique" : "المؤسسة والتوجيه التكويني"}</h3>
                                </div>

                                <div className="space-y-3 text-xs">
                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Établissement de Formation d'Accueil :" : "المؤسسة التكوينية المستقبلة:"}</span>
                                        <p className="font-bold text-zinc-900 dark:text-white">
                                            {isFr ? (trainee.etablissement?.NomFr || trainee.etablissement?.NomAr || 'Non spécifié') : (trainee.etablissement?.NomAr || trainee.etablissement?.NomFr || 'غير محدد')}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 pt-2">
                                        <div>
                                            <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Wilaya de Formation :" : "ولاية التكوين:"}</span>
                                            <p className="font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-1">
                                                <MapPin className="w-3.5 h-3.5 text-brand-600" />
                                                <span>{trainee.wilaya?.Wilayaa || (isFr ? 'Algérie' : 'الجزائر')}</span>
                                            </p>
                                        </div>
                                        <div>
                                            <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Code Filière :" : "رمز التخصص:"}</span>
                                            <span className="font-mono font-bold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950 px-2 py-0.5 rounded">
                                                {trainee.specialty?.code || 'GEN-01'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Filière & Spécialité Homologuée :" : "الشعبة والتخصص المعتمد:"}</span>
                                        <p className="font-bold text-zinc-900 dark:text-white">
                                            {isFr ? (trainee.specialty?.name_fr || trainee.specialty?.name_ar || 'Formation générale') : (trainee.specialty?.name_ar || 'تكوين عام مهني')}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Demographic & Civil Details */}
                            <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5 space-y-4">
                                <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 pb-3 border-b border-zinc-200/60 dark:border-white/5">
                                    <User className="w-4 h-4" />
                                    <h3 className="text-xs font-black">{isFr ? "État Civil & Identité" : "البيانات الديموغرافية والمدنية"}</h3>
                                </div>

                                <div className="grid grid-cols-2 gap-3.5 text-xs">
                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Prénom :" : "الاسم:"}</span>
                                        <p className="font-bold text-zinc-900 dark:text-white">{trainee.first_name}</p>
                                    </div>

                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Nom de Famille :" : "اللقب العائلي:"}</span>
                                        <p className="font-bold text-zinc-900 dark:text-white">{trainee.last_name}</p>
                                    </div>

                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Genre :" : "الجنس:"}</span>
                                        <p className="font-bold text-zinc-800 dark:text-zinc-200">
                                            {trainee.gender === 'MALE' ? (isFr ? 'Masculin (Homme)' : 'ذكر (Masculin)') : (isFr ? 'Féminin (Femme)' : 'أنثى (Féminin)')}
                                        </p>
                                    </div>

                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Date de Naissance :" : "تاريخ الميلاد:"}</span>
                                        <p className="font-bold text-zinc-900 dark:text-white">
                                            {formatDate(trainee.birth_date)}
                                        </p>
                                    </div>

                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Lieu de Naissance :" : "مكان الميلاد:"}</span>
                                        <p className="font-bold text-zinc-800 dark:text-zinc-200">{trainee.birth_place || 'نيامي، النيجر'}</p>
                                    </div>

                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "N° de Passeport :" : "رقم جواز السفر:"}</span>
                                        <p className="font-mono font-black text-brand-600 dark:text-brand-400">{trainee.passport_number}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Card 3: Platform User Account */}
                            <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5 space-y-3">
                                <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 pb-3 border-b border-zinc-200/60 dark:border-white/5">
                                    <CreditCard className="w-4 h-4" />
                                    <h3 className="text-xs font-black">{isFr ? "Identifiants Numériques d'Accès" : "بيانات الدخول الرقمي للمنظومة"}</h3>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-xs">
                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "Identifiant Numérique :" : "اسم المستخدم (المعرف):"}</span>
                                        <span className="font-mono font-bold text-zinc-900 dark:text-white bg-white dark:bg-white/5 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-white/10 inline-block">
                                            {trainee.user?.username || trainee.passport_number}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-[11px] text-zinc-400 block mb-0.5">{isFr ? "État du Compte :" : "حالة الحساب:"}</span>
                                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                            <span>{isFr ? "Actif & Protégé" : "مفعل ومحمي بكلمة مرور"}</span>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Card 4: Official Accreditation & Verification */}
                            <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5 space-y-3">
                                <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400 pb-3 border-b border-zinc-200/60 dark:border-white/5">
                                    <ShieldCheck className="w-4 h-4" />
                                    <h3 className="text-xs font-black">{isFr ? "Homologation & Certification Officielle" : "المصادقة والاعتماد المؤسساتي"}</h3>
                                </div>

                                <div className="text-xs space-y-2">
                                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                        «{trainee.certification_statement || 'تمت مطابقة وتأكيد صحة الوثائق الثبوتية وجواز السفر الرسمي من طرف إدارة المؤسسة التكوينية'}»
                                    </p>
                                    <p className="text-[11px] text-zinc-400 pt-1 border-t border-zinc-200/60 dark:border-white/5">
                                        {isFr ? 'Date d\'inscription : ' : 'تاريخ التسجيل: '}<strong className="text-zinc-700 dark:text-zinc-300 font-mono">{formatDateTime(trainee.created_at)}</strong>
                                    </p>
                                </div>
                            </div>

                        </div>
                    )}

                    {/* TAB 2: DOCUMENTS & PASSPORT */}
                    {activeTab === 'documents' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            
                            {/* Official Photo Card */}
                            <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5 space-y-4 text-center">
                                <h3 className="text-xs font-black text-zinc-800 dark:text-white">{isFr ? "Photo d'Identité Officielle" : "الصورة الشخصية الرسمية"}</h3>
                                <div className="flex justify-center">
                                    {!imgError ? (
                                        <img
                                            src={photoUrl}
                                            alt="الصورة الشخصية"
                                            className="w-44 h-56 rounded-2xl object-cover shadow-md border-2 border-brand-500/30 bg-white"
                                            onError={() => setImgError(true)}
                                        />
                                    ) : (
                                        <div className="w-44 h-56 rounded-2xl bg-zinc-100 dark:bg-white/5 border-2 border-dashed border-zinc-300 dark:border-white/10 flex flex-col items-center justify-center text-zinc-400 gap-2">
                                            <User className="w-12 h-12 text-zinc-400" />
                                            <span className="text-xs">{isFr ? "Aucune photo enregistrée" : "لا توجد صورة مسجلة"}</span>
                                        </div>
                                    )}
                                </div>
                                <span className="text-[11px] text-zinc-400 block">{isFr ? "Photo homologuée pour récépissé officiel et carte" : "الصورة المعتمدة في وصل التسجيل الرقمي"}</span>
                            </div>

                            {/* Passport Scan Card */}
                            <div className="p-6 rounded-3xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5 space-y-4 text-center">
                                <h3 className="text-xs font-black text-zinc-800 dark:text-white">
                                    {isFr ? "Passeport Biométrique Officiel (" : "جواز السفر البيومتري ("}{trainee.passport_number})
                                </h3>
                                
                                <div 
                                    className="relative group cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed border-zinc-300 dark:border-white/10 p-2 bg-white dark:bg-white/[0.02]"
                                    onClick={() => setPassportZoom(true)}
                                >
                                    <img
                                        src={passportUrl}
                                        alt="جواز السفر"
                                        className="w-full h-52 object-contain rounded-xl group-hover:scale-102 transition-transform"
                                        onError={(e) => {
                                            (e.target as HTMLElement).style.display = 'none';
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5 rounded-xl">
                                        <Eye className="w-4 h-4" />
                                        <span>{isFr ? "Agrandir en haute définition" : "انقر للتكبير بالحجم الكامل"}</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setPassportZoom(true)}
                                    className="px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs inline-flex items-center gap-1.5 hover:bg-purple-100 transition"
                                >
                                    <Maximize2 className="w-3.5 h-3.5" />
                                    <span>{isFr ? "Aperçu Haute Définition" : "معاينة جواز السفر بدقة عالية"}</span>
                                </button>
                            </div>

                        </div>
                    )}

                    {/* TAB 3: EXAMS & RESULTS */}
                    {activeTab === 'exams' && (
                        <div className="space-y-4">
                            <h3 className="text-xs font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                <GraduationCap className="w-4 h-4 text-brand-600" />
                                <span>{isFr ? "Historique des Évaluations & Examens Réalisés" : "سجل الامتحانات والاختبارات التقييمية المجتازة"}</span>
                            </h3>

                            {trainee.exam_attempts && trainee.exam_attempts.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {trainee.exam_attempts.map((attempt) => (
                                        <div
                                            key={attempt.id}
                                            className="p-5 rounded-2xl border border-zinc-200 dark:border-white/5 bg-zinc-50 dark:bg-white/[0.02] flex items-center justify-between"
                                        >
                                            <div>
                                                <h4 className="text-xs font-black text-zinc-900 dark:text-white">
                                                    {attempt.exam?.title || 'امتحان تقييمي'}
                                                </h4>
                                                <p className="text-[11px] text-zinc-400 mt-1">
                                                    {isFr ? "Date : " : "التاريخ: "}{formatDateTime(attempt.completed_at)}
                                                </p>
                                            </div>
                                            <div className="text-left">
                                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-black font-mono ${
                                                    attempt.passed
                                                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                                        : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                                                }`}>
                                                    {attempt.score} / {attempt.total_possible}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center bg-zinc-50 dark:bg-white/[0.02] rounded-2xl border border-zinc-200 dark:border-white/5 text-zinc-400 text-xs">
                                    {isFr ? "Aucun examen enregistré pour ce stagiaire jusqu'à présent." : "لم يقم المتربص باجتياز أي امتحانات مسجلة حتى الآن."}
                                </div>
                            )}
                        </div>
                    )}

                    {/* TAB 4: AUDIT TIMELINE */}
                    {activeTab === 'history' && (
                        <div className="p-5 rounded-3xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5 space-y-4">
                            <h3 className="text-xs font-black text-zinc-900 dark:text-white flex items-center gap-2">
                                <History className="w-4 h-4 text-brand-600" />
                                <span>{isFr ? "Chronologie des Événements & Traçabilité" : "المخطط الزمني للعمليات الموثقة بقاعدة البيانات"}</span>
                            </h3>

                            <div className="relative border-r-2 border-brand-500/30 mr-3 space-y-6 pt-2">
                                <div className="relative pr-6">
                                    <div className="absolute -right-2 top-0.5 w-3.5 h-3.5 rounded-full bg-brand-600 border-2 border-white dark:border-[#151028]" />
                                    <p className="text-xs font-black text-zinc-900 dark:text-white">{isFr ? "Inscription & Création du Dossier" : "تسجيل واستيراد ملف المتربص"}</p>
                                    <p className="text-[11px] text-zinc-400 font-mono mt-0.5">{formatDateTime(trainee.created_at)}</p>
                                </div>

                                {trainee.certified_at && (
                                    <div className="relative pr-6">
                                        <div className="absolute -right-2 top-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#151028]" />
                                        <p className="text-xs font-black text-emerald-600 dark:text-emerald-400">{isFr ? "Homologation & Validation Officielle par l'Établissement" : "المصادقة الرسمية والاعتماد من طرف المؤسسة"}</p>
                                        <p className="text-[11px] text-zinc-400 font-mono mt-0.5">{formatDateTime(trainee.certified_at)}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                </div>

                {/* 4. Modal Footer Actions */}
                <div className="px-5 sm:px-7 py-4 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.02] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                    <a
                        href={`/trainees/${trainee.id}/receipt`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-xs font-black shadow-md hover:scale-102 active:scale-98 transition"
                    >
                        <Printer className="w-4 h-4" />
                        <span>{isFr ? "Imprimer le Récépissé Officiel (avec QR Code)" : "طباعة وصل التسجيل الرسمي (مع الباركود والـ QR)"}</span>
                    </a>

                    <button
                        onClick={onClose}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/50 dark:hover:bg-white/5 text-xs font-bold transition"
                    >
                        {isFr ? "Fermer le Dossier" : "إغلاق الملف"}
                    </button>
                </div>

            </div>

            {/* High-Res Passport Zoom Modal */}
            {passportZoom && (
                <div 
                    className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
                    onClick={() => setPassportZoom(false)}
                >
                    <div 
                        className="relative max-w-4xl max-h-[92vh] bg-white dark:bg-[#151028] rounded-3xl overflow-hidden shadow-2xl p-4 border border-zinc-300 dark:border-white/10 flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-white/10">
                            <span className="text-xs font-black text-zinc-900 dark:text-white">
                                جواز سفر رقم: <span className="font-mono text-brand-600">{trainee.passport_number}</span>
                            </span>
                            <button
                                onClick={() => setPassportZoom(false)}
                                className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10"
                            >
                                <X className="w-5 h-5 text-zinc-400" />
                            </button>
                        </div>
                        <div className="p-2 flex items-center justify-center max-h-[80vh] overflow-auto">
                            <img
                                src={passportUrl}
                                alt="جواز السفر بالحجم الكامل"
                                className="max-w-full max-h-[75vh] object-contain rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}
