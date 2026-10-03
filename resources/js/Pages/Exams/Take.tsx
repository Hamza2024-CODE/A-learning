import React, { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import { 
    Clock, 
    ShieldAlert, 
    CheckCircle2, 
    AlertTriangle, 
    HelpCircle, 
    Send, 
    GraduationCap,
    Loader2
} from 'lucide-react';

interface Question {
    id: number;
    question_text: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d?: string | null;
    points: number;
}

interface Props {
    exam: {
        id: number;
        title: string;
        description?: string;
        duration_minutes: number;
        total_score: number;
        passing_score: number;
    };
    questions: Question[];
    trainee: {
        first_name: string;
        last_name: string;
        registration_code: string;
    };
}

export default function Take({ exam, questions, trainee }: Props) {
    const [timeLeftSeconds, setTimeLeftSeconds] = useState(exam.duration_minutes * 60);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
    const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

    const [isSubmitting, setIsSubmitting] = useState(false);

    // Countdown Timer Effect
    useEffect(() => {
        if (timeLeftSeconds <= 0) {
            handleFinalSubmit();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeftSeconds((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeftSeconds]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    };

    const handleOptionSelect = (questionId: number, optionKey: string) => {
        setSelectedAnswers((prev) => ({
            ...prev,
            [questionId]: optionKey,
        }));
    };

    const handleFinalSubmit = () => {
        setIsSubmitting(true);
        router.post(`/exams/${exam.id}/submit`, {
            answers: selectedAnswers,
        }, {
            onFinish: () => setIsSubmitting(false),
        });
    };

    const answeredCount = Object.keys(selectedAnswers).length;
    const progressPercent = questions.length > 0 ? (answeredCount / questions.length) * 100 : 0;
    const isTimeLow = timeLeftSeconds < 300; // less than 5 minutes

    return (
        <div className="min-h-screen bg-zinc-100 dark:bg-[#0F0B1A] text-zinc-900 dark:text-[#F8FAFC] pb-16 font-sans" dir="rtl">
            <Head title={`اجتياز الامتحان: ${exam.title}`} />

            {/* Sticky Header with Timer & Progress */}
            <header className="sticky top-0 z-30 bg-white dark:bg-[#171226] border-b border-zinc-200 dark:border-[#2D2247] shadow-sm">
                <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                            <h1 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white truncate max-w-xs sm:max-w-md">
                                {exam.title}
                            </h1>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                            المتربص: <span className="font-semibold text-zinc-700 dark:text-zinc-200">{trainee.first_name} {trainee.last_name}</span>
                        </p>
                    </div>

                    {/* Countdown Timer Badge */}
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-mono font-bold text-base transition-colors ${
                        isTimeLow
                            ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400 animate-pulse'
                            : 'bg-brand-500/10 border-brand-500/20 text-brand-600 dark:text-brand-400'
                    }`}>
                        <Clock className="w-4 h-4" />
                        <span>{formatTime(timeLeftSeconds)}</span>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-zinc-200 dark:bg-[#2D2247] h-1.5">
                    <div 
                        className="bg-brand-600 h-1.5 transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </header>

            {/* Questions Container */}
            <main className="max-w-4xl mx-auto px-4 pt-8 space-y-6">
                
                {/* Meta summary card */}
                <div className="bg-white dark:bg-[#171226] p-4 rounded-2xl border border-zinc-200 dark:border-[#2D2247] flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-600" />
                        <span>تمت الإجابة على <span className="font-bold text-zinc-900 dark:text-white">{answeredCount}</span> من أصل <span className="font-bold text-zinc-900 dark:text-white">{questions.length}</span> سؤال</span>
                    </div>
                    <div>
                        <span>علامة النجاح: <span className="font-bold text-brand-600 dark:text-brand-400">{exam.passing_score} / {exam.total_score}</span></span>
                    </div>
                </div>

                {/* Questions List */}
                <div className="space-y-6">
                    {questions.map((q, idx) => {
                        const currentChoice = selectedAnswers[q.id];

                        const options = [
                            { key: 'A', text: q.option_a },
                            { key: 'B', text: q.option_b },
                            { key: 'C', text: q.option_c },
                            ...(q.option_d ? [{ key: 'D', text: q.option_d }] : []),
                        ];

                        return (
                            <div 
                                key={q.id}
                                className={`bg-white dark:bg-[#171226] p-6 rounded-2xl border transition-all ${
                                    currentChoice 
                                        ? 'border-brand-500/40 shadow-sm' 
                                        : 'border-zinc-200 dark:border-[#2D2247]'
                                }`}
                            >
                                <div className="flex items-start justify-between gap-4 pb-4 mb-4 border-b border-zinc-100 dark:border-[#2D2247]">
                                    <div className="flex items-start gap-3">
                                        <span className="w-7 h-7 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold flex items-center justify-center shrink-0">
                                            {idx + 1}
                                        </span>
                                        <p className="text-base font-bold text-zinc-900 dark:text-white leading-relaxed">
                                            {q.question_text}
                                        </p>
                                    </div>
                                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-zinc-100 dark:bg-[#0F0B1A] text-zinc-500 dark:text-zinc-400 shrink-0">
                                        {q.points} نقاط
                                    </span>
                                </div>

                                {/* Options Radio List */}
                                <div className="grid grid-cols-1 gap-3">
                                    {options.map((opt) => {
                                        const isSelected = currentChoice === opt.key;

                                        return (
                                            <button
                                                type="button"
                                                key={opt.key}
                                                onClick={() => handleOptionSelect(q.id, opt.key)}
                                                className={`w-full text-right p-3.5 rounded-xl border flex items-center gap-3 transition-all ${
                                                    isSelected
                                                        ? 'bg-brand-500/10 border-brand-500 text-zinc-900 dark:text-white font-bold ring-1 ring-brand-500'
                                                        : 'border-zinc-200 dark:border-[#2D2247] hover:bg-zinc-50 dark:hover:bg-[#1E1733] text-zinc-700 dark:text-zinc-300'
                                                }`}
                                            >
                                                <span className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-mono font-bold shrink-0 ${
                                                    isSelected
                                                        ? 'bg-brand-600 border-brand-600 text-white'
                                                        : 'border-zinc-300 dark:border-[#2D2247] text-zinc-500'
                                                }`}>
                                                    {opt.key}
                                                </span>
                                                <span className="text-sm">{opt.text}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Submit Action Block */}
                <div className="pt-4 flex items-center justify-between">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        تأكد من مراجعة كافة إجاباتك قبل إرسال ورقة الامتحان للمصادقة الآلية.
                    </p>

                    <button
                        type="button"
                        onClick={() => setConfirmSubmitOpen(true)}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all"
                    >
                        <Send className="w-4 h-4" />
                        <span>تسليم وتثبيت ورقة الامتحان</span>
                    </button>
                </div>
            </main>

            {/* Confirmation Modal */}
            {confirmSubmitOpen && (
                <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-[#171226] max-w-md w-full rounded-2xl p-6 border border-zinc-200 dark:border-[#2D2247] shadow-2xl space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0">
                                <AlertTriangle className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                                    تأكيد تسليم ورقة الامتحان
                                </h3>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    لقد قمت بالإجابة على {answeredCount} من أصل {questions.length} سؤال.
                                </p>
                            </div>
                        </div>

                        <p className="text-xs text-zinc-600 dark:text-zinc-300">
                            فور التأكيد، سيتم احتساب النتيجة تلقائياً ولا يمكن الرجوع أو تعديل الإجابات المسجلة.
                        </p>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setConfirmSubmitOpen(false)}
                                className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-[#2D2247] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-[#1E1733] text-xs font-semibold"
                            >
                                مواصلة الإجابة
                            </button>
                            <button
                                type="button"
                                disabled={isSubmitting}
                                onClick={handleFinalSubmit}
                                className="inline-flex items-center gap-2 px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow transition"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        جاري المعالجة...
                                    </>
                                ) : (
                                    'نعم، تسليم الامتحان'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
