import React, { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { 
    UserPlus, 
    User, 
    Building2, 
    Upload, 
    ShieldCheck, 
    FileText, 
    ArrowRight, 
    CheckSquare, 
    AlertCircle, 
    Image, 
    Camera,
    Loader2
} from 'lucide-react';

interface Wilaya {
    IDWilayaa: number;
    Wilayaa: string;
}

interface Etablissement {
    IDetablissement: number;
    NomFr: string;
    NomAr: string;
    IDDFEP: number;
}

interface Specialty {
    id: number;
    name_ar: string;
    name_fr?: string;
    code: string;
}

interface Props {
    wilayas: Wilaya[];
    defaultEtablissements: Etablissement[];
    specialties: Specialty[];
    userRole: string;
    userWilayaId: number | null;
    userEtablissementId: number | null;
}

export default function Create({ 
    wilayas, 
    defaultEtablissements, 
    specialties, 
    userRole, 
    userWilayaId, 
    userEtablissementId 
}: Props) {
    const isInstitutionLocked = userRole === 'INSTITUTION_ADMIN';
    const isDirectorateLocked = userRole === 'DIRECTORATE_ADMIN';

    const [etablissements, setEtablissements] = useState<Etablissement[]>(defaultEtablissements || []);
    const [loadingEtabs, setLoadingEtabs] = useState(false);
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);
    const [passportPreview, setPassportPreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        gender: 'MALE',
        birth_date: '',
        birth_place: '',
        passport_number: '',
        wilaya_id: userWilayaId ? String(userWilayaId) : '',
        etablissement_id: userEtablissementId ? String(userEtablissementId) : '',
        specialty_id: '',
        photo: null as File | null,
        passport_file: null as File | null,
        certification_statement: false,
    });

    // Handle dynamic Wilaya change to fetch establishments
    const handleWilayaChange = async (wilayaId: string) => {
        setData((prev) => ({
            ...prev,
            wilaya_id: wilayaId,
            etablissement_id: '',
        }));

        if (!wilayaId) {
            setEtablissements([]);
            return;
        }

        try {
            setLoadingEtabs(true);
            const res = await fetch(`/api/wilayas/${wilayaId}/etablissements`);
            if (res.ok) {
                const list = await res.json();
                setEtablissements(list);
            }
        } catch (err) {
            console.error('Failed to load etablissements', err);
        } finally {
            setLoadingEtabs(false);
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData('photo', file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handlePassportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setData('passport_file', file);
            if (file.type.startsWith('image/')) {
                setPassportPreview(URL.createObjectURL(file));
            } else {
                setPassportPreview(null);
            }
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/trainees', {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                            <Link href="/trainees" className="hover:text-brand-600 transition-colors">
                                سجل المتربصين
                            </Link>
                            <span>/</span>
                            <span>تسجيل جديد</span>
                        </div>
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <UserPlus className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                            استمارة تسجيل ومصادقة متربص جديد (دولة النيجر)
                        </h1>
                    </div>

                    <Link
                        href="/trainees"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-zinc-300 dark:border-[#2D2247] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-[#1E1733] text-sm font-semibold transition-colors"
                    >
                        <ArrowRight className="w-4 h-4" />
                        العودة للسجل
                    </Link>
                </div>
            }
        >
            <Head title="تسجيل متربص جديد" />

            <div className="max-w-4xl mx-auto space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* SECTION 1: PERSONAL INFORMATION */}
                    <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm space-y-5">
                        <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-100 dark:border-[#2D2247]">
                            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
                                <User className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                                    البيانات الشخصية والمدنية للمتربص
                                </h2>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    المعلومات الأساسية كما هي مطابقة في جواز السفر الدولي
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* First Name */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    الاسم الشخصي <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.first_name}
                                    onChange={(e) => setData('first_name', e.target.value)}
                                    placeholder="مثال: إبراهيم"
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                    required
                                />
                                {errors.first_name && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.first_name}
                                    </p>
                                )}
                            </div>

                            {/* Last Name */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    اللقب العائلي <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.last_name}
                                    onChange={(e) => setData('last_name', e.target.value)}
                                    placeholder="مثال: مامان"
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                    required
                                />
                                {errors.last_name && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.last_name}
                                    </p>
                                )}
                            </div>

                            {/* Gender */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    الجنس <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    value={data.gender}
                                    onChange={(e) => setData('gender', e.target.value as 'MALE' | 'FEMALE')}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="MALE">ذكر</option>
                                    <option value="FEMALE">أنثى</option>
                                </select>
                            </div>

                            {/* Passport Number */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    رقم جواز السفر <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.passport_number}
                                    onChange={(e) => setData('passport_number', e.target.value)}
                                    placeholder="مثال: NE-1234567"
                                    className="w-full px-4 py-2.5 text-sm font-mono rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                    required
                                />
                                {errors.passport_number && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.passport_number}
                                    </p>
                                )}
                            </div>

                            {/* Birth Date */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    تاريخ الميلاد <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    value={data.birth_date}
                                    onChange={(e) => setData('birth_date', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                    required
                                />
                                {errors.birth_date && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.birth_date}
                                    </p>
                                )}
                            </div>

                            {/* Birth Place */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    مكان الميلاد <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.birth_place}
                                    onChange={(e) => setData('birth_place', e.target.value)}
                                    placeholder="مثال: نيامي، جمهورية النيجر"
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                    required
                                />
                                {errors.birth_place && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.birth_place}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* SECTION 2: INSTITUTION & SPECIALTY */}
                    <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm space-y-5">
                        <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-100 dark:border-[#2D2247]">
                            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
                                <Building2 className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                                    المؤسسة التكوينية والشعبة المعتمدة
                                </h2>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    تحديد مركز أو معهد التكوين المهني والتخصص الدراسي
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Wilaya Selection */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    الولاية المقيم بها <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    value={data.wilaya_id}
                                    disabled={isInstitutionLocked || isDirectorateLocked}
                                    onChange={(e) => handleWilayaChange(e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 disabled:opacity-60"
                                    required
                                >
                                    <option value="">— اختر الولاية —</option>
                                    {wilayas.map((w) => (
                                        <option key={w.IDWilayaa} value={w.IDWilayaa}>
                                            {w.IDWilayaa} - {w.Wilayaa}
                                        </option>
                                    ))}
                                </select>
                                {errors.wilaya_id && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.wilaya_id}
                                    </p>
                                )}
                            </div>

                            {/* Etablissement Selection */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    المعهد أو المركز التكويني <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    value={data.etablissement_id}
                                    disabled={isInstitutionLocked || loadingEtabs}
                                    onChange={(e) => setData('etablissement_id', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 disabled:opacity-60"
                                    required
                                >
                                    <option value="">
                                        {loadingEtabs ? 'جاري تحميل مؤسسات الولاية...' : '— اختر المؤسسة التكوينية —'}
                                    </option>
                                    {etablissements.map((etab) => (
                                        <option key={etab.IDetablissement} value={etab.IDetablissement}>
                                            {etab.NomAr || etab.NomFr}
                                        </option>
                                    ))}
                                </select>
                                {errors.etablissement_id && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.etablissement_id}
                                    </p>
                                )}
                            </div>

                            {/* Specialty Selection */}
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    التخصص والشعبة التكوينية <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    value={data.specialty_id}
                                    onChange={(e) => setData('specialty_id', e.target.value)}
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                    required
                                >
                                    <option value="">— اختر التخصص التكويني —</option>
                                    {specialties.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.name_ar} {s.code && `(${s.code})`}
                                        </option>
                                    ))}
                                </select>
                                {errors.specialty_id && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.specialty_id}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* SECTION 3: DOCUMENT UPLOADS */}
                    <div className="bg-white dark:bg-[#171226] p-6 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm space-y-5">
                        <div className="flex items-center gap-2.5 pb-3 border-b border-zinc-100 dark:border-[#2D2247]">
                            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400">
                                <Upload className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-base font-bold text-zinc-900 dark:text-white">
                                    رفع الوثائق الرسمية والمستندات
                                </h2>
                                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                    يتم تخزين جميع الملفات في خادم داخلي آمن ومشفر
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Personal Photo */}
                            <div className="space-y-3">
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                                    الصورة الشخصية الرسمية للمتربص <span className="text-rose-500">*</span>
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="w-24 h-28 rounded-xl border-2 border-dashed border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] overflow-hidden flex items-center justify-center">
                                        {photoPreview ? (
                                            <img src={photoPreview} alt="معاينة الصورة" className="w-full h-full object-cover" />
                                        ) : (
                                            <Camera className="w-8 h-8 text-zinc-400" />
                                        )}
                                    </div>
                                    <div className="space-y-2 flex-1">
                                        <input
                                            type="file"
                                            id="photo-upload"
                                            accept="image/png,image/jpeg,image/webp"
                                            onChange={handlePhotoChange}
                                            className="hidden"
                                            required
                                        />
                                        <label
                                            htmlFor="photo-upload"
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-[#2D2247] hover:bg-zinc-200 dark:hover:bg-[#3D2E60] text-zinc-800 dark:text-zinc-200 text-xs font-bold cursor-pointer transition-colors"
                                        >
                                            <Upload className="w-3.5 h-3.5" />
                                            اختيار ملف الصورة
                                        </label>
                                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                            صيغ JPEG, PNG, WEBP بحجم أقصى 3MB
                                        </p>
                                    </div>
                                </div>
                                {errors.photo && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.photo}
                                    </p>
                                )}
                            </div>

                            {/* Passport Scan */}
                            <div className="space-y-3">
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                                    نسخة واضحة من جواز السفر <span className="text-rose-500">*</span>
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="w-24 h-28 rounded-xl border-2 border-dashed border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] overflow-hidden flex items-center justify-center">
                                        {passportPreview ? (
                                            <img src={passportPreview} alt="معاينة الجواز" className="w-full h-full object-cover" />
                                        ) : (
                                            <FileText className="w-8 h-8 text-zinc-400" />
                                        )}
                                    </div>
                                    <div className="space-y-2 flex-1">
                                        <input
                                            type="file"
                                            id="passport-upload"
                                            accept="image/png,image/jpeg,image/webp,application/pdf"
                                            onChange={handlePassportChange}
                                            className="hidden"
                                            required
                                        />
                                        <label
                                            htmlFor="passport-upload"
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-[#2D2247] hover:bg-zinc-200 dark:hover:bg-[#3D2E60] text-zinc-800 dark:text-zinc-200 text-xs font-bold cursor-pointer transition-colors"
                                        >
                                            <Upload className="w-3.5 h-3.5" />
                                            اختيار ملف الجواز
                                        </label>
                                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                            صورة ضوئية أو PDF لصفحة المعلومات بحجم أقصى 5MB
                                        </p>
                                    </div>
                                </div>
                                {errors.passport_file && (
                                    <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                                        <AlertCircle className="w-3 h-3" />
                                        {errors.passport_file}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* SECTION 4: FORMAL CERTIFICATION STATEMENT */}
                    <div className="bg-brand-500/5 dark:bg-brand-950/20 p-6 rounded-2xl border-2 border-brand-500/30 space-y-4">
                        <div className="flex items-start gap-3">
                            <input
                                type="checkbox"
                                id="certify_checkbox"
                                checked={data.certification_statement}
                                onChange={(e) => setData('certification_statement', e.target.checked)}
                                className="mt-1 w-5 h-5 rounded text-brand-600 focus:ring-brand-500 border-zinc-300 dark:border-[#2D2247] bg-white dark:bg-[#171226] cursor-pointer"
                                required
                            />
                            <label htmlFor="certify_checkbox" className="cursor-pointer select-none">
                                <span className="block text-sm font-bold text-zinc-900 dark:text-white">
                                    الإشهاد والمصادقة الرسمية على صحة البيانات:
                                </span>
                                <span className="block text-sm font-semibold text-brand-700 dark:text-brand-300 mt-1">
                                    «أنا أشهد بجميع المعلومات المدخلة وأصادق عليها رسميًا بصفتي المسؤول المعتمد»
                                </span>
                                <span className="block text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                    تنبيه: سيتم إصدار وصل تسجيل رسمي برمز QR وتوليد حساب دخول رقمي موحد فور إتمام المصادقة.
                                </span>
                            </label>
                        </div>
                        {errors.certification_statement && (
                            <p className="text-xs text-rose-500 mt-1 flex items-center gap-1 pr-8">
                                <AlertCircle className="w-3 h-3" />
                                {errors.certification_statement}
                            </p>
                        )}
                    </div>

                    {/* SUBMIT BUTTON ACTIONS */}
                    <div className="flex items-center justify-end gap-3 pt-2">
                        <Link
                            href="/trainees"
                            className="px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-[#2D2247] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-[#1E1733] text-sm font-semibold transition-colors"
                        >
                            إلغاء
                        </Link>

                        <button
                            type="submit"
                            disabled={processing || !data.certification_statement}
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    جاري الحفظ والاعتماد...
                                </>
                            ) : (
                                <>
                                    <ShieldCheck className="w-4 h-4" />
                                    اعتماد وحفظ تسجيل المتربص
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
