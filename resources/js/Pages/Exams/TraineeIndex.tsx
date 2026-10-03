import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import { 
    GraduationCap, 
    Clock, 
    Award, 
    CheckCircle2, 
    ArrowLeft, 
    AlertCircle, 
    BookOpen,
    HelpCircle
} from 'lucide-react';

interface ExamItem {
    id: number;
    title: string;
    description?: string;
    duration_minutes: number;
    total_score: number;
    passing_score: number;
    questions_count: number;
    specialty: string;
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
    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <GraduationCap className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                            بوابة الامتحانات والتقييم الدوري الإلكتروني
                        </h1>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            المتربص: <span className="font-bold text-zinc-700 dark:text-zinc-200">{trainee.first_name} {trainee.last_name}</span> ({trainee.registration_code})
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="بوابة الامتحانات الإلكترونية" />

            <div className="max-w-5xl mx-auto space-y-6">
                {exams.length === 0 ? (
                    <Card>
                        <div className="py-12 text-center text-zinc-400 space-y-3">
                            <BookOpen className="w-12 h-12 mx-auto text-zinc-400" />
                            <h3 className="text-base font-bold text-zinc-700 dark:text-zinc-200">لا توجد امتحانات مقررة حالياً</h3>
                            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                                سيتم إشعارك فور إدراج مواعيد الامتحانات التقييمية الخاصة بتخصصك من طرف الإدارة التكوينية المشرفة.
                            </p>
                        </div>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {exams.map((exam) => {
                            const isCompleted = exam.attempt && exam.attempt.status === 'COMPLETED';
                            const hasPassed = isCompleted && exam.attempt?.passed;

                            return (
                                <div
                                    key={exam.id}
                                    className="bg-white dark:bg-[#171226] rounded-2xl border border-zinc-200 dark:border-[#2D2247] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-5"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-brand-500/10 text-brand-600 dark:text-brand-400 font-mono">
                                                {exam.specialty}
                                            </span>
                                            {isCompleted ? (
                                                <Badge variant={hasPassed ? 'success' : 'danger'}>
                                                    {hasPassed ? 'ناجح' : 'راسب'} ({exam.attempt?.score} / {exam.total_score})
                                                </Badge>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
                                                    <Clock className="w-3 h-3" />
                                                    متاح للاجتياز
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-base font-bold text-zinc-900 dark:text-white leading-snug">
                                            {exam.title}
                                        </h3>

                                        {exam.description && (
                                            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                                                {exam.description}
                                            </p>
                                        )}

                                        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-100 dark:border-[#2D2247] text-center text-xs">
                                            <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-2 rounded-xl">
                                                <span className="text-[11px] text-zinc-400 block">المدة</span>
                                                <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{exam.duration_minutes} دقيقة</span>
                                            </div>
                                            <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-2 rounded-xl">
                                                <span className="text-[11px] text-zinc-400 block">الأسئلة</span>
                                                <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">{exam.questions_count} أسئلة</span>
                                            </div>
                                            <div className="bg-zinc-50 dark:bg-[#0F0B1A] p-2 rounded-xl">
                                                <span className="text-[11px] text-zinc-400 block">العلامة</span>
                                                <span className="font-bold text-brand-600 dark:text-brand-400 font-mono">{exam.total_score} نقطة</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        {isCompleted ? (
                                            <Link
                                                href={`/exams/attempts/${exam.attempt?.id}/result`}
                                                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-zinc-300 dark:border-[#2D2247] hover:bg-zinc-100 dark:hover:bg-[#1E1733] text-zinc-800 dark:text-zinc-200 text-xs font-bold transition"
                                            >
                                                <Award className="w-4 h-4 text-brand-600" />
                                                عرض كشف النتيجة والتفاصيل
                                            </Link>
                                        ) : (
                                            <Link
                                                href={`/exams/${exam.id}/take`}
                                                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-xs font-bold shadow-md hover:shadow-lg transition"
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
        </AuthenticatedLayout>
    );
}
