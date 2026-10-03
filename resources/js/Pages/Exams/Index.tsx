import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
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
    Layers,
    BookOpen,
    FileText,
    Tag,
    Loader2
} from 'lucide-react';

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
}

interface Props {
    exams: ExamItem[];
    specialties: SpecialtyItem[];
    canManage: boolean;
}

export default function ExamsIndex({ exams, specialties = [], canManage }: Props) {
    const user = usePage<PageProps>().props.auth.user;
    const [activeTab, setActiveTab] = useState<'exams' | 'specialties'>('exams');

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

    const [saving, setSaving] = useState(false);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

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

    const totalAttempts = exams.reduce((acc, curr) => acc + (curr.attempts_count || 0), 0);
    const activeExamsCount = exams.filter(e => e.is_active).length;
    const activeSpecialtiesCount = specialties.filter(s => s.is_active).length;

    return (
        <AuthenticatedLayout>
            <Head title="الامتحانات والتقييمات والتخصصات التكوينية" />

            <div className="space-y-6">
                
                {/* 1. Header Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-purple-200 mb-2 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>المنظومة الوطنية للتقييم البيداغوجي وإدارة التخصصات</span>
                            </div>
                            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                                الامتحانات والتخصصات التكوينية
                            </h1>
                            <p className="text-xs sm:text-sm text-purple-200/80 max-w-2xl mt-1">
                                إدارة بنك الامتحانات التقييمية، تفعيل الاختبارات، وضبط دليل التخصصات والشعب التكوينية لمتدربي دولة النيجر الشقيقة.
                            </p>
                        </div>

                        {/* Management Action Buttons */}
                        {canManage && (
                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setFormErrors({});
                                        setIsAddExamOpen(true);
                                    }}
                                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white rounded-2xl text-xs font-black shadow-lg shadow-purple-900/40 border border-white/20 transition-all hover:scale-102"
                                >
                                    <PlusCircle className="w-4 h-4" />
                                    <span>إضافة امتحان جديد</span>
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
                            <p className="text-[11px] font-bold text-brand-600">التخصصات المعتمدة</p>
                            <p className="text-xl font-black text-brand-600 mt-0.5">{specialties.length}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-brand-600 flex items-center justify-center">
                            <Layers className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-amber-600">المحاولات المجتازة</p>
                            <p className="text-xl font-black text-amber-600 mt-0.5">{totalAttempts}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                            <Award className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* 3. Section Navigation Tabs */}
                <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-white/10 pb-2">
                    <button
                        type="button"
                        onClick={() => setActiveTab('exams')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
                            activeTab === 'exams'
                                ? 'bg-brand-600 text-white shadow-md'
                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                        }`}
                    >
                        <GraduationCap className="w-4 h-4" />
                        <span>قائمة الامتحانات والتقييمات ({exams.length})</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setActiveTab('specialties')}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-black transition-all ${
                            activeTab === 'specialties'
                                ? 'bg-brand-600 text-white shadow-md'
                                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                        }`}
                    >
                        <Layers className="w-4 h-4" />
                        <span>دليل التخصصات التكوينية ({specialties.length})</span>
                    </button>
                </div>

                {/* TAB 1: EXAMS CATALOG */}
                {activeTab === 'exams' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {exams.map((exam) => (
                                <div 
                                    key={exam.id}
                                    className={`rounded-3xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between border ${
                                        exam.is_active
                                            ? 'bg-white dark:bg-[#171226] border-zinc-200/80 dark:border-white/10 shadow-xs hover:shadow-md'
                                            : 'bg-zinc-50 dark:bg-white/5 border-zinc-200/50 dark:border-white/5 opacity-80'
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-start justify-between gap-3 mb-3">
                                            <span className="text-[10px] font-bold font-mono px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-brand-600 dark:text-brand-300 border border-purple-200/60 dark:border-purple-800/30">
                                                {exam.specialty?.code || 'GEN-001'}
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
                                                        <span>معطل</span>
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
                                                <span className="font-bold font-mono text-zinc-800 dark:text-zinc-200">{exam.questions_count || 3}</span>
                                            </div>
                                            <div className="p-2 rounded-xl bg-zinc-50 dark:bg-white/5">
                                                <span className="text-[10px] text-zinc-400 block">العلامة</span>
                                                <span className="font-bold font-mono text-brand-600 dark:text-brand-400">{exam.passing_score}/{exam.total_score}</span>
                                            </div>
                                        </div>

                                        {canManage && (
                                            <div className="flex items-center gap-2 pt-1">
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
                            ))}
                        </div>
                    </div>
                )}

                {/* TAB 2: SPECIALTIES CATALOG */}
                {activeTab === 'specialties' && (
                    <div className="space-y-6">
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
                                                                <span>معطل</span>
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
                                                                            ? 'text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40'
                                                                            : 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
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
                                                <td colSpan={6} className="py-12 text-center text-zinc-400">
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

            {/* Modal: إضافة امتحان جديد (Add Exam Modal) */}
            {isAddExamOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-lg p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        إضافة امتحان تقييمي جديد
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">إنشاء اختبار وتخصيص أسئلته للشعبة المعتمدة</p>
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
                                    عنوان الامتحان <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="مثال: تقييم السلامة المهنية ومطابقة الورشات"
                                    value={addExamForm.title}
                                    onChange={(e) => setAddExamForm({ ...addExamForm, title: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                                {formErrors.title && <p className="text-[10px] text-rose-500 mt-1">{formErrors.title}</p>}
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    التخصص التكويني المستهدف <span className="text-rose-500">*</span>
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
                                        علامة النجاح <span className="text-rose-500">*</span>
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
                                    إلغاء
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

            {/* Modal: إضافة تخصص جديد (Add Specialty Modal) */}
            {isAddSpecialtyOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-lg p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
                                    <Layers className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        إضافة تخصص تكويني جديد
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">إدراج شعبة أو تخصص في الدليل الوطني للشراكة التكوينية</p>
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
                                    placeholder="مثال: البناء الذكي وتقنيات الخرسانة الحديثة"
                                    value={addSpecialtyForm.name_ar}
                                    onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, name_ar: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-bold"
                                />
                                {formErrors.name_ar && <p className="text-[10px] text-rose-500 mt-1">{formErrors.name_ar}</p>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        الاسم بالفرنسية (Intitulé FR)
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Bâtiment Intelligent & Béton Moderne"
                                        value={addSpecialtyForm.name_fr}
                                        onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, name_fr: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                        dir="ltr"
                                    />
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        الرمز المرجعي (Code) <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="BTP-001"
                                        value={addSpecialtyForm.code}
                                        onChange={(e) => setAddSpecialtyForm({ ...addSpecialtyForm, code: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono uppercase focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                    {formErrors.code && <p className="text-[10px] text-rose-500 mt-1">{formErrors.code}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    وصف التخصص والمهارات المكتسبة
                                </label>
                                <textarea
                                    rows={3}
                                    placeholder="أهداف التكوين والمهارات التقنية..."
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
                                    إلغاء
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

            {/* Modal: تعديل تخصص (Edit Specialty Modal) */}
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
                                        تخصص مفعل
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setEditingSpecialty(null)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    إلغاء
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-black shadow-md transition disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>{saving ? 'جاري الحفظ...' : 'حفظ التعديل'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: تعديل إعدادات الامتحان (Edit Exam Modal) */}
            {editingExam && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-lg p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                                    <Edit3 className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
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

                        <form onSubmit={handleSaveEditExam} className="space-y-4 text-xs">
                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    عنوان الامتحان
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={editExamForm.title}
                                    onChange={(e) => setEditExamForm({ ...editExamForm, title: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-bold"
                                />
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    وصف الامتحان والإرشادات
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
                                        المدة (دقائق)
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
                                        علامة النجاح
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        step="0.5"
                                        min="0"
                                        value={editExamForm.passing_score}
                                        onChange={(e) => setEditExamForm({ ...editExamForm, passing_score: parseFloat(e.target.value) || 0 })}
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
                                        امتحان مفعل ومتاح للمتربصين للاجتياز
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setEditingExam(null)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    إلغاء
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
