import React, { useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import { Head, Link } from '@inertiajs/react';
import { 
    GraduationCap, 
    BookOpen, 
    Clock, 
    Award, 
    CheckCircle2, 
    ArrowLeft, 
    Sparkles, 
    AlertCircle, 
    Info, 
    Check, 
    HelpCircle 
} from 'lucide-react';

interface ExamItem {
    id: number;
    title: string;
    description: string;
    duration_minutes: number;
    total_score: number;
    passing_score: number;
    questions_count: number;
    specialty: string;
    specialty_fr?: string;
    attempt?: {
        id: number;
        status: string;
        score: number;
        passed: boolean;
        completed_at?: string;
    } | null;
}

interface Props {
    exams: ExamItem[];
    trainee: {
        first_name: string;
        last_name: string;
        registration_code: string;
    };
}

export default function TraineeIndex({ exams, trainee }: Props) {
    const { isFr, isRtl } = useLanguage();
    const [showGuide, setShowGuide] = useState(true);

    return (
        <AuthenticatedLayout>
            <Head title="بوابة الامتحانات والتقييم الإلكتروني" />

            <div className="space-y-6">
                
                {/* 1. Top Disera Royal Purple Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>فضاء المتربص — الامتحانات البيداغوجية</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                مرحباً، {trainee.first_name}!
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                هنا يمكنك اجتياز الامتحانات التقييمية المقررة لتخصصك، فحص النتائج واستخراج كشوف النقاط الرسمية.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs">
                            <span className="text-purple-200">رمز التسجيل المعتمد:</span>
                            <span className="font-mono font-bold text-white bg-white/20 px-2 py-0.5 rounded-lg">
                                {trainee.registration_code}
                            </span>
                        </div>
                    </div>
                </div>

                {/* 2. Trainee Quick Guide Card */}
                {showGuide && (
                    <div className="p-5 rounded-3xl bg-purple-50 dark:bg-[#1E1733] border border-purple-200 dark:border-purple-800/40 relative">
                        <button
                            onClick={() => setShowGuide(false)}
                            className="absolute top-4 start-4 text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                        >
                            إخفاء الدليل
                        </button>
                        <div className="flex items-center gap-2.5 text-brand-700 dark:text-purple-300 mb-3">
                            <Info className="w-5 h-5" />
                            <h3 className="text-xs font-black">إرشادات اجتياز الاختبار الإلكتروني</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-zinc-600 dark:text-zinc-300">
                            <div className="p-3 bg-white/80 dark:bg-white/5 rounded-xl">
                                <strong>1. الوقت محدد:</strong> يبدأ المؤقت التنازلي فور فتح الاختبار، تأكد من تسليم الإجابات قبل انتهاء الوقت.
                            </div>
                            <div className="p-3 bg-white/80 dark:bg-white/5 rounded-xl">
                                <strong>2. أسئلة متعددة:</strong> اختر الإجابة الأصح لكل سؤال، ولا تترك أسئلة فارغة.
                            </div>
                            <div className="p-3 bg-white/80 dark:bg-white/5 rounded-xl">
                                <strong>3. النتيجة فورية:</strong> يتم إعلان نجاحك وكشف النقاط مباشرة مع شهادة التقييم الرقمية.
                            </div>
                        </div>
                    </div>
                )}

                {/* 3. Exams List */}
                <div className="space-y-4">
                    <h2 className="text-sm sm:text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-brand-600" />
                        <span>الامتحانات المتاحة والمجتازة</span>
                    </h2>

                    {exams.length === 0 ? (
                        <div className="p-12 text-center bg-white dark:bg-[#171226] rounded-3xl border border-dashed border-zinc-200 dark:border-white/10 text-zinc-400 text-xs space-y-2">
                            <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center mx-auto mb-2">
                                <GraduationCap className="w-6 h-6" />
                            </div>
                            <p className="font-bold text-zinc-800 dark:text-zinc-200 text-sm">
                                {isFr ? "Aucun examen programmé pour votre filière pour l'instant" : "لا توجد امتحانات مقررة حالياً لتخصصك المهني"}
                            </p>
                            <p className="text-zinc-400 text-xs">
                                {isFr ? "Les examens sont strictement filtrés selon votre spécialité d'inscription." : "يتم حصر الامتحانات تلقائياً وفق التخصص المعتمد في بطاقتك التدريبية."}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {exams.map((exam) => {
                                const isCompleted = exam.attempt && exam.attempt.status === 'COMPLETED';
                                const hasPassed = isCompleted && exam.attempt?.passed;

                                return (
                                    <div
                                        key={exam.id}
                                        className="bg-white dark:bg-[#171226] rounded-3xl border border-zinc-200/80 dark:border-white/10 p-5 sm:p-6 shadow-xs hover:border-brand-500/40 transition flex flex-col justify-between space-y-4"
                                    >
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-mono">
                                                    {isFr ? (exam.specialty_fr || exam.specialty) : exam.specialty}
                                                </span>
                                                {isCompleted ? (
                                                    <Badge variant={hasPassed ? 'success' : 'danger'}>
                                                        {hasPassed ? 'ناجح' : 'راسب'} ({exam.attempt?.score} / {exam.total_score})
                                                    </Badge>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
                                                        <Clock className="w-3 h-3" />
                                                        متاح للاجتياز
                                                    </span>
                                                )}
                                            </div>

                                            <h3 className="text-base font-black text-zinc-900 dark:text-white leading-snug">
                                                {exam.title}
                                            </h3>

                                            {exam.description && (
                                                <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                                                    {exam.description}
                                                </p>
                                            )}

                                            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-100 dark:border-white/5 text-center text-xs">
                                                <div className="bg-zinc-50 dark:bg-white/[0.02] p-2 rounded-xl">
                                                    <span className="text-[10px] text-zinc-400 block">المدة</span>
                                                    <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{exam.duration_minutes} دقيقة</span>
                                                </div>
                                                <div className="bg-zinc-50 dark:bg-white/[0.02] p-2 rounded-xl">
                                                    <span className="text-[10px] text-zinc-400 block">الأسئلة</span>
                                                    <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{exam.questions_count} أسئلة</span>
                                                </div>
                                                <div className="bg-zinc-50 dark:bg-white/[0.02] p-2 rounded-xl">
                                                    <span className="text-[10px] text-zinc-400 block">العلامة</span>
                                                    <span className="font-bold text-brand-600 dark:text-brand-400 font-mono">{exam.total_score} نقطة</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            {isCompleted ? (
                                                <Link
                                                    href={`/exams/attempts/${exam.attempt?.id}/result`}
                                                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-zinc-300 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-800 dark:text-zinc-200 text-xs font-bold transition"
                                                >
                                                    <Award className="w-4 h-4 text-brand-600" />
                                                    عرض كشف النتيجة والشهادة
                                                </Link>
                                            ) : (
                                                <Link
                                                    href={`/exams/${exam.id}/take`}
                                                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-xs font-black shadow-md hover:scale-105 active:scale-95 transition"
                                                >
                                                    <span>بدء الامتحان الإلكتروني</span>
                                                    <ArrowLeft className="w-4 h-4" />
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

            </div>
        </AuthenticatedLayout>
    );
}
