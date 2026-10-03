import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import { Head, Link, router } from '@inertiajs/react';
import { 
    BookOpen, 
    CheckCircle2, 
    Clock, 
    Award, 
    HelpCircle, 
    ShieldCheck, 
    Sparkles, 
    FileText, 
    Search, 
    Play, 
    AlertCircle,
    Info,
    Check,
    ArrowLeft,
    Edit3,
    ToggleLeft,
    ToggleRight,
    X,
    Save
} from 'lucide-react';

interface ExamItem {
    id: number;
    title: string;
    description: string;
    duration_minutes: number;
    total_score: number;
    passing_score: number;
    is_active: boolean;
    questions_count: number;
    attempts_count: number;
    specialty?: {
        id: number;
        name_ar: string;
        code: string;
    };
    creator?: {
        id: number;
        name: string;
    };
}

interface Props {
    exams: ExamItem[];
    canManage?: boolean;
}

export default function Index({ exams, canManage = false }: Props) {
    const [searchTerm, setSearchTerm] = useState('');
    const [guideTab, setGuideTab] = useState<'overview' | 'steps' | 'grading'>('overview');
    
    // Edit Modal State
    const [editingExam, setEditingExam] = useState<ExamItem | null>(null);
    const [editForm, setEditForm] = useState({
        title: '',
        description: '',
        duration_minutes: 30,
        passing_score: 10,
        total_score: 20,
        is_active: true,
    });
    const [saving, setSaving] = useState(false);

    const filteredExams = exams.filter(e => 
        e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (e.specialty?.name_ar && e.specialty.name_ar.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const totalQuestions = exams.reduce((acc, curr) => acc + (curr.questions_count || 0), 0);
    const totalAttempts = exams.reduce((acc, curr) => acc + (curr.attempts_count || 0), 0);

    const handleToggleActive = (exam: ExamItem) => {
        const action = exam.is_active ? 'تعطيل' : 'تفعيل';
        if (confirm(`هل أنت متأكد من رغبتك في ${action} امتحان: ${exam.title}؟`)) {
            router.patch(`/exams/${exam.id}/toggle-active`, {}, {
                preserveScroll: true,
            });
        }
    };

    const handleOpenEdit = (exam: ExamItem) => {
        setEditingExam(exam);
        setEditForm({
            title: exam.title,
            description: exam.description || '',
            duration_minutes: exam.duration_minutes,
            passing_score: exam.passing_score,
            total_score: exam.total_score,
            is_active: exam.is_active,
        });
    };

    const handleSaveEdit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingExam) return;

        setSaving(true);
        router.put(`/exams/${editingExam.id}`, editForm, {
            preserveScroll: true,
            onSuccess: () => {
                setEditingExam(null);
                setSaving(false);
            },
            onError: () => {
                setSaving(false);
            },
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="فضاء الامتحانات والتقييم الإلكتروني" />

            <div className="space-y-6">
                
                {/* 1. Top Disera Royal Purple Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-2xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>فضاء الامتحانات والتقييم الإلكتروني المعتمد</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                بنك الامتحانات والتقييم البيداغوجي الموحد
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                منصة الاختبارات الإلكترونية لمتربصي دولة النيجر الشقيقة، مع التقييم الآلي الفوري، والتحكم في إعدادات الاختبارات ونقاط التقييم.
                            </p>
                        </div>

                        {/* Search in exams */}
                        <div className="bg-white/10 backdrop-blur-xl p-3 sm:p-4 rounded-2xl border border-white/15 lg:w-80">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="بحث في الامتحانات أو التخصصات..."
                                    className="w-full ps-9 pe-3 py-2 text-xs rounded-xl bg-white/15 border border-white/20 text-white placeholder-purple-200/70 focus:outline-hidden focus:ring-2 focus:ring-brand-400"
                                />
                                <Search className="w-4 h-4 text-purple-200 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Disera Metric Stat Cards (Real DB Numbers) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">الامتحانات المقررة</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <BookOpen className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {exams.length}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">
                            {exams.filter(e => e.is_active).length} مفعل حالياً
                        </span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">أسئلة بنك التقييم</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <HelpCircle className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {totalQuestions}
                        </p>
                        <span className="text-[10px] text-zinc-400 block mt-1">سؤال متعدد الخيارات (QCM)</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/50 transition-all">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">المحاولات المجتازة</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Award className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">
                            {totalAttempts}
                        </p>
                        <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold block mt-1">ورقة إجابة مصححة آلياً</span>
                    </div>
                </div>

                {/* 3. Dedicated User Guide Card */}
                <div className="rounded-3xl bg-gradient-to-br from-purple-50 via-indigo-50/40 to-white dark:from-[#1E1733] dark:via-[#171226] dark:to-[#120E22] border border-purple-200/70 dark:border-purple-800/40 p-5 sm:p-7 shadow-xs space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-purple-200/60 dark:border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-brand-600 text-white flex items-center justify-center shadow-md shadow-brand-500/30">
                                <Info className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-white">
                                    دليل الاستعمال: كيفية إدارة وإجراء وتصحيح الامتحانات الإلكترونية
                                </h3>
                                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                    إرشادات واضحة وشاملة للمشرفين والمتربصين حول آليات التقييم الرقمي
                                </p>
                            </div>
                        </div>

                        {/* Guide Navigation Tabs */}
                        <div className="flex items-center gap-1.5 bg-white dark:bg-white/5 p-1 rounded-xl border border-purple-200/50 dark:border-white/10 self-start sm:self-auto">
                            <button
                                type="button"
                                onClick={() => setGuideTab('overview')}
                                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                                    guideTab === 'overview'
                                        ? 'bg-brand-600 text-white'
                                        : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900'
                                }`}
                            >
                                نظرة عامة
                            </button>
                            <button
                                type="button"
                                onClick={() => setGuideTab('steps')}
                                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                                    guideTab === 'steps'
                                        ? 'bg-brand-600 text-white'
                                        : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900'
                                }`}
                            >
                                خطوات الاجتياز
                            </button>
                            <button
                                type="button"
                                onClick={() => setGuideTab('grading')}
                                className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                                    guideTab === 'grading'
                                        ? 'bg-brand-600 text-white'
                                        : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900'
                                }`}
                            >
                                التصحيح والشهادة
                            </button>
                        </div>
                    </div>

                    {/* Tab 1: Overview */}
                    {guideTab === 'overview' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                            <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5 space-y-2">
                                <span className="font-black text-brand-600 dark:text-brand-400 block text-xs">
                                    1. التخصيص والمطابقة البيداغوجية
                                </span>
                                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                                    تظهر لكل متربص الامتحانات الخاصة بتخصصه التكويني أو الامتحانات العامة المفتوحة، مع إمكانية تحكم المشرف العام في تفعيل أو تعطيل أو تعديل أي اختبار.
                                </p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5 space-y-2">
                                <span className="font-black text-brand-600 dark:text-brand-400 block text-xs">
                                    2. النزاهة والمؤقت التنازلي المباشر
                                </span>
                                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                                    يتم تتبع وقت الاختبار لحظياً، حيث يُمنح المتربص مدة محددة تنتهي معها جلسة الاختبار تلقائياً لضمان المساواة وتكافؤ الفرص.
                                </p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5 space-y-2">
                                <span className="font-black text-brand-600 dark:text-brand-400 block text-xs">
                                    3. التصحيح الفوري والتوثيق
                                </span>
                                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                                    بمجرد تسليم الإجابة، يقارن المحرك البرمجي خيارات المتربص مع مفتاح الإجابة المعتمد ويسجل النتيجة في سجل التدقيق الأمني Audit Logs.
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Tab 2: Steps */}
                    {guideTab === 'steps' && (
                        <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                                <div className="p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5">
                                    <div className="flex items-center gap-2 text-brand-600 font-bold mb-1">
                                        <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px]">1</div>
                                        <span>تسجيل الدخول</span>
                                    </div>
                                    <p className="text-[11px] text-zinc-500">يدخل المتربص برقم جوازه وكلمة مروره وينتقل إلى فضاء الامتحانات.</p>
                                </div>
                                <div className="p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5">
                                    <div className="flex items-center gap-2 text-brand-600 font-bold mb-1">
                                        <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px]">2</div>
                                        <span>بدء الاختبار</span>
                                    </div>
                                    <p className="text-[11px] text-zinc-500">الضغط على زر «بدء الامتحان الإلكتروني» لتفعيل شاشة الأسئلة والمؤقت.</p>
                                </div>
                                <div className="p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5">
                                    <div className="flex items-center gap-2 text-brand-600 font-bold mb-1">
                                        <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px]">3</div>
                                        <span>تحديد الإجابات</span>
                                    </div>
                                    <p className="text-[11px] text-zinc-500">اختيار الخيار الصحيح (A, B, C, D) لكل سؤال مع إمكانية التعديل قبل التسليم.</p>
                                </div>
                                <div className="p-3.5 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5">
                                    <div className="flex items-center gap-2 text-brand-600 font-bold mb-1">
                                        <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px]">4</div>
                                        <span>إرسال النتيجة</span>
                                    </div>
                                    <p className="text-[11px] text-zinc-500">تأكيد الإرسال ليتم إظهار كشف النقاط التقييمي والنسبة فوراً.</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tab 3: Grading */}
                    {guideTab === 'grading' && (
                        <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-purple-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                            <div className="space-y-1 text-right">
                                <p className="font-bold text-zinc-800 dark:text-white">معادلة النجاح واعتماد شهادة التقييم:</p>
                                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                    يُعتبر المتربص ناجحاً إذا حقق علامة مساوية أو أعلى من <strong className="text-brand-600 font-mono">علامة النجاح (Passing Score)</strong> المحددة في بطاقة الامتحان (مثلاً 10 من 20 أو 50 من 100). عند النجاح، يتم توليد شهادة تقييم إلكترونية مزودة برمز الاستجابة السريعة QR للتحقق الرسمي من صحتها.
                                </p>
                            </div>
                            <span className="shrink-0 px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-xs flex items-center gap-1.5">
                                <CheckCircle2 className="w-4 h-4" />
                                <span>شهادات مؤمنة رقمياً</span>
                            </span>
                        </div>
                    )}
                </div>

                {/* 4. Exams Catalog Grid */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm sm:text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-brand-600" />
                            <span>قائمة الامتحانات البيداغوجية المعتمدة ({filteredExams.length})</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredExams.map((exam) => (
                            <div
                                key={exam.id}
                                className={`p-5 rounded-3xl bg-white dark:bg-[#171226] border shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 ${
                                    exam.is_active 
                                        ? 'border-zinc-200/80 dark:border-white/10 hover:border-brand-500/40' 
                                        : 'border-zinc-200/60 dark:border-white/5 opacity-75 bg-zinc-50/50'
                                }`}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-mono">
                                            {exam.specialty?.name_ar || 'عام لكافة التخصصات'}
                                        </span>
                                        {exam.is_active ? (
                                            <Badge variant="success" className="text-[10px]">
                                                مفعل ومعتمد
                                            </Badge>
                                        ) : (
                                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-200 dark:bg-white/10 text-zinc-600 dark:text-zinc-400">
                                                معطل مؤقتاً
                                            </span>
                                        )}
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-black text-zinc-900 dark:text-white leading-snug">
                                            {exam.title}
                                        </h3>
                                        {exam.description && (
                                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                                                {exam.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Exam Metrics Row */}
                                    <div className="grid grid-cols-3 gap-2 pt-3 border-t border-zinc-100 dark:border-white/5 text-center text-xs">
                                        <div className="bg-zinc-50 dark:bg-white/[0.02] p-2 rounded-xl">
                                            <span className="text-[10px] text-zinc-400 block">المدة</span>
                                            <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">
                                                {exam.duration_minutes} د
                                            </span>
                                        </div>
                                        <div className="bg-zinc-50 dark:bg-white/[0.02] p-2 rounded-xl">
                                            <span className="text-[10px] text-zinc-400 block">الأسئلة</span>
                                            <span className="font-bold text-zinc-800 dark:text-zinc-200 font-mono">
                                                {exam.questions_count} QCM
                                            </span>
                                        </div>
                                        <div className="bg-zinc-50 dark:bg-white/[0.02] p-2 rounded-xl">
                                            <span className="text-[10px] text-zinc-400 block">العلامة</span>
                                            <span className="font-bold text-brand-600 dark:text-brand-400 font-mono">
                                                {exam.passing_score}/{exam.total_score}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-3 border-t border-zinc-100 dark:border-white/5 flex items-center justify-between text-xs">
                                    <span className="font-mono text-zinc-400">
                                        {exam.attempts_count} محاولة مجتازة
                                    </span>

                                    {canManage && (
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                type="button"
                                                onClick={() => handleOpenEdit(exam)}
                                                className="p-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-700 dark:text-zinc-200 text-xs font-bold transition flex items-center gap-1"
                                                title="تعديل إعدادات الامتحان والنقاط"
                                            >
                                                <Edit3 className="w-3.5 h-3.5" />
                                                <span>تعديل</span>
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleToggleActive(exam)}
                                                className={`p-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                                                    exam.is_active
                                                        ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                                                        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                }`}
                                                title={exam.is_active ? 'تعطيل الامتحان' : 'تفعيل الامتحان'}
                                            >
                                                {exam.is_active ? <ToggleRight className="w-3.5 h-3.5" /> : <ToggleLeft className="w-3.5 h-3.5" />}
                                                <span>{exam.is_active ? 'تعطيل' : 'تفعيل'}</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Edit Exam Modal */}
            {editingExam && (
                <div 
                    className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4" 
                    dir="rtl"
                    onClick={() => setEditingExam(null)}
                >
                    <div 
                        className="relative max-w-xl w-full bg-white dark:bg-[#151028] rounded-3xl shadow-2xl p-6 border border-zinc-200 dark:border-white/10 space-y-5 animate-fade-in-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold">
                                    <Edit3 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-black text-sm text-zinc-900 dark:text-white">
                                        تعديل إعدادات الامتحان والنقاط
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">تحديث تفاصيل ومعايير الاختبار البيداغوجي</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setEditingExam(null)}
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSaveEdit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    عنوان الامتحان
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={editForm.title}
                                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                    className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    وصف الامتحان والإرشادات
                                </label>
                                <textarea
                                    rows={2}
                                    value={editForm.description}
                                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                    className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        المدة (دقائق)
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="5"
                                        max="360"
                                        value={editForm.duration_minutes}
                                        onChange={(e) => setEditForm({ ...editForm, duration_minutes: parseInt(e.target.value) || 30 })}
                                        className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        علامة النجاح
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        step="0.5"
                                        min="0"
                                        value={editForm.passing_score}
                                        onChange={(e) => setEditForm({ ...editForm, passing_score: parseFloat(e.target.value) || 0 })}
                                        className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        العلامة الإجمالية
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        step="0.5"
                                        min="1"
                                        value={editForm.total_score}
                                        onChange={(e) => setEditForm({ ...editForm, total_score: parseFloat(e.target.value) || 20 })}
                                        className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={editForm.is_active}
                                        onChange={(e) => setEditForm({ ...editForm, is_active: e.target.checked })}
                                        className="rounded text-brand-600 focus:ring-brand-500"
                                    />
                                    <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                                        امتحان مفعل ومتاح للمتربصين للاجتياز
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setEditingExam(null)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 text-xs font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    إلغاء
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-black shadow-md transition disabled:opacity-50"
                                >
                                    <Save className="w-4 h-4" />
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
