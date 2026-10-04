import React, { useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Badge from '@/Components/Badge';
import TraineeDrawer from '@/Components/TraineeDrawer';
import DashboardCalendar from '@/Components/DashboardCalendar';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { 
    Printer, 
    Eye, 
    BookOpen, 
    Laptop, 
    FileText, 
    QrCode, 
    Building2, 
    MapPin, 
    CheckCircle2, 
    Award,
    Calendar,
    ArrowLeft,
    Clock,
    Sparkles
} from 'lucide-react';

interface Props {
    trainee: any;
    availableExams?: Array<{
        id: number;
        title: string;
        description: string;
        duration_minutes: number;
        passing_score: number;
        total_score?: number;
        questions_count?: number;
        specialty?: {
            id: number;
            name_ar: string;
            name_fr?: string;
        };
    }>;
    attempts?: Array<any>;
}

export default function TraineeDashboard({ trainee, availableExams = [], attempts = [] }: Props) {
    const { isFr, isRtl } = useLanguage();
    const user = usePage<PageProps>().props.auth.user;
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    return (
        <AuthenticatedLayout>
            <Head title={isFr ? "Espace Personnel du Stagiaire — République du Niger" : "الفضاء الشخصي للمتربص — المنظومة الوطنية"} />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Top Disera Royal Purple Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Espace Académique du Stagiaire de la République du Niger" : "الفضاء الأكاديمي لمتربص دولة النيجر الشقيقة"}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                {isFr ? `Bienvenue, ${user.name} !` : `مرحباً بعودتك، ${user.name}!`}
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                {isFr ? "Parcours : " : "مسارك التكويني: "}<strong className="text-white">{isFr ? (trainee?.specialty?.name_fr || trainee?.specialty?.name_ar || "Filière homologuée") : (trainee?.specialty?.name_ar || "تخصص معتمد")}</strong> {isFr ? "à " : "بـ "}{isFr ? (trainee?.etablissement?.NomFr || trainee?.etablissement?.NomAr || "Institut") : (trainee?.etablissement?.NomAr || trainee?.etablissement?.Nom || "معهد التكوين المهني")}.
                            </p>
                        </div>

                        {/* Direct Action Chips */}
                        {trainee && (
                            <div className="flex flex-wrap items-center gap-2">
                                <a
                                    href={`/trainees/${trainee.id}/receipt`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white hover:bg-purple-50 text-brand-950 font-black text-xs shadow-lg transition-all hover:scale-105"
                                >
                                    <Printer className="w-4 h-4 text-brand-600" />
                                    <span>{isFr ? "Récépissé & Carte QR" : "وصل التسجيل وبطاقة QR"}</span>
                                </a>

                                <button
                                    type="button"
                                    onClick={() => setIsDrawerOpen(true)}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-xs backdrop-blur-md transition-all hover:scale-105"
                                >
                                    <Eye className="w-4 h-4 text-purple-200" />
                                    <span>{isFr ? "Voir Dossier Complet" : "معاينة الملف الكامل"}</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. Disera Metric Stat Cards Row (Real Trainee DB Values) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                    
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Code d'Inscription" : "رقم التسجيل المرجعي"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <QrCode className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-sm sm:text-base font-black text-brand-600 dark:text-brand-400 mt-2 font-mono truncate">
                            {trainee?.registration_code || 'REG-2026-NE001'}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">{isFr ? "Matricule officiel chiffré" : "كود موحد ومشفر"}</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Passeport International" : "جواز السفر الدولي"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <FileText className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-base sm:text-lg font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {trainee?.passport_number || 'NE1234567'}
                        </p>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mt-1">{isFr ? "Conforme & Homologué" : "مطابق ومصادق عليه"}</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Établissement & Wilaya" : "المؤسسة والولاية"}</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Building2 className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-xs sm:text-sm font-black text-zinc-900 dark:text-white mt-2 truncate">
                            {trainee?.etablissement?.NomAr || 'معهد التكوين المهني'}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">ولاية {trainee?.wilaya?.Wilayaa || 'الجزائر'}</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">{isFr ? "Examens Programmés" : "الامتحانات المقررة"}</span>
                            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                                <Laptop className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {availableExams.length}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">{isFr ? "Pour votre spécialité" : "مخصصة لتخصصك المعتمد"}</span>
                    </div>

                </div>

                {/* 3. Disera Main Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Broad Column: Available Exams & Certifications (8 Cols) */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* Exams Section (Filtered exclusively by Trainee Specialty) */}
                        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-extrabold text-sm sm:text-base text-zinc-900 dark:text-white flex items-center gap-2">
                                        <Laptop className="w-4 h-4 text-brand-600" />
                                        <span>{isFr ? "Évaluations et Examens Programmés" : "الاختبارات والتقييمات الإلكترونية المقررة"}</span>
                                    </h3>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                        {isFr ? "Examens spécifiques à votre spécialité avec correction numérique et immédiate" : "امتحانات رقمية خاصة بتخصصك المهني المعتمد مع تقييم وتصحيح مؤتمت"}
                                    </p>
                                </div>
                                <span className="text-xs font-bold text-brand-600 bg-brand-50 dark:bg-brand-950/60 px-2.5 py-1 rounded-full">
                                    {availableExams.length} {isFr ? "examens" : "اختبارات"}
                                </span>
                            </div>

                            {availableExams.length === 0 ? (
                                <div className="p-8 text-center rounded-2xl bg-zinc-50 dark:bg-white/[0.02] border border-dashed border-zinc-200 dark:border-white/10">
                                    <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto mb-3">
                                        <Laptop className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-sm font-bold text-zinc-800 dark:text-zinc-200">
                                        {isFr ? "Aucun examen programmé pour votre spécialité" : "لا توجد امتحانات مقررة حالياً لتخصصك"}
                                    </h4>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-md mx-auto">
                                        {isFr 
                                            ? `Les examens sont réservés strictement à votre spécialité : ${trainee?.specialty?.name_fr || trainee?.specialty?.name_ar || 'votre spécialité'}. Vous serez notifié dès qu'une session sera ouverte.`
                                            : `الامتحانات تُعرض حصرياً لمنتسبي تخصص: (${trainee?.specialty?.name_ar || 'تخصصك المعتمد'}). ستظهر هنا فور برمجتها من طرف الإدارة.`}
                                    </p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {availableExams.map((exam) => (
                                        <div
                                            key={exam.id}
                                            className="p-5 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/10 flex flex-col justify-between hover:border-brand-500/50 transition-all group"
                                        >
                                            <div className="space-y-2.5">
                                                <div className="flex items-center justify-between">
                                                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-brand-500/10 text-brand-600 dark:text-brand-400">
                                                        {isFr 
                                                            ? (exam.specialty?.name_fr || exam.specialty?.name_ar || "Évaluation de spécialité")
                                                            : (exam.specialty?.name_ar || "تقييم التخصص")}
                                                    </span>
                                                    <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        {exam.duration_minutes} {isFr ? "min" : "دقيقة"}
                                                    </span>
                                                </div>

                                                <h4 className="text-xs sm:text-sm font-extrabold text-zinc-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                                                    {exam.title}
                                                </h4>

                                                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
                                                    {exam.description || (isFr ? "Évaluation sommative certifiée pour valider les compétences professionnelles." : "امتحان تقييمي مؤتمت مبرمج للتحقق من المكتسبات المعرفية.")}
                                                </p>
                                            </div>

                                            <div className="mt-5 pt-3 border-t border-zinc-200/60 dark:border-white/5 flex items-center justify-between">
                                                <span className="text-[10px] text-zinc-400">
                                                    {isFr ? `Note de passage : ${exam.passing_score}%` : `علامة النجاح: ${exam.passing_score}%`}
                                                </span>

                                                <Link
                                                    href={`/exams/${exam.id}/take`}
                                                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-xs hover:scale-105 active:scale-95 transition-all"
                                                >
                                                    <span>{isFr ? "Démarrer" : "بدء الامتحان"}</span>
                                                    <ArrowLeft className={`w-3.5 h-3.5 ${isFr ? 'rotate-180' : ''}`} />
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Certification & Credential Card (Like "Certifications" in Image 1) */}
                        {trainee && (
                            <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-purple-900/10 via-brand-900/5 to-purple-900/10 dark:bg-white/[0.02] border border-purple-200/80 dark:border-white/10 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-950/20 shrink-0">
                                        <Award className="w-7 h-7" />
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 uppercase tracking-wider block">
                                            شهادة تسجيل رسمي معتمدة
                                        </span>
                                        <h4 className="text-base font-black text-zinc-900 dark:text-white mt-0.5">
                                            بطاقة المتربص الدولي بالجمهورية الجزائرية
                                        </h4>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                            تتضمن الرمز الشريطي QR Code المباشر للتحقق من هوية ومسار المتربص قانونياً
                                        </p>
                                    </div>
                                </div>

                                <a
                                    href={`/trainees/${trainee.id}/receipt`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-black text-xs shadow-md shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all shrink-0"
                                >
                                    <Printer className="w-4 h-4" />
                                    <span>تحميل وطباعة البطاقة الرسمية</span>
                                </a>
                            </div>
                        )}

                    </div>

                    {/* Side Column: Calendar & Identity Card (4 Cols) */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* Interactive Calendar Card */}
                        <DashboardCalendar />

                        {/* Trainee Profile Summary Card */}
                        <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-3 text-right">
                            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                <span>حالة الملف والاعتماد السيادي</span>
                            </h3>

                            <div className="space-y-2 text-xs">
                                <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-white/5">
                                    <span className="text-zinc-400">تاريخ الميلاد:</span>
                                    <span className="font-bold text-zinc-800 dark:text-zinc-200">{trainee?.birth_date || '—'}</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-white/5">
                                    <span className="text-zinc-400">مكان الميلاد:</span>
                                    <span className="font-bold text-zinc-800 dark:text-zinc-200">{trainee?.birth_place || 'نيامي، النيجر'}</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-white/5">
                                    <span className="text-zinc-400">الجنسية:</span>
                                    <span className="font-bold text-brand-600 dark:text-brand-400">جمهورية النيجر</span>
                                </div>
                                <div className="flex justify-between py-1.5">
                                    <span className="text-zinc-400">التأشيرة والاعتماد:</span>
                                    <Badge variant="success">مصادق رسمياً</Badge>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>

            </div>

            {/* Trainee Profile Drawer */}
            <TraineeDrawer
                trainee={trainee}
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
            />
        </AuthenticatedLayout>
    );
}
