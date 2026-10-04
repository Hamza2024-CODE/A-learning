import React, { useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
import Badge from '@/Components/Badge';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { 
    GraduationCap, 
    Clock, 
    FileCheck, 
    Award, 
    Sparkles, 
    Play, 
    Users, 
    CheckCircle2, 
    XCircle,
    AlertCircle,
    BarChart3,
    Edit3,
    Power,
    X,
    Save,
    PlusCircle,
    FileSpreadsheet,
    Layers,
    BookOpen,
    FileText,
    Tag,
    Loader2,
    HelpCircle,
    Trash2,
    Plus,
    Eye,
    Search,
    Filter,
    ArrowUpRight,
    Check,
    ListChecks,
    CheckCircle
} from 'lucide-react';

interface QuestionItem {
    id: number;
    exam_id: number;
    question_text: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    correct_option: string;
    points: number;
}

interface AttemptItem {
    id: number;
    trainee_id: number;
    exam_id: number;
    started_at: string;
    completed_at: string;
    score: number;
    total_possible: number;
    status: string;
    passed: boolean;
    answers?: Record<string, string>;
    exam?: {
        id: number;
        title: string;
        total_score: number;
        passing_score: number;
        specialty?: {
            id: number;
            name_ar: string;
            code: string;
        };
    };
    trainee?: {
        id: number;
        first_name: string;
        last_name: string;
        registration_code: string;
        wilaya?: { id: number; name_ar: string; code: string };
        etablissement?: { id: number; NomAr: string; NomFr?: string; Nom?: string };
        specialty?: { id: number; name_ar: string; code: string };
    };
}

interface SpecialtyItem {
    id: number;
    name_ar: string;
    name_fr?: string;
    code: string;
    description?: string;
    is_active: boolean;
    trainees_count?: number;
    exams_count?: number;
}

interface ExamItem {
    id: number;
    title: string;
    description?: string;
    duration_minutes: number;
    total_score: number;
    passing_score: number;
    is_active: boolean;
    questions_count?: number;
    attempts_count?: number;
    specialty_id?: number;
    specialty?: {
        id: number;
        name_ar: string;
        code: string;
    };
    creator?: {
        id: number;
        name: string;
    };
    questions?: QuestionItem[];
    attempts?: AttemptItem[];
}

interface Props {
    exams: ExamItem[];
    specialties: SpecialtyItem[];
    attempts?: AttemptItem[];
    canManage: boolean;
}

export default function ExamsIndex({ exams = [], specialties = [], attempts = [], canManage }: Props) {
    const { isFr, isRtl, l, t, locale } = useLanguage();
    const user = usePage<PageProps>().props.auth.user;
    const [activeTab, setActiveTab] = useState<'exams' | 'attempts' | 'specialties'>('exams');

    // Edit Exam Modal State
    const [editingExam, setEditingExam] = useState<ExamItem | null>(null);
    const [editExamForm, setEditExamForm] = useState({
        title: '',
        description: '',
        duration_minutes: 30,
        passing_score: 10,
        total_score: 20,
        is_active: true,
    });

    // Add Exam Modal State
    const [isAddExamOpen, setIsAddExamOpen] = useState(false);
    const [addExamForm, setAddExamForm] = useState({
        title: '',
        specialty_id: specialties[0]?.id ? String(specialties[0].id) : '',
        description: '',
        duration_minutes: 45,
        passing_score: 10,
        total_score: 20,
        is_active: true,
    });

    // Add Specialty Modal State
    const [isAddSpecialtyOpen, setIsAddSpecialtyOpen] = useState(false);
    const [addSpecialtyForm, setAddSpecialtyForm] = useState({
        name_ar: '',
        name_fr: '',
        code: '',
        description: '',
        is_active: true,
    });

    // Edit Specialty Modal State
    const [editingSpecialty, setEditingSpecialty] = useState<SpecialtyItem | null>(null);
    const [editSpecialtyForm, setEditSpecialtyForm] = useState({
        name_ar: '',
        name_fr: '',
        code: '',
        description: '',
        is_active: true,
    });

    // Managing Questions Modal State
    const [managingQuestionsExam, setManagingQuestionsExam] = useState<ExamItem | null>(null);
    const [isAddingQuestion, setIsAddingQuestion] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState<QuestionItem | null>(null);
    const [questionForm, setQuestionForm] = useState({
        question_text: '',
        option_a: '',
        option_b: '',
        option_c: '',
        option_d: '',
        correct_option: 'A',
        points: 4,
    });

    // Attempts Tab Filter & Search State
    const [attemptExamFilter, setAttemptExamFilter] = useState<string>('all');
    const [attemptStatusFilter, setAttemptStatusFilter] = useState<string>('all');
    const [attemptSearchQuery, setAttemptSearchQuery] = useState<string>('');

    const [saving, setSaving] = useState(false);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    // Current Exam being managed with questions
    const currentQuestions = useMemo(() => {
        if (!managingQuestionsExam) return [];
        // find from exams list to get updated questions
        const found = exams.find(e => e.id === managingQuestionsExam.id);
        return found?.questions || managingQuestionsExam.questions || [];
    }, [managingQuestionsExam, exams]);

    const totalQuestionsPoints = useMemo(() => {
        return currentQuestions.reduce((acc, q) => acc + Number(q.points || 0), 0);
    }, [currentQuestions]);

    // Filtered attempts list
    const filteredAttempts = useMemo(() => {
        return attempts.filter(att => {
            if (attemptExamFilter !== 'all' && String(att.exam_id) !== attemptExamFilter) {
                return false;
            }
            if (attemptStatusFilter === 'passed' && !att.passed) return false;
            if (attemptStatusFilter === 'failed' && att.passed) return false;

            if (attemptSearchQuery.trim()) {
                const q = attemptSearchQuery.toLowerCase();
                const traineeName = `${att.trainee?.first_name || ''} ${att.trainee?.last_name || ''}`.toLowerCase();
                const regCode = (att.trainee?.registration_code || '').toLowerCase();
                const examTitle = (att.exam?.title || '').toLowerCase();
                return traineeName.includes(q) || regCode.includes(q) || examTitle.includes(q);
            }
            return true;
        });
    }, [attempts, attemptExamFilter, attemptStatusFilter, attemptSearchQuery]);

    // Attempts Metrics
    const attemptsMetrics = useMemo(() => {
        const total = attempts.length;
        const passedCount = attempts.filter(a => a.passed).length;
        const passRate = total > 0 ? Math.round((passedCount / total) * 100) : 0;
        const avgScore = total > 0 
            ? (attempts.reduce((acc, a) => acc + Number(a.score || 0), 0) / total).toFixed(1) 
            : '0.0';
        return { total, passedCount, passRate, avgScore };
    }, [attempts]);

    // Toggle Exam Active Status
    const handleToggleExam = (exam: ExamItem) => {
        const actionText = exam.is_active ? 'تعطيل' : 'تفعيل';
        if (!confirm(`هل أنت متأكد من رغبتك في ${actionText} هذا الاختبار؟`)) return;

        router.patch(route('exams.toggle-active', exam.id), {}, {
            preserveScroll: true,
        });
    };

    // Toggle Specialty Active Status
    const handleToggleSpecialty = (spec: SpecialtyItem) => {
        const actionText = spec.is_active ? 'تعطيل' : 'تفعيل';
        if (!confirm(`هل أنت متأكد من رغبتك في ${actionText} هذا التخصص التكويني؟`)) return;

        router.patch(route('specialties.toggle-active', spec.id), {}, {
            preserveScroll: true,
        });
    };

    // Open Edit Exam
    const handleOpenEditExam = (exam: ExamItem) => {
        setEditingExam(exam);
        setEditExamForm({
            title: exam.title,
            description: exam.description || '',
            duration_minutes: exam.duration_minutes,
            passing_score: exam.passing_score,
            total_score: exam.total_score,
            is_active: exam.is_active,
        });
    };

    // Save Edit Exam
    const handleSaveEditExam = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingExam) return;

        setSaving(true);
        router.put(route('exams.update', editingExam.id), editExamForm, {
            preserveScroll: true,
            onSuccess: () => {
                setEditingExam(null);
                setSaving(false);
            },
            onError: () => setSaving(false),
        });
    };

    // Create New Exam
    const handleCreateExam = (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setFormErrors({});

        router.post(route('exams.store'), addExamForm, {
            preserveScroll: true,
            onSuccess: () => {
                setIsAddExamOpen(false);
                setAddExamForm({
                    title: '',
                    specialty_id: specialties[0]?.id ? String(specialties[0].id) : '',
                    description: '',
                    duration_minutes: 45,
                    passing_score: 10,
                    total_score: 20,
                    is_active: true,
                });
                setSaving(false);
            },
            onError: (errs) => {
                setFormErrors(errs);
                setSaving(false);
            },
        });
    };

    // Create New Specialty
    const handleCreateSpecialty = (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setFormErrors({});

        router.post(route('specialties.store'), addSpecialtyForm, {
            preserveScroll: true,
            onSuccess: () => {
                setIsAddSpecialtyOpen(false);
                setAddSpecialtyForm({
                    name_ar: '',
                    name_fr: '',
                    code: '',
                    description: '',
                    is_active: true,
                });
                setSaving(false);
            },
            onError: (errs) => {
                setFormErrors(errs);
                setSaving(false);
            },
        });
    };

    // Open Edit Specialty
    const handleOpenEditSpecialty = (spec: SpecialtyItem) => {
        setEditingSpecialty(spec);
        setEditSpecialtyForm({
            name_ar: spec.name_ar,
            name_fr: spec.name_fr || '',
            code: spec.code,
            description: spec.description || '',
            is_active: spec.is_active,
        });
    };

    // Save Edit Specialty
    const handleSaveEditSpecialty = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingSpecialty) return;

        setSaving(true);
        router.put(route('specialties.update', editingSpecialty.id), editSpecialtyForm, {
            preserveScroll: true,
            onSuccess: () => {
                setEditingSpecialty(null);
                setSaving(false);
            },
            onError: () => setSaving(false),
        });
    };

    // Questions Management Handlers
    const handleOpenManageQuestions = (exam: ExamItem) => {
        setManagingQuestionsExam(exam);
        setIsAddingQuestion(false);
        setEditingQuestion(null);
    };

    const handleStartAddQuestion = () => {
        setIsAddingQuestion(true);
        setEditingQuestion(null);
        setQuestionForm({
            question_text: '',
            option_a: '',
            option_b: '',
            option_c: '',
            option_d: '',
            correct_option: 'A',
            points: 4,
        });
        setFormErrors({});
    };

    const handleStartEditQuestion = (q: QuestionItem) => {
        setEditingQuestion(q);
        setIsAddingQuestion(false);
        setQuestionForm({
            question_text: q.question_text,
            option_a: q.option_a,
            option_b: q.option_b,
            option_c: q.option_c,
            option_d: q.option_d,
            correct_option: q.correct_option,
            points: Number(q.points),
        });
        setFormErrors({});
    };

    const handleSaveQuestion = (e: React.FormEvent) => {
        e.preventDefault();
        if (!managingQuestionsExam) return;

        setSaving(true);
        setFormErrors({});

        if (editingQuestion) {
            router.put(route('exams.questions.update', editingQuestion.id), questionForm, {
                preserveScroll: true,
                onSuccess: () => {
                    setEditingQuestion(null);
                    setSaving(false);
                },
                onError: (errs) => {
                    setFormErrors(errs);
                    setSaving(false);
                },
            });
        } else {
            router.post(route('exams.questions.store', managingQuestionsExam.id), questionForm, {
                preserveScroll: true,
                onSuccess: () => {
                    setIsAddingQuestion(false);
                    setSaving(false);
                    setQuestionForm({
                        question_text: '',
                        option_a: '',
                        option_b: '',
                        option_c: '',
                        option_d: '',
                        correct_option: 'A',
                        points: 4,
                    });
                },
                onError: (errs) => {
                    setFormErrors(errs);
                    setSaving(false);
                },
            });
        }
    };

    const handleDeleteQuestion = (q: QuestionItem) => {
        if (!confirm('هل أنت متأكد من رغبتك في حذف هذا السؤال من بنك أسئلة الامتحان؟')) return;

        router.delete(route('exams.questions.destroy', q.id), {
            preserveScroll: true,
        });
    };

    const handleSwitchToAttemptsForExam = (examId: number) => {
        setAttemptExamFilter(String(examId));
        setActiveTab('attempts');
    };

    const totalAttempts = attempts.length || exams.reduce((acc, curr) => acc + (curr.attempts_count || 0), 0);
    const activeExamsCount = exams.filter(e => e.is_active).length;

    return (
        <AuthenticatedLayout>
            <Head title="الامتحانات والتقييمات والتصحيح ونقاط المتربصين" />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Header Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-purple-200 mb-2 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Système National d'Évaluation Pédagogique & Gestion des Notes" : "المنظومة الوطنية للتقييم البيداغوجي وإدارة الامتحانات والنقاط"}</span>
                            </div>
                            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                                الامتحانات، بنك الأسئلة وكشف نقاط المتدربين
                            </h1>
                            <p className="text-xs sm:text-sm text-purple-200/80 max-w-2xl mt-1">
                                إدراج وتعديل الامتحانات التقييمية، إدارة بنك الأسئلة وتحديد الإجابات النموذجية، والاطلاع على تصحيح محاولات المتربصين وكشوف نقاطهم المعتمدة.
                            </p>
                        </div>

                        {/* Management Action Buttons */}
                        {canManage && (
                            <div className="flex flex-wrap items-center gap-3">
                                <a
                                    href={route('reports.export.exams')}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 rounded-2xl text-xs font-black backdrop-blur-md shadow-md transition-all hover:scale-102"
                                    title="تصدير كشف نتائج ومحاولات الامتحانات بصيغة إكسل"
                                >
                                    <FileSpreadsheet className="w-4 h-4 text-emerald-300" />
                                    <span>{isFr ? "Exporter les Résultats (Excel)" : "تصدير النتائج (Excel)"}</span>
                                </a>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setFormErrors({});
                                        setIsAddExamOpen(true);
                                    }}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white rounded-2xl text-xs font-black shadow-lg shadow-purple-900/40 border border-white/20 transition-all hover:scale-102"
                                >
                                    <PlusCircle className="w-4 h-4" />
                                    <span>{isFr ? "Créer un Nouvel Examen" : "إضافة امتحان جديد"}</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setFormErrors({});
                                        setIsAddSpecialtyOpen(true);
                                    }}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 active:bg-white/30 text-white rounded-2xl text-xs font-black backdrop-blur-md border border-white/25 transition-all hover:scale-102"
                                >
                                    <Layers className="w-4 h-4" />
                                    <span>إضافة تخصص جديد</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. Key Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-zinc-400">إجمالي الامتحانات</p>
                            <p className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">{exams.length}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                            <GraduationCap className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-emerald-600">الامتحانات المفعلة</p>
                            <p className="text-xl font-black text-emerald-600 mt-0.5">{activeExamsCount}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-amber-600">محاولات الامتحانات</p>
                            <p className="text-xl font-black text-amber-600 mt-0.5">{attempts.length || totalAttempts}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                            <FileCheck className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-brand-600">التخصصات المعتمدة</p>
                            <p className="text-xl font-black text-brand-600 mt-0.5">{specialties.length}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-brand-600 flex items-center justify-center">
                            <Layers className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* 3. Navigation Tabs */}
                <div className="flex border-b border-zinc-200 dark:border-white/10 gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveTab('exams')}
                        className={`pb-3 px-4 text-xs font-black transition-all border-b-2 flex items-center gap-2 ${
                            activeTab === 'exams'
                                ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                                : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
                        }`}
                    >
                        <BookOpen className="w-4 h-4" />
                        <span>بنك الامتحانات والتقييمات</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-purple-100 dark:bg-purple-950 text-brand-700 dark:text-brand-300 font-mono">
                            {exams.length}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('attempts')}
                        className={`pb-3 px-4 text-xs font-black transition-all border-b-2 flex items-center gap-2 ${
                            activeTab === 'attempts'
                                ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                                : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
                        }`}
                    >
                        <Award className="w-4 h-4" />
                        <span>كشف النقاط وتصحيح المحاولات</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 font-mono">
                            {attempts.length}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('specialties')}
                        className={`pb-3 px-4 text-xs font-black transition-all border-b-2 flex items-center gap-2 ${
                            activeTab === 'specialties'
                                ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                                : 'border-transparent text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'
                        }`}
                    >
                        <Layers className="w-4 h-4" />
                        <span>دليل التخصصات التكوينية</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-mono">
                            {specialties.length}
                        </span>
                    </button>
                </div>

                {/* TAB 1: EXAMS CATALOG */}
                {activeTab === 'exams' && (
                    <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {exams.map((exam) => (
                                <div 
                                    key={exam.id}
                                    className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group relative"
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <span className="font-mono text-[10px] font-bold text-zinc-400 bg-zinc-100 dark:bg-white/5 px-2 py-0.5 rounded-md">
                                                ID: #{exam.id}
                                            </span>

                                            <div className="flex items-center gap-1.5">
                                                {exam.is_active ? (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                                                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                                        <span>نشط</span>
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-800/40">
                                                        <XCircle className="w-3 h-3 text-rose-500" />
                                                        <span>{isFr ? "Désactivé" : "معطل"}</span>
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <h3 className="text-sm font-black text-zinc-900 dark:text-white leading-snug mb-1">
                                            {exam.title}
                                        </h3>
                                        <p className="text-xs text-brand-700 dark:text-brand-300 font-bold mb-2">
                                            {exam.specialty?.name_ar || 'عام لجميع الشعب التكوينية'}
                                        </p>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed mb-4">
                                            {exam.description || 'امتحان تقييمي دوري لقياس المعارف النظرية والتطبيقية في الميدان التكويني.'}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t border-zinc-100 dark:border-white/5 space-y-3">
                                        <div className="grid grid-cols-3 gap-2 text-center text-xs">
                                            <div className="p-2 rounded-xl bg-zinc-50 dark:bg-white/5">
                                                <span className="text-[10px] text-zinc-400 block">المدة</span>
                                                <span className="font-bold font-mono text-zinc-800 dark:text-zinc-200">{exam.duration_minutes} د</span>
                                            </div>
                                            <div className="p-2 rounded-xl bg-zinc-50 dark:bg-white/5">
                                                <span className="text-[10px] text-zinc-400 block">الأسئلة</span>
                                                <span className="font-bold font-mono text-zinc-800 dark:text-zinc-200">{exam.questions?.length ?? exam.questions_count ?? 0}</span>
                                            </div>
                                            <div className="p-2 rounded-xl bg-zinc-50 dark:bg-white/5">
                                                <span className="text-[10px] text-zinc-400 block">العلامة</span>
                                                <span className="font-bold font-mono text-brand-600 dark:text-brand-400">{exam.passing_score}/{exam.total_score}</span>
                                            </div>
                                        </div>

                                        {/* Action buttons: Manage Questions, View Scores & Edit */}
                                        <div className="space-y-2 pt-1">
                                            <div className="grid grid-cols-2 gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleOpenManageQuestions(exam)}
                                                    className="py-2 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-950/70 border border-purple-200 dark:border-purple-800/40 text-brand-700 dark:text-brand-300 text-xs font-black transition flex items-center justify-center gap-1.5 shadow-xs"
                                                >
                                                    <ListChecks className="w-3.5 h-3.5" />
                                                    <span>إدارة الأسئلة ({exam.questions?.length ?? exam.questions_count ?? 0})</span>
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleSwitchToAttemptsForExam(exam.id)}
                                                    className="py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-950/70 border border-amber-200 dark:border-amber-800/40 text-amber-700 dark:text-amber-300 text-xs font-black transition flex items-center justify-center gap-1.5 shadow-xs"
                                                >
                                                    <Award className="w-3.5 h-3.5" />
                                                    <span>كشف النقاط ({exam.attempts?.length ?? exam.attempts_count ?? 0})</span>
                                                </button>
                                            </div>

                                            {canManage && (
                                                <div className="flex items-center gap-2 pt-1 border-t border-zinc-100 dark:border-white/5">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleOpenEditExam(exam)}
                                                        className="flex-1 py-1.5 px-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 text-xs font-bold text-zinc-700 dark:text-zinc-200 transition flex items-center justify-center gap-1.5"
                                                    >
                                                        <Edit3 className="w-3.5 h-3.5" />
                                                        <span>تعديل المعايير</span>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleToggleExam(exam)}
                                                        className={`py-1.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
                                                            exam.is_active
                                                                ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 border border-rose-200 dark:border-rose-800/40'
                                                                : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/40'
                                                        }`}
                                                        title={exam.is_active ? 'تعطيل الامتحان' : 'تفعيل الامتحان'}
                                                    >
                                                        <Power className="w-3.5 h-3.5" />
                                                        <span>{exam.is_active ? 'تعطيل' : 'تفعيل'}</span>
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* TAB 2: ATTEMPTS, CORRECTIONS & SCORES SHEET */}
                {activeTab === 'attempts' && (
                    <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                        {/* Summary Metrics */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                                <span className="text-[11px] font-bold text-zinc-400 block">إجمالي المحاولات المصححة</span>
                                <span className="text-xl font-black text-zinc-900 dark:text-white mt-1 block font-mono">
                                    {attemptsMetrics.total}
                                </span>
                            </div>
                            <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                                <span className="text-[11px] font-bold text-emerald-600 block">الناجحون والمصادق عليهم</span>
                                <span className="text-xl font-black text-emerald-600 mt-1 block font-mono">
                                    {attemptsMetrics.passedCount}
                                </span>
                            </div>
                            <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                                <span className="text-[11px] font-bold text-brand-600 block">{isFr ? "Taux Global de Réussite" : "نسبة النجاح العامة"}</span>
                                <span className="text-xl font-black text-brand-600 mt-1 block font-mono">
                                    %{attemptsMetrics.passRate}
                                </span>
                            </div>
                            <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                                <span className="text-[11px] font-bold text-amber-600 block">متوسط العلامات</span>
                                <span className="text-xl font-black text-amber-600 mt-1 block font-mono">
                                    {attemptsMetrics.avgScore} <span className="text-xs text-zinc-400">/ 20</span>
                                </span>
                            </div>
                        </div>

                        {/* Filters & Search Toolbar */}
                        <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="relative w-full md:w-80">
                                <Search className="w-4 h-4 absolute right-3 top-3 text-zinc-400" />
                                <input
                                    type="text"
                                    placeholder="بحث باسم المتربص، رقم التسجيل، أو الامتحان..."
                                    value={attemptSearchQuery}
                                    onChange={(e) => setAttemptSearchQuery(e.target.value)}
                                    className="w-full pr-9 pl-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                                <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-bold">
                                    <Filter className="w-3.5 h-3.5" />
                                    <span>الامتحان:</span>
                                </div>
                                <select
                                    value={attemptExamFilter}
                                    onChange={(e) => setAttemptExamFilter(e.target.value)}
                                    className="py-1.5 px-3 text-xs rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-bold focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="all">كافة الامتحانات ({exams.length})</option>
                                    {exams.map(e => (
                                        <option key={e.id} value={String(e.id)}>{e.title}</option>
                                    ))}
                                </select>

                                <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-bold mr-2">
                                    <span>النتيجة:</span>
                                </div>
                                <select
                                    value={attemptStatusFilter}
                                    onChange={(e) => setAttemptStatusFilter(e.target.value)}
                                    className="py-1.5 px-3 text-xs rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-bold focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="all">الكل ({attempts.length})</option>
                                    <option value="passed">الناجحون فقط</option>
                                    <option value="failed">الراسبون فقط</option>
                                </select>
                            </div>
                        </div>

                        {/* Attempts Table */}
                        <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-right text-xs">
                                    <thead className="bg-zinc-50/80 dark:bg-white/5 text-zinc-500 font-bold border-b border-zinc-100 dark:border-white/10">
                                        <tr>
                                            <th className="py-3.5 px-4">المتربص (الاسم ورقم التسجيل)</th>
                                            <th className="py-3.5 px-4">الامتحان والتخصص</th>
                                            <th className="py-3.5 px-4">المؤسسة والولاية</th>
                                            <th className="py-3.5 px-4 text-center">العلامة المحصلة</th>
                                            <th className="py-3.5 px-4 text-center">التقييم والحالة</th>
                                            <th className="py-3.5 px-4 text-center">{isFr ? "Date de Session" : "تاريخ الإجراء"}</th>
                                            <th className="py-3.5 px-4 text-center">كشف التصحيح</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                                        {filteredAttempts.length > 0 ? (
                                            filteredAttempts.map((att) => {
                                                const percentage = att.total_possible > 0 
                                                    ? Math.round((att.score / att.total_possible) * 100) 
                                                    : 0;

                                                return (
                                                    <tr key={att.id} className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors">
                                                        <td className="py-3.5 px-4">
                                                            <div className="font-black text-zinc-900 dark:text-white">
                                                                {att.trainee?.first_name} {att.trainee?.last_name}
                                                            </div>
                                                            <div className="text-[11px] font-mono text-zinc-400 mt-0.5">
                                                                {att.trainee?.registration_code || '—'}
                                                            </div>
                                                        </td>

                                                        <td className="py-3.5 px-4">
                                                            <div className="font-bold text-zinc-800 dark:text-zinc-200">
                                                                {att.exam?.title || `امتحان #${att.exam_id}`}
                                                            </div>
                                                            <div className="text-[11px] text-brand-600 dark:text-brand-400 mt-0.5">
                                                                {att.exam?.specialty?.name_ar || att.trainee?.specialty?.name_ar || 'عام'}
                                                            </div>
                                                        </td>

                                                        <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-400">
                                                            <div className="font-semibold text-zinc-800 dark:text-zinc-200">
                                                                {att.trainee?.etablissement?.NomAr || att.trainee?.etablissement?.NomFr || '—'}
                                                            </div>
                                                            <div className="text-[11px] text-zinc-400">
                                                                {att.trainee?.wilaya?.name_ar || '—'}
                                                            </div>
                                                        </td>

                                                        <td className="py-3.5 px-4 text-center">
                                                            <div className="inline-flex flex-col items-center">
                                                                <span className={`text-sm font-black font-mono ${
                                                                    att.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                                                                }`}>
                                                                    {att.score} <span className="text-zinc-400 text-xs">/ {att.total_possible}</span>
                                                                </span>
                                                                <div className="w-16 h-1.5 bg-zinc-200 dark:bg-white/10 rounded-full mt-1 overflow-hidden">
                                                                    <div 
                                                                        className={`h-full rounded-full ${att.passed ? 'bg-emerald-500' : 'bg-rose-500'}`}
                                                                        style={{ width: `${Math.min(100, percentage)}%` }}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </td>

                                                        <td className="py-3.5 px-4 text-center">
                                                            {att.passed ? (
                                                                <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                                                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                                                    <span>ناجح ومصادق عليه</span>
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1 text-[11px] font-black text-rose-600 bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 rounded-full border border-rose-200 dark:border-rose-800/40">
                                                                    <XCircle className="w-3.5 h-3.5 text-rose-500" />
                                                                    <span>راسب (إعادة)</span>
                                                                </span>
                                                            )}
                                                        </td>

                                                        <td className="py-3.5 px-4 text-center font-mono text-zinc-500 dark:text-zinc-400 text-[11px]">
                                                            {att.completed_at ? new Date(att.completed_at).toLocaleString('ar-DZ') : '—'}
                                                        </td>

                                                        <td className="py-3.5 px-4 text-center">
                                                            <Link
                                                                href={route('exams.result', att.id)}
                                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-50 hover:bg-brand-100 dark:bg-purple-950/50 dark:hover:bg-purple-950/80 text-brand-700 dark:text-brand-300 font-bold border border-brand-200 dark:border-purple-800/40 transition shadow-xs"
                                                            >
                                                                <Eye className="w-3.5 h-3.5" />
                                                                <span>معاينة كشف التصحيح</span>
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        ) : (
                                            <tr>
                                                <td colSpan={7} className="py-12 text-center text-zinc-400">
                                                    <FileCheck className="w-8 h-8 mx-auto mb-2 opacity-30" />
                                                    <p className="font-bold text-sm">لا توجد محاولات امتحانات مسجلة تطابق معايير البحث الحالية.</p>
                                                    <p className="text-xs text-zinc-400 mt-1">ستظهر هنا نتائج وتصحيح إجابات المتربصين بمجرد إنهائهم للامتحانات.</p>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB 3: SPECIALTIES CATALOG */}
                {activeTab === 'specialties' && (
                    <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                        <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-right text-xs">
                                    <thead className="bg-zinc-50/80 dark:bg-white/5 text-zinc-500 font-bold border-b border-zinc-100 dark:border-white/10">
                                        <tr>
                                            <th className="py-3.5 px-4">التخصص التكويني</th>
                                            <th className="py-3.5 px-4">الرمز المرجعي</th>
                                            <th className="py-3.5 px-4 text-center">المتربصون المسجلون</th>
                                            <th className="py-3.5 px-4 text-center">الامتحانات المربوطة</th>
                                            <th className="py-3.5 px-4 text-center">الحالة</th>
                                            {canManage && <th className="py-3.5 px-4 text-center">الإجراءات</th>}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                                        {specialties.length > 0 ? (
                                            specialties.map((spec) => (
                                                <tr key={spec.id} className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors">
                                                    <td className="py-3.5 px-4">
                                                        <div className="font-bold text-zinc-900 dark:text-white">
                                                            {spec.name_ar}
                                                        </div>
                                                        {spec.name_fr && (
                                                            <div className="text-[11px] text-zinc-400 font-normal" dir="ltr">
                                                                {spec.name_fr}
                                                            </div>
                                                        )}
                                                        {spec.description && (
                                                            <div className="text-[10px] text-zinc-500 line-clamp-1 mt-0.5">
                                                                {spec.description}
                                                            </div>
                                                        )}
                                                    </td>

                                                    <td className="py-3.5 px-4">
                                                        <span className="font-mono font-bold text-brand-600 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded border border-purple-200 dark:border-purple-800/40">
                                                            {spec.code}
                                                        </span>
                                                    </td>

                                                    <td className="py-3.5 px-4 text-center font-bold font-mono text-zinc-800 dark:text-zinc-200">
                                                        {spec.trainees_count || 0}
                                                    </td>

                                                    <td className="py-3.5 px-4 text-center font-bold font-mono text-zinc-800 dark:text-zinc-200">
                                                        {spec.exams_count || 0}
                                                    </td>

                                                    <td className="py-3.5 px-4 text-center">
                                                        {spec.is_active ? (
                                                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                                                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                                                <span>نشط</span>
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/50 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-800/40">
                                                                <XCircle className="w-3.5 h-3.5 text-rose-500" />
                                                                <span>{isFr ? "Désactivé" : "معطل"}</span>
                                                            </span>
                                                        )}
                                                    </td>

                                                    {canManage && (
                                                        <td className="py-3.5 px-4 text-center">
                                                            <div className="flex items-center justify-center gap-1.5">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleOpenEditSpecialty(spec)}
                                                                    className="p-1.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-200 transition"
                                                                    title="تعديل بيانات التخصص"
                                                                >
                                                                    <Edit3 className="w-4 h-4" />
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleToggleSpecialty(spec)}
                                                                    className={`p-1.5 rounded-xl transition ${
                                                                        spec.is_active
                                                                            ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 border border-rose-200 dark:border-rose-800/40'
                                                                            : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/40'
                                                                    }`}
                                                                    title={spec.is_active ? 'تعطيل التخصص' : 'تفعيل التخصص'}
                                                                >
                                                                    <Power className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    )}
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={6} className="py-8 text-center text-zinc-400">
                                                    لا توجد تخصصات مسجلة حالياً.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* MODAL 1: بنك وإدارة أسئلة الامتحان (MANAGE EXAM QUESTIONS MODAL) */}
            {managingQuestionsExam && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in overflow-y-auto">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-4xl p-6 sm:p-7 space-y-6 animate-scale-up my-8 max-h-[90vh] flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex items-start justify-between pb-4 border-b border-zinc-100 dark:border-white/10 shrink-0">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 dark:bg-purple-950 text-brand-700 dark:text-brand-300 mb-1">
                                    <ListChecks className="w-3.5 h-3.5" />
                                    <span>بنك الأسئلة والتقييمات النموذجية</span>
                                </div>
                                <h3 className="text-lg font-black text-zinc-900 dark:text-white">
                                    إدارة أسئلة: {managingQuestionsExam.title}
                                </h3>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                                    تحديد الأسئلة، الخيارات الأربعة، الإجابة الصحيحة المعتمدة، والنقاط المخصصة لكل سؤال.
                                </p>
                            </div>
                            <button
                                onClick={() => {
                                    setManagingQuestionsExam(null);
                                    setIsAddingQuestion(false);
                                    setEditingQuestion(null);
                                }}
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Exam Questions Points Balance Tracker */}
                        <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shrink-0">
                            <div className="flex flex-wrap items-center gap-3">
                                <div>
                                    <span className="text-zinc-400 block text-[10px]">{isFr ? "Nombre de Questions" : "عدد الأسئلة"}</span>
                                    <span className="font-black text-zinc-900 dark:text-white font-mono text-sm">
                                        {currentQuestions.length} أسئلة
                                    </span>
                                </div>
                                <div className="h-6 w-px bg-zinc-200 dark:bg-white/10" />
                                <div>
                                    <span className="text-zinc-400 block text-[10px]">مجموع نقاط الأسئلة الحالية</span>
                                    <span className="font-black font-mono text-sm text-brand-600 dark:text-brand-400">
                                        {totalQuestionsPoints.toFixed(2)} <span className="text-xs text-zinc-400">/ {managingQuestionsExam.total_score}</span>
                                    </span>
                                </div>
                                <div className="h-6 w-px bg-zinc-200 dark:bg-white/10" />
                                <div>
                                    {Math.abs(totalQuestionsPoints - Number(managingQuestionsExam.total_score)) < 0.05 ? (
                                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                                            <CheckCircle className="w-3.5 h-3.5" />
                                            <span>النقاط متطابقة تماماً مع العلامة الكلية</span>
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-200 dark:border-amber-800/40">
                                            <AlertCircle className="w-3.5 h-3.5" />
                                            <span>مجموع النقاط ({totalQuestionsPoints.toFixed(1)}) يختلف عن العلامة الكلية ({managingQuestionsExam.total_score})</span>
                                        </span>
                                    )}
                                </div>
                            </div>

                            {canManage && !isAddingQuestion && !editingQuestion && (
                                <button
                                    type="button"
                                    onClick={handleStartAddQuestion}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md shadow-purple-900/20 transition hover:scale-102"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span>إضافة سؤال جديد</span>
                                </button>
                            )}
                        </div>

                        {/* Scrollable Questions Body */}
                        <div className="overflow-y-auto space-y-4 flex-1 pr-1">
                            
                            {/* Inline Form: Add or Edit Question */}
                            {(isAddingQuestion || editingQuestion) && (
                                <form onSubmit={handleSaveQuestion} className="p-5 rounded-2xl border-2 border-brand-500/50 bg-brand-50/20 dark:bg-purple-950/20 space-y-4 text-xs animate-scale-up">
                                    <div className="flex items-center justify-between pb-2 border-b border-brand-200 dark:border-purple-800/40">
                                        <div className="flex items-center gap-2">
                                            <HelpCircle className="w-4 h-4 text-brand-600" />
                                            <span className="font-black text-sm text-zinc-900 dark:text-white">
                                                {editingQuestion ? `تعديل السؤال (#${editingQuestion.id})` : 'إدراج سؤال جديد في الامتحان'}
                                            </span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsAddingQuestion(false);
                                                setEditingQuestion(null);
                                            }}
                                            className="text-zinc-400 hover:text-zinc-600"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div>
                                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                            نص السؤال التقييمي <span className="text-rose-500">*</span>
                                        </label>
                                        <textarea
                                            rows={2}
                                            required
                                            placeholder="اكتب نص السؤال بوضوح هنا..."
                                            value={questionForm.question_text}
                                            onChange={(e) => setQuestionForm({ ...questionForm, question_text: e.target.value })}
                                            className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-black/30 text-zinc-900 dark:text-white font-bold focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                        />
                                        {formErrors.question_text && <p className="text-[10px] text-rose-500 mt-1">{formErrors.question_text}</p>}
                                    </div>

                                    {/* 4 Choices Grid */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                            <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                                الخيار (A) <span className="text-rose-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="الخيار الأول..."
                                                value={questionForm.option_a}
                                                onChange={(e) => setQuestionForm({ ...questionForm, option_a: e.target.value })}
                                                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-black/30 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                                الخيار (B) <span className="text-rose-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="الخيار الثاني..."
                                                value={questionForm.option_b}
                                                onChange={(e) => setQuestionForm({ ...questionForm, option_b: e.target.value })}
                                                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-black/30 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                                الخيار (C) <span className="text-rose-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="الخيار الثالث..."
                                                value={questionForm.option_c}
                                                onChange={(e) => setQuestionForm({ ...questionForm, option_c: e.target.value })}
                                                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-black/30 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                                الخيار (D) <span className="text-rose-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="الخيار الرابع..."
                                                value={questionForm.option_d}
                                                onChange={(e) => setQuestionForm({ ...questionForm, option_d: e.target.value })}
                                                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-black/30 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Correct Option Selector & Points Input */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                                        <div>
                                            <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                                الإجابة الصحيحة المعتمدة للتصحيح <span className="text-rose-500">*</span>
                                            </label>
                                            <div className="grid grid-cols-4 gap-2">
                                                {['A', 'B', 'C', 'D'].map((opt) => (
                                                    <button
                                                        key={opt}
                                                        type="button"
                                                        onClick={() => setQuestionForm({ ...questionForm, correct_option: opt })}
                                                        className={`py-2 rounded-xl font-black font-mono text-xs transition border flex items-center justify-center gap-1 ${
                                                            questionForm.correct_option === opt
                                                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-900/30'
                                                                : 'bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-white/10 hover:border-emerald-500'
                                                        }`}
                                                    >
                                                        {questionForm.correct_option === opt && <Check className="w-3.5 h-3.5" />}
                                                        <span>خيار ({opt})</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                                النقاط المخصصة لهذا السؤال <span className="text-rose-500">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                required
                                                step="0.25"
                                                min="0.5"
                                                max="100"
                                                value={questionForm.points}
                                                onChange={(e) => setQuestionForm({ ...questionForm, points: parseFloat(e.target.value) || 1 })}
                                                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-white dark:bg-black/30 text-zinc-900 dark:text-white font-mono font-bold focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                            />
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center justify-end gap-3 pt-3 border-t border-brand-200 dark:border-purple-800/40">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsAddingQuestion(false);
                                                setEditingQuestion(null);
                                            }}
                                            className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                        >
                                            {isFr ? "Annuler" : "إلغاء"}
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-black shadow-md transition disabled:opacity-50"
                                        >
                                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                            <span>{saving ? 'جاري الحفظ...' : (editingQuestion ? 'حفظ تعديل السؤال' : 'إضافة السؤال')}</span>
                                        </button>
                                    </div>
                                </form>
                            )}

                            {/* Questions Cards List */}
                            {currentQuestions.length > 0 ? (
                                currentQuestions.map((q, idx) => (
                                    <div 
                                        key={q.id}
                                        className="p-4 rounded-2xl bg-zinc-50/70 dark:bg-white/5 border border-zinc-200 dark:border-white/10 space-y-3 transition hover:border-brand-300 dark:hover:border-purple-800/60"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-start gap-2.5">
                                                <span className="w-6 h-6 rounded-lg bg-brand-100 dark:bg-purple-950 text-brand-700 dark:text-brand-300 font-black font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                                                    {idx + 1}
                                                </span>
                                                <p className="font-black text-xs sm:text-sm text-zinc-900 dark:text-white leading-relaxed">
                                                    {q.question_text}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-2 shrink-0">
                                                <span className="px-2.5 py-0.5 rounded-full font-mono font-bold text-xs bg-brand-50 dark:bg-purple-950/60 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-purple-800/40">
                                                    {q.points} نقاط
                                                </span>

                                                {canManage && (
                                                    <div className="flex items-center gap-1">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleStartEditQuestion(q)}
                                                            className="p-1.5 rounded-lg bg-zinc-200/70 hover:bg-zinc-300 dark:bg-white/10 dark:hover:bg-white/15 text-zinc-700 dark:text-zinc-200 transition"
                                                            title="تعديل السؤال"
                                                        >
                                                            <Edit3 className="w-3.5 h-3.5" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDeleteQuestion(q)}
                                                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-950 text-rose-600 transition"
                                                            title="حذف السؤال"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* 4 Choices Rendered with Highlighted Correct Answer */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                                            {[
                                                { letter: 'A', text: q.option_a },
                                                { letter: 'B', text: q.option_b },
                                                { letter: 'C', text: q.option_c },
                                                { letter: 'D', text: q.option_d },
                                            ].map((opt) => {
                                                const isCorrect = q.correct_option.toUpperCase() === opt.letter;
                                                return (
                                                    <div 
                                                        key={opt.letter}
                                                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 transition ${
                                                            isCorrect
                                                                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700/60 font-bold text-emerald-900 dark:text-emerald-200'
                                                                : 'bg-white dark:bg-white/5 border-zinc-200 dark:border-white/5 text-zinc-700 dark:text-zinc-300'
                                                        }`}
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <span className={`w-5 h-5 rounded-md font-mono font-black text-[11px] flex items-center justify-center shrink-0 ${
                                                                isCorrect
                                                                    ? 'bg-emerald-600 text-white'
                                                                    : 'bg-zinc-100 dark:bg-white/10 text-zinc-600 dark:text-zinc-400'
                                                            }`}>
                                                                {opt.letter}
                                                            </span>
                                                            <span className="leading-snug">{opt.text}</span>
                                                        </div>

                                                        {isCorrect && (
                                                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-2 py-0.5 rounded-md shrink-0">
                                                                <Check className="w-3 h-3" />
                                                                <span>الإجابة النموذجية</span>
                                                            </span>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="py-12 text-center text-zinc-400">
                                    <HelpCircle className="w-10 h-10 mx-auto mb-2 opacity-30" />
                                    <p className="font-bold text-sm">لا توجد أسئلة مسجلة في هذا الامتحان بعد.</p>
                                    <p className="text-xs text-zinc-400 mt-1">اضغط على زر "إضافة سؤال جديد" للبدء في تعبئة بنك الأسئلة وتحديد الإجابات النموذجية.</p>
                                </div>
                            )}
                        </div>

                        {/* Modal Footer */}
                        <div className="pt-3 border-t border-zinc-100 dark:border-white/10 flex items-center justify-end shrink-0">
                            <button
                                type="button"
                                onClick={() => {
                                    setManagingQuestionsExam(null);
                                    setIsAddingQuestion(false);
                                    setEditingQuestion(null);
                                }}
                                className="px-5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-white/10 dark:hover:bg-white/15 font-bold text-xs text-zinc-700 dark:text-zinc-300 transition"
                            >
                                إغلاق النافذة
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL 2: إضافة امتحان جديد (Add Exam Modal) */}
            {isAddExamOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-lg p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-brand-100 dark:bg-purple-950 text-brand-700 dark:text-brand-300 flex items-center justify-center">
                                    <PlusCircle className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        إدراج امتحان تقييمي جديد
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">إنشاء اختبار دوري وربطه بالشعبة التكوينية</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsAddExamOpen(false)}
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateExam} className="space-y-4 text-xs">
                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    {isFr ? "Titre de l'Examen" : "عنوان الامتحان"} <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="مثال: الامتحان التقييمي السداسي: صيانة الشبكات"
                                    value={addExamForm.title}
                                    onChange={(e) => setAddExamForm({ ...addExamForm, title: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-bold"
                                />
                                {formErrors.title && <p className="text-[10px] text-rose-500 mt-1">{formErrors.title}</p>}
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    التخصص التكويني المعني <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    required
                                    value={addExamForm.specialty_id}
                                    onChange={(e) => setAddExamForm({ ...addExamForm, specialty_id: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-bold"
                                >
                                    <option value="">اختر التخصص التكويني...</option>
                                    {specialties.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.name_ar} ({s.code})
                                        </option>
                                    ))}
                                </select>
                                {formErrors.specialty_id && <p className="text-[10px] text-rose-500 mt-1">{formErrors.specialty_id}</p>}
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    وصف الامتحان والتعليمات للمتربص
                                </label>
                                <textarea
                                    rows={2}
                                    placeholder="إرشادات اجتياز الاختبار..."
                                    value={addExamForm.description}
                                    onChange={(e) => setAddExamForm({ ...addExamForm, description: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        المدة (بالدقائق) <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="5"
                                        max="360"
                                        value={addExamForm.duration_minutes}
                                        onChange={(e) => setAddExamForm({ ...addExamForm, duration_minutes: parseInt(e.target.value) || 30 })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        {isFr ? "Note d'Admission" : "علامة النجاح"} <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        step="0.5"
                                        min="0"
                                        value={addExamForm.passing_score}
                                        onChange={(e) => setAddExamForm({ ...addExamForm, passing_score: parseFloat(e.target.value) || 10 })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        العلامة الكلية <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        step="0.5"
                                        min="1"
                                        value={addExamForm.total_score}
                                        onChange={(e) => setAddExamForm({ ...addExamForm, total_score: parseFloat(e.target.value) || 20 })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>
                            </div>

                            <div className="pt-1">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={addExamForm.is_active}
                                        onChange={(e) => setAddExamForm({ ...addExamForm, is_active: e.target.checked })}
                                        className="rounded text-brand-600 focus:ring-brand-500"
                                    />
                                    <span className="font-bold text-zinc-700 dark:text-zinc-300">
                                        تفعيل الامتحان فوراً وإتاحته للمتربصين في دليل التقييمات
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setIsAddExamOpen(false)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    {isFr ? "Annuler" : "إلغاء"}
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-black shadow-md transition disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>{saving ? 'جاري الإنشاء...' : 'إنشاء وحفظ الامتحان'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL 3: تعديل معايير الامتحان (Edit Exam Modal) */}
            {editingExam && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-lg p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-brand-100 dark:bg-purple-950 text-brand-700 dark:text-brand-300 flex items-center justify-center">
                                    <Edit3 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        تعديل معايير الامتحان
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">تحديث تفاصيل وعلامات ومدة الاختبار</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setEditingExam(null)}
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveEditExam} className="space-y-4 text-xs">
                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    {isFr ? "Titre de l'Examen" : "عنوان الامتحان"}
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={editExamForm.title}
                                    onChange={(e) => setEditExamForm({ ...editExamForm, title: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-bold focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    وصف الامتحان والتعليمات
                                </label>
                                <textarea
                                    rows={2}
                                    value={editExamForm.description}
                                    onChange={(e) => setEditExamForm({ ...editExamForm, description: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        المدة (بالدقائق)
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="5"
                                        max="360"
                                        value={editExamForm.duration_minutes}
                                        onChange={(e) => setEditExamForm({ ...editExamForm, duration_minutes: parseInt(e.target.value) || 30 })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        {isFr ? "Note d'Admission" : "علامة النجاح"}
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        step="0.5"
                                        min="0"
                                        value={editExamForm.passing_score}
                                        onChange={(e) => setEditExamForm({ ...editExamForm, passing_score: parseFloat(e.target.value) || 10 })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        العلامة الكلية
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        step="0.5"
                                        min="1"
                                        value={editExamForm.total_score}
                                        onChange={(e) => setEditExamForm({ ...editExamForm, total_score: parseFloat(e.target.value) || 20 })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>
                            </div>

                            <div className="pt-1">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={editExamForm.is_active}
                                        onChange={(e) => setEditExamForm({ ...editExamForm, is_active: e.target.checked })}
                                        className="rounded text-brand-600 focus:ring-brand-500"
                                    />
                                    <span className="font-bold text-zinc-700 dark:text-zinc-300">
                                        الامتحان مفعل ومتاح للمتربصين
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setEditingExam(null)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    {isFr ? "Annuler" : "إلغاء"}
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-black shadow-md transition disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>{saving ? 'جاري الحفظ...' : 'حفظ التعديلات'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL 4: إضافة تخصص جديد (Add Specialty Modal) */}
            {isAddSpecialtyOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-lg p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
                                    <PlusCircle className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        إضافة تخصص تكويني جديد
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">إدراج شعبة تكوينية جديدة في الدليل الوطني</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsAddSpecialtyOpen(false)}
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateSpecialty} className="space-y-4 text-xs">
                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    اسم التخصص بالعربية <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="مثال: تركيب وصيانة الألواح الكهروضوئية والطاقات المتجددة"
                                    value={addSpecialtyForm.name_ar}
                                    onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, name_ar: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-bold"
                                />
                                {formErrors.name_ar && <p className="text-[10px] text-rose-500 mt-1">{formErrors.name_ar}</p>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        الاسم بالفرنسية (اختياري)
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Ex: Énergies Renouvelables"
                                        value={addSpecialtyForm.name_fr}
                                        onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, name_fr: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                        dir="ltr"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        الرمز المرجعي للتخصص <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="مثال: ENR-2026"
                                        value={addSpecialtyForm.code}
                                        onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, code: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono uppercase focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                    {formErrors.code && <p className="text-[10px] text-rose-500 mt-1">{formErrors.code}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    الوصف والبرنامج العام
                                </label>
                                <textarea
                                    rows={3}
                                    placeholder="نبذة عن المهارات المكتسبة والأهداف البيداغوجية للتخصص..."
                                    value={addSpecialtyForm.description}
                                    onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, description: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div className="pt-1">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={addSpecialtyForm.is_active}
                                        onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, is_active: e.target.checked })}
                                        className="rounded text-brand-600 focus:ring-brand-500"
                                    />
                                    <span className="font-bold text-zinc-700 dark:text-zinc-300">
                                        تفعيل التخصص فوراً وإتاحته في استمارة تسجيل المتربصين
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setIsAddSpecialtyOpen(false)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    {isFr ? "Annuler" : "إلغاء"}
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-black shadow-md transition disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>{saving ? 'جاري الحفظ...' : 'حفظ التخصص'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* MODAL 5: تعديل تخصص (Edit Specialty Modal) */}
            {editingSpecialty && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-lg p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
                                    <Edit3 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        تعديل بيانات التخصص التكويني
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">تحديث مسمى ورمز ووصف التخصص</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setEditingSpecialty(null)}
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveEditSpecialty} className="space-y-4 text-xs">
                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    اسم التخصص بالعربية
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={editSpecialtyForm.name_ar}
                                    onChange={(e) => setEditSpecialtyForm({ ...editSpecialtyForm, name_ar: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-bold"
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        الاسم بالفرنسية
                                    </label>
                                    <input
                                        type="text"
                                        value={editSpecialtyForm.name_fr}
                                        onChange={(e) => setEditSpecialtyForm({ ...editSpecialtyForm, name_fr: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                        dir="ltr"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        الرمز المرجعي
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={editSpecialtyForm.code}
                                        onChange={(e) => setEditSpecialtyForm({ ...editSpecialtyForm, code: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono uppercase focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    الوصف
                                </label>
                                <textarea
                                    rows={3}
                                    value={editSpecialtyForm.description}
                                    onChange={(e) => setEditSpecialtyForm({ ...editSpecialtyForm, description: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div className="pt-1">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={editSpecialtyForm.is_active}
                                        onChange={(e) => setEditSpecialtyForm({ ...editSpecialtyForm, is_active: e.target.checked })}
                                        className="rounded text-brand-600 focus:ring-brand-500"
                                    />
                                    <span className="font-bold text-zinc-700 dark:text-zinc-300">
                                        التخصص نشط في المنظومة
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setEditingSpecialty(null)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    {isFr ? "Annuler" : "إلغاء"}
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-black shadow-md transition disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>{saving ? 'جاري الحفظ...' : 'حفظ التعديلات'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
