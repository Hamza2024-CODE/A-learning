import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import TraineeDrawer, { TraineeDetail } from '@/Components/TraineeDrawer';
import { Head, Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { GraduationCap, BookOpen, ShieldCheck, Printer, Eye, User } from 'lucide-react';

interface Props {
    trainee: TraineeDetail | null;
}

export default function TraineeDashboard({ trainee }: Props) {
    const user = usePage<PageProps>().props.auth.user;
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                                الفضاء الشخصي للمتربص (دولة النيجر)
                            </h2>
                            <Badge variant="primary">حساب متربص</Badge>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                            مرحباً بك، <span className="font-bold text-zinc-700 dark:text-zinc-200">{user.name}</span>
                        </p>
                    </div>

                    {trainee && (
                        <div className="flex items-center gap-3">
                            <a
                                href={`/trainees/${trainee.id}/receipt`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-sm transition"
                            >
                                <Printer className="w-3.5 h-3.5" />
                                <span>وصل التسجيل والـ QR</span>
                            </a>
                        </div>
                    )}
                </div>
            }
        >
            <Head title="فضاء المتربص — المنصة" />

            <div className="space-y-6">
                <Alert type="info" title="أهلاً بك في منصتك التكوينية">
                    يمكنك هنا متابعة مسارك التكويني، الاطلاع على معلومات تسجيلك، طباعة وصل التسجيل الرسمي مع رمز الـ QR، واجتياز الاختبارات التقييمية الإلكترونية في المواعيد المحددة.
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Personal Information Card */}
                    <Card
                        title="المعلومات الشخصية والتكوينية المعتمدة"
                        subtitle="بياناتك المسجلة بمؤسسة التكوين المهني"
                    >
                        <div className="space-y-3 text-xs">
                            <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-[#2D2247]">
                                <span className="text-zinc-500 dark:text-zinc-400">الاسم الكامل:</span>
                                <span className="font-bold text-zinc-900 dark:text-white">{user.name}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-[#2D2247]">
                                <span className="text-zinc-500 dark:text-zinc-400">رقم التسجيل المرجعي:</span>
                                <span className="font-mono font-bold text-brand-600 dark:text-brand-400">{trainee?.registration_code || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-[#2D2247]">
                                <span className="text-zinc-500 dark:text-zinc-400">رقم جواز السفر:</span>
                                <span className="font-bold font-mono text-zinc-900 dark:text-white">{trainee?.passport_number || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-[#2D2247]">
                                <span className="text-zinc-500 dark:text-zinc-400">المؤسسة التكوينية:</span>
                                <span className="font-bold text-zinc-900 dark:text-white">{trainee?.etablissement?.NomAr || trainee?.etablissement?.NomFr || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-[#2D2247]">
                                <span className="text-zinc-500 dark:text-zinc-400">الولاية:</span>
                                <span className="font-bold text-zinc-900 dark:text-white">{trainee?.wilaya?.Wilayaa || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-zinc-100 dark:border-[#2D2247]">
                                <span className="text-zinc-500 dark:text-zinc-400">التخصص:</span>
                                <span className="font-bold text-zinc-900 dark:text-white">{trainee?.specialty?.name_ar || '—'}</span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="text-zinc-500 dark:text-zinc-400">حالة الملف:</span>
                                <Badge variant="success">معتمد ومصادق عليه</Badge>
                            </div>

                            {trainee && (
                                <div className="pt-3">
                                    <button
                                        onClick={() => setIsDrawerOpen(true)}
                                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-zinc-300 dark:border-[#2D2247] hover:bg-zinc-100 dark:hover:bg-[#1E1733] font-bold text-xs text-zinc-800 dark:text-zinc-200 transition"
                                    >
                                        <Eye className="w-4 h-4 text-brand-600" />
                                        معاينة الملف الكامل والوثائق
                                    </button>
                                </div>
                            )}
                        </div>
                    </Card>

                    {/* Online Exams Placeholder Card */}
                    <Card
                        title="الاختبارات الإلكترونية والتقييمات"
                        subtitle="بوابة الاختبارات المقررة"
                    >
                        <div className="flex flex-col items-center justify-center py-12 text-center text-zinc-400 space-y-3">
                            <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-[#0F0B1A] flex items-center justify-center text-zinc-400">
                                <BookOpen className="w-7 h-7" />
                            </div>
                            <p className="text-sm font-bold text-zinc-700 dark:text-zinc-300">لا توجد اختبارات مجدولة حالياً</p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs">
                                سيتم إشعارك فور إطلاق الاختبارات التقييمية وبنك الأسئلة من طرف الإدارة التكوينية المشرفة.
                            </p>
                        </div>
                    </Card>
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
