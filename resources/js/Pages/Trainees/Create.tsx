import React, { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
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
    Image as ImageIcon, 
    Camera,
    Loader2,
    Sparkles,
    Calendar,
    MapPin,
    GraduationCap,
    Check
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
    const { isFr, isRtl, l, t, locale } = useLanguage();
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

        setLoadingEtabs(true);
        try {
            const response = await fetch(`/api/wilayas/${wilayaId}/etablissements`);
            if (response.ok) {
                const result = await response.json();
                setEtablissements(result.etablissements || []);
            }
        } catch (error) {
            console.error('Failed to load etablissements', error);
        } finally {
            setLoadingEtabs(false);
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('photo', file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handlePassportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('passport_file', file);
            setPassportPreview(file.name);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/trainees', {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="تسجيل متربص جديد — دولة النيجر" />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Top Disera Royal Purple Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Formulaire d'Inscription & Homologation" : "استمارة التسجيل والاعتماد الرسمي"}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                {isFr ? "Inscription d'un Nouveau Stagiaire Nigérien" : "تسجيل متربص نيجيري جديد"}
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal max-w-xl">
                                {isFr ? "Saisie des données du stagiaire, affectation à l'institut et génération du récépissé avec code QR." : "إدخال بيانات المتربص، ربطه بالمؤسسة التكوينية المعتمدة، وتوليد وصل التسجيل الفوري برمز QR الرقمي."}
                            </p>
                        </div>

                        <Link
                            href="/trainees"
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-xs backdrop-blur-md transition shrink-0 self-start sm:self-auto"
                        >
                            <ArrowRight className="w-4 h-4" />
                            <span>{isFr ? "Retour au Registre des Stagiaires" : "العودة لسجل المتربصين"}</span>
                        </Link>
                    </div>
                </div>

                {/* Form Container */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Section 1: Personal & Passport Info */}
                    <div className="bg-white dark:bg-[#171226] rounded-3xl border border-zinc-200/80 dark:border-white/10 shadow-xs p-5 sm:p-7 space-y-5">
                        <div className="flex items-center gap-3 pb-4 border-b border-zinc-100 dark:border-white/5">
                            <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-black text-xs flex items-center justify-center">
                                1
                            </div>
                            <div>
                                <h2 className="text-sm font-black text-zinc-900 dark:text-white">
                                    {isFr ? "Informations Personnelles & Pièces de Voyage" : "البيانات الشخصية وهوية السفر"}
                                </h2>
                                <p className="text-[11px] text-zinc-400">{isFr ? "Données du stagiaire conformes à son passeport officiel du Niger" : "بيانات المتربص وفقاً لجواز سفره الرسمي لدولة النيجر"}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* First Name */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    {isFr ? "Prénom" : "الاسم الشخصي"} <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.first_name}
                                    onChange={(e) => setData('first_name', e.target.value)}
                                    placeholder="مثال: عمر (Oumar)"
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                                {errors.first_name && <p className="text-[10px] text-rose-500 mt-1">{errors.first_name}</p>}
                            </div>

                            {/* Last Name */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    {isFr ? "Nom de famille" : "اللقب العائلي"} <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.last_name}
                                    onChange={(e) => setData('last_name', e.target.value)}
                                    placeholder="مثال: إبراهيم (Ibrahim)"
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                                {errors.last_name && <p className="text-[10px] text-rose-500 mt-1">{errors.last_name}</p>}
                            </div>

                            {/* Passport Number */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    {isFr ? "Numéro de Passeport" : "رقم جواز السفر"} <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.passport_number}
                                    onChange={(e) => setData('passport_number', e.target.value.toUpperCase())}
                                    placeholder="مثال: NE1234567"
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono uppercase focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                                {errors.passport_number && <p className="text-[10px] text-rose-500 mt-1">{errors.passport_number}</p>}
                            </div>

                            {/* Gender Radio Capsules */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    {isFr ? "Genre" : "الجنس"} <span className="text-rose-500">*</span>
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setData('gender', 'MALE')}
                                        className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 border ${
                                            data.gender === 'MALE'
                                                ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800'
                                                : 'bg-zinc-50 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/10'
                                        }`}
                                    >
                                        <span>{isFr ? "Masculin (Homme)" : "ذكر (Masculin)"}</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setData('gender', 'FEMALE')}
                                        className={`py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 border ${
                                            data.gender === 'FEMALE'
                                                ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800'
                                                : 'bg-zinc-50 dark:bg-white/5 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-white/10'
                                        }`}
                                    >
                                        <span>{isFr ? "Féminin (Femme)" : "أنثى (Féminin)"}</span>
                                    </button>
                                </div>
                            </div>

                            {/* Birth Date */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    {isFr ? "Date de Naissance" : "تاريخ الميلاد"} <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={data.birth_date}
                                    onChange={(e) => setData('birth_date', e.target.value)}
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                                {errors.birth_date && <p className="text-[10px] text-rose-500 mt-1">{errors.birth_date}</p>}
                            </div>

                            {/* Birth Place */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    {isFr ? "Lieu de Naissance" : "مكان الميلاد"} <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.birth_place}
                                    onChange={(e) => setData('birth_place', e.target.value)}
                                    placeholder="مثال: نيامي (Niamey) أو زندر (Zinder)"
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                />
                                {errors.birth_place && <p className="text-[10px] text-rose-500 mt-1">{errors.birth_place}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Institution & Specialty Assignment */}
                    <div className="bg-white dark:bg-[#171226] rounded-3xl border border-zinc-200/80 dark:border-white/10 shadow-xs p-5 sm:p-7 space-y-5">
                        <div className="flex items-center gap-3 pb-4 border-b border-zinc-100 dark:border-white/5">
                            <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-black text-xs flex items-center justify-center">
                                2
                            </div>
                            <div>
                                <h2 className="text-sm font-black text-zinc-900 dark:text-white">
                                    {isFr ? "Affectation Pédagogique & Établissement" : "التوجيه البيداغوجي والمؤسسة التكوينية"}
                                </h2>
                                <p className="text-[11px] text-zinc-400">{isFr ? "Définition de la wilaya, de l'institut et de la filière de formation" : "تحديد الولاية، المعهد والشعبة التكوينية المقررة"}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* Wilaya Selection */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    {isFr ? "Wilaya de Formation" : "ولاية التكوين"} <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    required
                                    disabled={isDirectorateLocked || isInstitutionLocked}
                                    value={data.wilaya_id}
                                    onChange={(e) => handleWilayaChange(e.target.value)}
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 disabled:opacity-60"
                                >
                                    <option value="">{isFr ? "Sélectionner la wilaya de formation" : "اختر ولاية التكوين"}</option>
                                    {wilayas.map((w) => (
                                        <option key={w.IDWilayaa} value={w.IDWilayaa}>
                                            {w.IDWilayaa} - {w.Wilayaa}
                                        </option>
                                    ))}
                                </select>
                                {errors.wilaya_id && <p className="text-[10px] text-rose-500 mt-1">{errors.wilaya_id}</p>}
                            </div>

                            {/* Etablissement Selection */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 flex items-center justify-between">
                                    <span>{isFr ? "Établissement de Formation" : "المؤسسة التكوينية"} <span className="text-rose-500">*</span></span>
                                    {loadingEtabs && <Loader2 className="w-3 h-3 animate-spin text-brand-600" />}
                                </label>
                                <select
                                    required
                                    disabled={isInstitutionLocked || loadingEtabs}
                                    value={data.etablissement_id}
                                    onChange={(e) => setData('etablissement_id', e.target.value)}
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 disabled:opacity-60"
                                >
                                    <option value="">{isFr ? "Sélectionner l'établissement" : "اختر المؤسسة التكوينية"}</option>
                                    {etablissements.map((etab) => (
                                        <option key={etab.IDetablissement} value={etab.IDetablissement}>
                                            {etab.NomAr || etab.NomFr}
                                        </option>
                                    ))}
                                </select>
                                {errors.etablissement_id && <p className="text-[10px] text-rose-500 mt-1">{errors.etablissement_id}</p>}
                            </div>

                            {/* Specialty Selection */}
                            <div>
                                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                                    الشعبة والتخصص التكويني <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    required
                                    value={data.specialty_id}
                                    onChange={(e) => setData('specialty_id', e.target.value)}
                                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="">{isFr ? "Sélectionner la spécialité" : "اختر التخصص التكويني"}</option>
                                    {specialties.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.name_ar} {s.code ? `(${s.code})` : ''}
                                        </option>
                                    ))}
                                </select>
                                {errors.specialty_id && <p className="text-[10px] text-rose-500 mt-1">{errors.specialty_id}</p>}
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Digital Files & Photo */}
                    <div className="bg-white dark:bg-[#171226] rounded-3xl border border-zinc-200/80 dark:border-white/10 shadow-xs p-5 sm:p-7 space-y-5">
                        <div className="flex items-center gap-3 pb-4 border-b border-zinc-100 dark:border-white/5">
                            <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-black text-xs flex items-center justify-center">
                                3
                            </div>
                            <div>
                                <h2 className="text-sm font-black text-zinc-900 dark:text-white">
                                    {isFr ? "Photo d'Identité & Documents Numériques" : "الصورة الشخصية والوثائق الرقمية"}
                                </h2>
                                <p className="text-[11px] text-zinc-400">{isFr ? "Photo officielle pour récépissé et copie numérique du passeport" : "إرفاق الصورة الرسمية للوصل ونسخة جواز السفر"}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            
                            {/* Photo Upload with Live Preview */}
                            <div className="p-4 rounded-2xl border border-dashed border-zinc-300 dark:border-white/15 bg-zinc-50/50 dark:bg-white/[0.02] flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-zinc-200 dark:bg-white/10 flex items-center justify-center overflow-hidden shrink-0">
                                    {photoPreview ? (
                                        <img src={photoPreview} alt="معاينة" className="w-full h-full object-cover" />
                                    ) : (
                                        <Camera className="w-6 h-6 text-zinc-400" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <label className="block text-xs font-bold text-zinc-800 dark:text-white">
                                        {isFr ? "Photo d'Identité Officielle (35x45 mm)" : "الصورة الشخصية الرسمية (35x45 mm)"}
                                    </label>
                                    <p className="text-[10px] text-zinc-400 mt-0.5">JPG أو PNG لا يتجاوز 2MB</p>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png"
                                        onChange={handlePhotoChange}
                                        className="mt-2 text-[11px] file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-purple-100 dark:file:bg-purple-950 file:text-purple-700 dark:file:text-purple-300 hover:file:bg-purple-200"
                                    />
                                    {errors.photo && <p className="text-[10px] text-rose-500 mt-1">{errors.photo}</p>}
                                </div>
                            </div>

                            {/* Passport File Upload */}
                            <div className="p-4 rounded-2xl border border-dashed border-zinc-300 dark:border-white/15 bg-zinc-50/50 dark:bg-white/[0.02] flex items-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-zinc-200 dark:bg-white/10 flex items-center justify-center shrink-0">
                                    <FileText className="w-6 h-6 text-zinc-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <label className="block text-xs font-bold text-zinc-800 dark:text-white">
                                        {isFr ? "Copie du Passeport (PDF / JPG)" : "نسخة جواز السفر (PDF / JPG)"}
                                    </label>
                                    <p className="text-[10px] text-zinc-400 mt-0.5">
                                        {passportPreview || 'ملف رقمي واضح للصفحة البيومترية'}
                                    </p>
                                    <input
                                        type="file"
                                        accept="application/pdf,image/jpeg,image/png"
                                        onChange={handlePassportChange}
                                        className="mt-2 text-[11px] file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-purple-100 dark:file:bg-purple-950 file:text-purple-700 dark:file:text-purple-300 hover:file:bg-purple-200"
                                    />
                                    {errors.passport_file && <p className="text-[10px] text-rose-500 mt-1">{errors.passport_file}</p>}
                                </div>
                            </div>
                        </div>

                        {/* Statement Declaration Checkbox */}
                        <div className="pt-3 border-t border-zinc-100 dark:border-white/5">
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    required
                                    checked={data.certification_statement}
                                    onChange={(e) => setData('certification_statement', e.target.checked)}
                                    className="mt-0.5 rounded text-brand-600 focus:ring-brand-500"
                                />
                                <span className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                    {isFr ? "Je certifie sur l'honneur l'exactitude des informations et documents fournis concernant le stagiaire de la République du Niger." : "أقر بصحة ودقة كافة البيانات والوثائق المدخلة الخاصة بمتربص دولة النيجر الشقيقة، وتحمل المسؤولية الإدارية عن مطابقتها مع الملف الأصلي."}
                                </span>
                            </label>
                        </div>
                    </div>

                    {/* Submit Actions */}
                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
                        <Link
                            href="/trainees"
                            className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-zinc-300 dark:border-white/10 text-zinc-700 dark:text-zinc-300 text-xs font-bold text-center hover:bg-zinc-100 dark:hover:bg-white/5 transition"
                        >
                            {isFr ? "Annuler" : "إلغاء"}
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white text-xs font-black shadow-lg shadow-brand-600/30 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>{isFr ? "Enregistrement & Génération du QR en cours..." : "جاري الحفظ وتوليد الـ QR..."}</span>
                                </>
                            ) : (
                                <>
                                    <Check className="w-4 h-4" />
                                    <span>{isFr ? "Confirmer l'Inscription & Émettre le Récépissé" : "تأكيد التسجيل وإصدار الوصل"}</span>
                                </>
                            )}
                        </button>
                    </div>

                </form>

            </div>
        </AuthenticatedLayout>
    );
}
