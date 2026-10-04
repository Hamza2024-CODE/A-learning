import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import Card from '@/Components/Card';
import Badge from '@/Components/Badge';
import Alert from '@/Components/Alert';
import { useLanguage } from '@/Contexts/LanguageContext';
import { Head, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { Users, Building2, MapPin, Award, CheckCircle, Clock, ShieldCheck } from 'lucide-react';

export default function Dashboard() {
    const user = usePage<PageProps>().props.auth.user;
    const { t, isRtl, locale } = useLanguage();

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4" dir={isRtl ? 'rtl' : 'ltr'}>
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                                {locale === 'fr' ? 'Tableau de Bord Central' : 'لوحة القيادة المركزية'}
                            </h2>
                            <Badge variant="primary">{locale === 'fr' ? 'Plateforme Opérationnelle' : 'المرحلة الأولى: مهيأة'}</Badge>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            {locale === 'fr' ? 'Bienvenue,' : 'مرحباً بك،'} <span className="font-bold text-slate-700 dark:text-slate-200">{user.name}</span> — {locale === 'fr' ? 'Système prêt et synchronisé' : 'النظام مهيأ وجاهز للمتابعة'}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800 text-xs font-semibold text-brand-700 dark:text-brand-300">
                            <ShieldCheck className="w-4 h-4" />
                            <span>{locale === 'fr' ? 'Session Sécurisée' : 'جلسة عمل مؤمنة'}</span>
                        </span>
                    </div>
                </div>
            }
        >
            <Head title={t('nav.dashboard')} />

            <div className="space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
                {/* Metric Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                    {locale === 'fr' ? 'Total des Stagiaires' : 'المتربصون المسجلون'}
                                </p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">2,050</p>
                                <span className="text-[11px] text-brand-600 font-bold">
                                    {locale === 'fr' ? 'Stagiaires du Niger' : 'متربص من دولة النيجر'}
                                </span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                                <Users className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                    {locale === 'fr' ? 'Établissements' : 'المؤسسات المسجلة'}
                                </p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">2,046</p>
                                <span className="text-[11px] text-slate-400">
                                    {locale === 'fr' ? 'Instituts partenaires' : 'معهد ومركز تكويني'}
                                </span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                                <Building2 className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                    {locale === 'fr' ? 'Wilayas Couvertes' : 'الولايات المشمولة'}
                                </p>
                                <p className="text-2xl font-black text-slate-900 dark:text-white mt-1">59</p>
                                <span className="text-[11px] text-slate-400">
                                    {locale === 'fr' ? 'Couverture nationale' : 'ولاية عبر القطر الوطني'}
                                </span>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                                <MapPin className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>

                    <Card className="hover:shadow-md transition">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                                    {locale === 'fr' ? 'Système d\'Examens' : 'منظومة الاختبارات'}
                                </p>
                                <p className="text-2xl font-black text-emerald-600 mt-1">
                                    {locale === 'fr' ? 'Opérationnel' : 'جاهزة 100%'}
                                </p>
                                <span className="text-[11px] text-slate-400">
                                    {locale === 'fr' ? 'Évaluations actives' : 'تقييمات مبرمجة'}
                                </span>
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
                        title={locale === 'fr' ? 'Feuille de Route de la Plateforme' : 'خريطة تنفيذ المنصة المؤسسية'}
                        subtitle={locale === 'fr' ? 'Paliers stratégiques et jalons validés' : 'المسار الهيكلي للمشروع والمراحل المعتمدة'}
                    >
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-brand-50/60 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800">
                                <CheckCircle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-xs font-bold text-brand-900 dark:text-brand-200">
                                        {locale === 'fr' ? 'Palier 1 : Infrastructure & Environnement Souverain (Complété)' : 'المرحلة 1: تهيئة البيئة والواجهات الأساسية (مكتملة)'}
                                    </h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                                        {locale === 'fr' ? 'Laravel 11, React 18, Inertia.js 2, support bilingue FR/AR (RTL/LTR).' : 'تثبيت Laravel 11، React، Inertia.js، TypeScript، Tailwind CSS، ودعم RTL المؤسسي.'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                                        {locale === 'fr' ? 'Palier 2 : Données & Registre National (Complété)' : 'المرحلة 2: بناء قاعدة البيانات واستيراد الجداول الأساسية (مكتملة)'}
                                    </h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                                        {locale === 'fr' ? '59 Wilayas, 2,046 Instituts, Registre des stagiaires du Niger, Export Excel & Rapports officiels.' : 'استيراد 59 ولاية و2046 مؤسسة، وتطبيق Migrations جداول المتربصين، والاختبارات، وسجلات التدقيق.'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 p-3.5 rounded-lg bg-brand-50/40 dark:bg-brand-950/20 border border-brand-200 dark:border-brand-800">
                                <CheckCircle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-xs font-bold text-brand-800 dark:text-brand-200">
                                        {locale === 'fr' ? 'Palier 3 : Cartes Biométriques QR & Évaluations Numériques' : 'المرحلة 3: نظام البطاقات البيومترية وفضاء الاختبارات الإلكترونية'}
                                    </h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                                        {locale === 'fr' ? 'Cartes d\'identité biométriques, conformité ISO 21001/9001 et examens en temps réel.' : 'برمجة بطاقات المتابعة، توليد الحساب الآلي، وتصحيح الامتحانات الفوري.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card
                        title={locale === 'fr' ? 'Informations Système' : 'معلومات النظام'}
                        subtitle={locale === 'fr' ? 'Environnement technologique' : 'البيئة التقنية المعتمدة'}
                    >
                        <div className="space-y-3 text-xs">
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">{locale === 'fr' ? 'Framework :' : 'إطار العمل:'}</span>
                                <span className="font-bold">Laravel 11.57</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">{locale === 'fr' ? 'Front-End :' : 'الواجهة الأمامية:'}</span>
                                <span className="font-bold">React 18 + Inertia.js 2</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">{locale === 'fr' ? 'Typage :' : 'اللغة:'}</span>
                                <span className="font-bold">TypeScript + Vite 6</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
                                <span className="text-slate-500">{locale === 'fr' ? 'Design System :' : 'نظام التصميم:'}</span>
                                <span className="font-bold">Tailwind CSS (Bilingual RTL/LTR)</span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="text-slate-500">{locale === 'fr' ? 'Version PHP :' : 'إصدار PHP:'}</span>
                                <span className="font-bold">8.2.12 (CLI)</span>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
