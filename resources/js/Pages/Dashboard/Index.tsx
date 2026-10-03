import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { Users, Building2, MapPin, Award, CheckCircle, Clock, ShieldCheck } from 'lucide-react';

export default function Dashboard() {
    const user = usePage<PageProps>().props.auth.user;

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                                لوحة القيادة المركزية
                            </h2>
                            <Badge variant="primary">المرحلة الأولى: التهيئة</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            مرحباً بك، <span className="font-bold text-slate-700 dark:text-slate-200">{user.name}</span> — النظام مهيأ وجاهز للمرحلة القادمة
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                            <ShieldCheck className="w-4 h-4" />
                            <span>جلسة عمل مؤمنة</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title="لوحة القيادة — المنصة المؤسسية" />

            <div className="space-y-6">
                {/* Status Notice */}
                <Alert type="info" title="حالة بيئة المنصة (Phase 1 Status)">
                    تم إكمال المرحلة الأولى بنجاح: تهيئة نواة Laravel 11، ودمج React مع Inertia.js و TypeScript و Tailwind CSS، وضبط واجهة RTL والخط العربي المؤسسي. خدمة قاعدة البيانات ستُربط وتُفعل في المرحلة الثانية.
                </Alert>

                {/* Key Metrics Cards Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">إجمالي المتربصين</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">0</p>
                                <span className="text-[11px] text-slate-400">متربص مسجل بالمنصة</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">المؤسسات المسجلة</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">2,046</p>
                                <span className="text-[11px] text-slate-400">معهد ومركز تكويني</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">الولايات المشمولة</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">58</p>
                                <span className="text-[11px] text-slate-400">ولاية عبر القطر الوطني</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                                <MapPin className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">منظومة الاختبارات</p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">جاهزة</p>
                                <span className="text-[11px] text-slate-400">للمرحلة اللاحقة</span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                                <Award className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Structured Architecture Summary */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <Card
                        className="lg:col-span-2"
                        title="خريطة تنفيذ المنصة المؤسسية"
                        subtitle="المسار الهيكلي للمشروع والمراحل المعتمدة"
                    >
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">المرحلة 1: تهيئة البيئة والواجهات الأساسية (مكتملة)</h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">تثبيت Laravel 11، React، Inertia.js، TypeScript، Tailwind CSS، ودعم RTL المؤسسي.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                                <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">المرحلة 2: بناء قاعدة البيانات واستيراد الجداول الأساسية</h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">استيراد 58 ولاية و2046 مؤسسة، وتطبيق Migrations جداول المتربصين، والاختبارات، وسجلات التدقيق.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 opacity-70">
                                <Clock className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">المرحلة 3: نظام الأدوار واستمارة التسجيل والمصادقة</h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">برمجة استمارة المؤسسة مع زر التعهد، توليد الحساب الآلي، وطباعة الاستمارة الرسمية PDF.</p>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card
                        title="معلومات النظام"
                        subtitle="البيئة التقنية المعتمدة"
                    >
                        <div className="space-y-3 text-xs">
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">إطار العمل:</span>
                                <span className="font-bold">Laravel 11.57</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">الواجهة الأمامية:</span>
                                <span className="font-bold">React 18 + Inertia.js 2</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">اللغة:</span>
                                <span className="font-bold">TypeScript + Vite 6</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">نظام التصميم:</span>
                                <span className="font-bold">Tailwind CSS (RTL)</span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="text-slate-500">إصدار PHP:</span>
                                <span className="font-bold">8.2.12 (CLI)</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
