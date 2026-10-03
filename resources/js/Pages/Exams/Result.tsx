import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { 
    Award, 
    Printer, 
    ArrowRight, 
    CheckCircle2, 
    XCircle, 
    GraduationCap, 
    Calendar, 
    User, 
    Building2,
    ShieldCheck
} from 'lucide-react';

interface Props {
    attempt: {
        id: number;
        score: number;
        total_possible: number;
        passed: boolean;
        completed_at: string;
        answers: Record<string, string>;
        exam: {
            id: number;
            title: string;
            passing_score: number;
            total_score: number;
            questions: {
                id: number;
                question_text: string;
                option_a: string;
                option_b: string;
                option_c: string;
                option_d?: string;
                correct_option: string;
                points: number;
            }[];
        };
        trainee: {
            first_name: string;
            last_name: string;
            registration_code: string;
            passport_number: string;
            wilaya?: { Wilayaa: string };
            etablissement?: { NomAr?: string; NomFr?: string; Nom?: string };
            specialty?: { name_ar: string; code?: string };
        };
    };
}

export default function Result({ attempt }: Props) {
    const { exam, trainee } = attempt;
    const percentage = Math.round((attempt.score / attempt.total_possible) * 100);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-zinc-100 dark:bg-[#0F0B1A] py-8 px-4 text-zinc-900 dark:text-[#F8FAFC] font-sans" dir="rtl">
            <Head title={`كشف نتيجة الامتحان: ${exam.title}`} />

            {/* Action Bar */}
            <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between print:hidden">
                <Link
                    href="/exams"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#171226] border border-zinc-300 dark:border-[#2D2247] rounded-xl text-sm font-semibold hover:bg-zinc-50 dark:hover:bg-[#1E1733] transition"
                >
                    <ArrowRight className="w-4 h-4" />
                    العودة للامتحانات
                </Link>

                <button
                    onClick={handlePrint}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition"
                >
                    <Printer className="w-4 h-4" />
                    طباعة كشف النتيجة
                </button>
            </div>

            {/* Result Paper */}
            <div className="max-w-4xl mx-auto bg-white text-zinc-900 shadow-xl rounded-2xl print:rounded-none print:shadow-none print:border-none border border-zinc-200 p-8 sm:p-12 space-y-6">
                
                {/* Header */}
                <div className="text-center border-b-2 border-zinc-800 pb-5 mb-6">
                    <div className="text-sm font-bold">الجمهورية الجزائرية الديمقراطية الشعبية</div>
                    <div className="text-xs text-zinc-500 mb-2">وزارة التكوين والتعليم المهنيين</div>
                    <div className="text-lg font-black text-brand-800 my-1">
                        كشف نتيجة التقييم الإلكتروني والامتحان الدوري
                    </div>
                    <p className="text-xs text-zinc-600">
                        برنامج التكوين المهني لمتدربي دولة النيجر الشقيقة بالجزائر
                    </p>
                </div>

                {/* Score Hero Box */}
                <div className={`p-6 rounded-2xl border-2 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-right ${
                    attempt.passed 
                        ? 'bg-emerald-500/10 border-emerald-500/30' 
                        : 'bg-rose-500/10 border-rose-500/30'
                }`}>
                    <div className="space-y-1">
                        <span className="text-xs font-bold text-zinc-500">عنوان الامتحان التقييمي:</span>
                        <h2 className="text-lg font-black text-zinc-900">{exam.title}</h2>
                        <p className="text-xs text-zinc-600">
                            المتربص: <span className="font-bold">{trainee.first_name} {trainee.last_name}</span> • رقم التسجيل: <span className="font-mono font-bold">{trainee.registration_code}</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-center">
                            <span className="text-xs font-semibold text-zinc-500 block">العلامة المحصلة</span>
                            <span className={`text-4xl font-black font-mono tracking-tight ${
                                attempt.passed ? 'text-emerald-700' : 'text-rose-700'
                            }`}>
                                {attempt.score} <span className="text-lg text-zinc-400 font-normal">/ {attempt.total_possible}</span>
                            </span>
                        </div>

                        <div className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 ${
                            attempt.passed 
                                ? 'bg-emerald-600 text-white' 
                                : 'bg-rose-600 text-white'
                        }`}>
                            {attempt.passed ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                            <span>{attempt.passed ? 'ناجح ومصادق عليه' : 'راسب (تتطلب الإعادة)'}</span>
                        </div>
                    </div>
                </div>

                {/* Meta details table */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-50 p-4 rounded-xl border border-zinc-200 text-xs">
                    <div>
                        <span className="text-zinc-500 block">التخصص:</span>
                        <span className="font-bold text-zinc-900">{trainee.specialty?.name_ar || '—'}</span>
                    </div>
                    <div>
                        <span className="text-zinc-500 block">المؤسسة:</span>
                        <span className="font-bold text-zinc-900">{trainee.etablissement?.NomAr || trainee.etablissement?.NomFr || trainee.etablissement?.Nom || '—'}</span>
                    </div>
                    <div>
                        <span className="text-zinc-500 block">النسبة المئوية:</span>
                        <span className="font-bold font-mono text-zinc-900">{percentage}%</span>
                    </div>
                    <div>
                        <span className="text-zinc-500 block">تاريخ الإجراء:</span>
                        <span className="font-bold font-mono text-zinc-900">{new Date(attempt.completed_at).toLocaleDateString('ar-DZ')}</span>
                    </div>
                </div>

                {/* Questions Breakdown */}
                <div className="space-y-4 pt-4">
                    <h3 className="text-sm font-bold text-zinc-800 flex items-center gap-2">
                        <Award className="w-4 h-4 text-brand-600" />
                        تفاصيل الإجابات وتقييم الأسئلة
                    </h3>

                    <div className="space-y-3">
                        {exam.questions.map((q, idx) => {
                            const userAnswer = attempt.answers ? attempt.answers[q.id] : null;
                            const isCorrect = userAnswer && userAnswer.toUpperCase() === q.correct_option;

                            return (
                                <div key={q.id} className="p-4 rounded-xl border border-zinc-200 bg-zinc-50/50 space-y-2 text-xs">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex items-start gap-2">
                                            <span className="font-bold text-zinc-400">س{idx + 1}:</span>
                                            <p className="font-bold text-zinc-900">{q.question_text}</p>
                                        </div>
                                        <span className={`px-2 py-0.5 rounded font-mono font-bold shrink-0 ${
                                            isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                                        }`}>
                                            {isCorrect ? `+${q.points}` : '0'} / {q.points}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                                        <div>
                                            <span className="text-zinc-500">إجابتك: </span>
                                            <span className={`font-mono font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                                                الخيار ({userAnswer || 'لم تتم الإجابة'})
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-zinc-500">الإجابة الصحيحة: </span>
                                            <span className="font-mono font-bold text-zinc-900">الخيار ({q.correct_option})</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Official Stamp Block */}
                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-zinc-200 text-center text-xs font-bold text-zinc-700">
                    <div>
                        <p className="mb-12">أستاذ المادة والتقييم البيداغوجي</p>
                        <p className="text-zinc-400 font-normal">التأشيرة والملاحظة</p>
                    </div>
                    <div>
                        <p className="mb-12">مدير المؤسسة التكوينية</p>
                        <p className="text-zinc-400 font-normal">الختم والتوقيع</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
