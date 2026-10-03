import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import { 
    GraduationCap, 
    Clock, 
    Award, 
    BookOpen, 
    Users, 
    CheckCircle2, 
    HelpCircle,
    Calendar
} from 'lucide-react';

interface ExamItem {
    id: number;
    title: string;
    description?: string;
    duration_minutes: number;
    total_score: number;
    passing_score: number;
    questions_count: number;
    attempts_count: number;
    specialty?: { name_ar: string } | null;
    creator?: { name: string } | null;
    created_at: string;
}

interface Props {
    exams: ExamItem[];
}

export default function Index({ exams }: Props) {
    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <GraduationCap className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                            إدارة بنك الامتحانات والتقييمات الإلكترونية
                        </h1>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            منظومة بنك الأسئلة الموحدة والامتحانات الدورية لمتربصي دولة النيجر الشقيقة
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="بنك الامتحانات والتقييم" />

            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">إجمالي الامتحانات المفعلة</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">{exams.length}</p>
                                <span className="text-[11px] text-brand-600 dark:text-brand-400 font-medium">امتحان تقييمي معتمد</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <BookOpen className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">إجمالي الأسئلة في البنك</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">
                                    {exams.reduce((acc, curr) => acc + curr.questions_count, 0)}
                                </p>
                                <span className="text-[11px] text-zinc-400">سؤال متعدد الخيارات (QCM)</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <HelpCircle className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:border-brand-500/40 transition-colors">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">أوراق الإجابات المجتازة</p>
                                <p className="text-3xl font-black text-zinc-900 dark:text-white mt-1 font-mono">
                                    {exams.reduce((acc, curr) => acc + curr.attempts_count, 0)}
                                </p>
                                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">محاولة مسجلة ومصححة</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <Award className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Exams List Table */}
                <div className="bg-white dark:bg-[#171226] rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-zinc-200 dark:border-[#2D2247]">
                        <h2 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-brand-600" />
                            قائمة الامتحانات البيداغوجية المعتمدة
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-right text-sm">
                            <thead className="bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-700 dark:text-zinc-300 font-bold border-b border-zinc-200 dark:border-[#2D2247]">
                                <tr>
                                    <th className="py-3.5 px-4">عنوان الامتحان</th>
                                    <th className="py-3.5 px-4">الشعبة / التخصص</th>
                                    <th className="py-3.5 px-4">المدة</th>
                                    <th className="py-3.5 px-4">العلامة الإجمالية</th>
                                    <th className="py-3.5 px-4">علامة النجاح</th>
                                    <th className="py-3.5 px-4">عدد الأسئلة</th>
                                    <th className="py-3.5 px-4">المحاولات المجتازة</th>
                                    <th className="py-3.5 px-4">الحالة</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-[#2D2247]">
                                {exams.map((exam) => (
                                    <tr key={exam.id} className="hover:bg-zinc-50 dark:hover:bg-[#1E1733] transition">
                                        <td className="py-4 px-4 font-bold text-zinc-900 dark:text-white">
                                            <div>{exam.title}</div>
                                            {exam.description && (
                                                <div className="text-xs font-normal text-zinc-400 mt-0.5 truncate max-w-md">
                                                    {exam.description}
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-4 px-4 text-xs">
                                            <span className="px-2.5 py-1 rounded-md bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold">
                                                {exam.specialty?.name_ar || 'عام لكافة التخصصات'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 font-mono text-zinc-600 dark:text-zinc-300">
                                            {exam.duration_minutes} دقيقة
                                        </td>
                                        <td className="py-4 px-4 font-mono font-bold text-brand-600 dark:text-brand-400">
                                            {exam.total_score}
                                        </td>
                                        <td className="py-4 px-4 font-mono text-zinc-600 dark:text-zinc-300">
                                            {exam.passing_score}
                                        </td>
                                        <td className="py-4 px-4 font-mono text-zinc-600 dark:text-zinc-300">
                                            {exam.questions_count}
                                        </td>
                                        <td className="py-4 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                            {exam.attempts_count} محاولة
                                        </td>
                                        <td className="py-4 px-4">
                                            <Badge variant="success">مفعل</Badge>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
