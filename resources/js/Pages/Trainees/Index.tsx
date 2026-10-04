import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
import TraineeDrawer, { TraineeDetail } from '@/Components/TraineeDrawer';
import Badge from '@/Components/Badge';
import { 
    Search, 
    Filter, 
    UserPlus, 
    Eye, 
    Printer, 
    ChevronLeft, 
    ChevronRight, 
    Building2, 
    ShieldCheck,
    BadgeCheck, 
    X,
    User,
    Sparkles,
    GraduationCap,
    MapPin,
    FileText,
    Calendar,
    LayoutGrid,
    Table as TableIcon
} from 'lucide-react';

interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
}

interface Specialty {
    id: number;
    name_ar: string;
    code: string;
}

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

interface Props {
    trainees: PaginatedData<TraineeDetail>;
    filters: {
        search?: string;
        wilaya_id?: string;
        etablissement_id?: string;
        specialty_id?: string;
        status?: string;
        sort_by?: string;
        sort_dir?: string;
        per_page?: string;
    };
    wilayas: Wilaya[];
    etablissements: Etablissement[];
    specialties: Specialty[];
    canCreate: boolean;
}

export default function Index({ trainees, filters, wilayas, etablissements, specialties, canCreate }: Props) {
    const { isFr, isRtl, l, t, locale } = useLanguage();
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedWilaya, setSelectedWilaya] = useState(filters.wilaya_id || '');
    const [selectedEtablissement, setSelectedEtablissement] = useState(filters.etablissement_id || '');
    const [selectedSpecialty, setSelectedSpecialty] = useState(filters.specialty_id || '');
    const [selectedStatus, setSelectedStatus] = useState(filters.status || '');
    
    // View mode: 'table' vs 'cards'
    const [viewMode, setViewMode] = useState<'table' | 'cards'>(() => {
        if (typeof window !== 'undefined') {
            return (localStorage.getItem('trainees_view_mode') as 'table' | 'cards') || 'table';
        }
        return 'table';
    });

    const changeViewMode = (mode: 'table' | 'cards') => {
        setViewMode(mode);
        if (typeof window !== 'undefined') {
            localStorage.setItem('trainees_view_mode', mode);
        }
    };

    // Drawer state
    const [selectedTrainee, setSelectedTrainee] = useState<TraineeDetail | null>(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        applyFilters();
    };

    const applyFilters = (overrides = {}) => {
        const query = {
            search: searchTerm,
            wilaya_id: selectedWilaya,
            etablissement_id: selectedEtablissement,
            specialty_id: selectedSpecialty,
            status: selectedStatus,
            ...overrides,
        };

        // Remove empty keys
        Object.keys(query).forEach((key) => {
            if (!(query as any)[key]) delete (query as any)[key];
        });

        router.get('/trainees', query, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedWilaya('');
        setSelectedEtablissement('');
        setSelectedSpecialty('');
        setSelectedStatus('');
        router.get('/trainees', {}, { preserveState: true });
    };

    const handleOpenDrawer = async (trainee: TraineeDetail) => {
        setSelectedTrainee(trainee);
        setIsDrawerOpen(true);

        try {
            const response = await fetch(`/trainees/${trainee.id}`);
            if (response.ok) {
                const data = await response.json();
                setSelectedTrainee(data.trainee);
            }
        } catch (error) {
            console.error('Failed to load full trainee details', error);
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title={isFr ? "Registre des Stagiaires — République du Niger" : "سجل المتربصين — دولة النيجر"} />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Disera Top Royal Purple Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-2xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>{isFr ? "Registre National Officiel des Stagiaires du Niger" : "السجل الوطني الرسمي لمتربصي دولة النيجر"}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                {isFr ? "Gestion & Examen des Dossiers des Stagiaires Internationaux" : "إدارة وفحص سجلات المتربصين الدوليين"}
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                {isFr ? "Base de données unifiée et certifiée de l'ensemble des stagiaires enregistrés, avec vérification instantanée des documents, passeports et impression des récépissés officiels dotés de code QR." : "قاعدة بيانات موحدة ومعتمدة تشمل كافة المتربصين المسجلين، مع إمكانية الفحص الفوري للوثائق، معاينة جوازات السفر، وطباعة وصولات التسجيل الرسمية المزودة برمز QR."}
                            </p>
                        </div>

                        {canCreate && (
                            <div className="shrink-0">
                                <Link
                                    href="/trainees/create"
                                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-white hover:bg-purple-50 text-brand-950 font-black text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all"
                                >
                                    <UserPlus className="w-4 h-4 text-brand-600" />
                                    <span>{isFr ? "Nouvelle Inscription" : "تسجيل متربص جديد"}</span>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. Modern Filter Card */}
                <div className="bg-white dark:bg-[#171226] p-4 sm:p-5 rounded-3xl border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-4">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                        
                        {/* Search Input */}
                        <div className="sm:col-span-2 lg:col-span-4 relative">
                            <input
                                type="text"
                                placeholder={isFr ? "Rechercher par nom, passeport ou code..." : "بحث بالاسم، رقم الجواز أو رمز التسجيل..."}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full ps-9 pe-3 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            />
                            <Search className="w-4 h-4 text-zinc-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>

                        {/* Wilaya Filter */}
                        {wilayas.length > 0 && (
                            <div className="lg:col-span-2">
                                <select
                                    value={selectedWilaya}
                                    onChange={(e) => {
                                        setSelectedWilaya(e.target.value);
                                        applyFilters({ wilaya_id: e.target.value, etablissement_id: '' });
                                    }}
                                    className="w-full py-2.5 px-3 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="">{isFr ? "Toutes les Wilayas (59)" : "جميع الولايات (59)"}</option>
                                    {wilayas.map((w) => (
                                        <option key={w.IDWilayaa} value={w.IDWilayaa}>
                                            {w.IDWilayaa} - {w.Wilayaa}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Etablissement Filter */}
                        {etablissements.length > 0 && (
                            <div className="lg:col-span-3">
                                <select
                                    value={selectedEtablissement}
                                    onChange={(e) => {
                                        setSelectedEtablissement(e.target.value);
                                        applyFilters({ etablissement_id: e.target.value });
                                    }}
                                    className="w-full py-2.5 px-3 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="">{isFr ? "Tous les Établissements & Centres" : "جميع المؤسسات والمراكز"}</option>
                                    {etablissements.map((etab) => (
                                        <option key={etab.IDetablissement} value={etab.IDetablissement}>
                                            {etab.NomAr || etab.NomFr}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Specialty Filter */}
                        <div className="lg:col-span-2">
                            <select
                                value={selectedSpecialty}
                                onChange={(e) => {
                                    setSelectedSpecialty(e.target.value);
                                    applyFilters({ specialty_id: e.target.value });
                                }}
                                className="w-full py-2.5 px-3 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            >
                                <option value="">{isFr ? "Toutes les Spécialités / Filières" : "كافة التخصصات"}</option>
                                {specialties.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.name_ar}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Submit Button */}
                        <div className="lg:col-span-1">
                            <button
                                type="submit"
                                className="w-full py-2.5 px-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition shadow-xs"
                            >
                                {isFr ? "Filtrer" : "تصفية"}
                            </button>
                        </div>
                    </form>

                    {/* Filter Active Chips */}
                    {(searchTerm || selectedWilaya || selectedEtablissement || selectedSpecialty || selectedStatus) && (
                        <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-white/5 text-xs">
                            <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                                <Filter className="w-3.5 h-3.5 text-brand-600" />
                                <span>{isFr ? `Filtres actifs appliqués (${trainees.total} résultat(s))` : `تم تطبيق معايير تصفية محددة (${trainees.total} نتيجة)`}</span>
                            </div>
                            <button
                                onClick={clearFilters}
                                className="inline-flex items-center gap-1 text-xs text-rose-600 hover:underline font-bold"
                            >
                                <X className="w-3 h-3" />
                                {isFr ? "Réinitialiser les filtres" : "إلغاء التصفية"}
                            </button>
                        </div>
                    )}
                </div>

                {/* 3. Section Title + Table vs Cards View Toggle */}
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-sm sm:text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-brand-600" />
                            <span>{isFr ? `Liste des Stagiaires (${trainees.total})` : `قائمة المتربصين (${trainees.total})`}</span>
                        </h2>
                    </div>

                    {/* View Mode Toggle Buttons */}
                    <div className="flex items-center gap-1 bg-white dark:bg-[#171226] p-1 rounded-2xl border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <button
                            type="button"
                            onClick={() => changeViewMode('table')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                viewMode === 'table'
                                    ? 'bg-brand-600 text-white shadow-xs'
                                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                            }`}
                        >
                            <TableIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{isFr ? "Tableau" : "عرض جدول"}</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => changeViewMode('cards')}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                viewMode === 'cards'
                                    ? 'bg-brand-600 text-white shadow-xs'
                                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                            }`}
                        >
                            <LayoutGrid className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{isFr ? "Cartes" : "عرض بطاقات"}</span>
                        </button>
                    </div>
                </div>

                {/* 4. Trainees Display: Either Table or Cards */}
                
                {/* Cards View (When viewMode === 'cards') */}
                {viewMode === 'cards' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {trainees.data.length === 0 ? (
                            <div className="col-span-full p-12 bg-white dark:bg-[#171226] rounded-3xl text-center text-zinc-400 text-xs border border-zinc-200 dark:border-white/10">
                                {isFr ? "Aucun stagiaire ne correspond aux critères de recherche" : "لا يوجد متربصون مطابقون لمعايير البحث"}
                            </div>
                        ) : (
                            trainees.data.map((trainee) => (
                                <div 
                                    key={trainee.id}
                                    className="p-5 bg-white dark:bg-[#171226] rounded-3xl border border-zinc-200/80 dark:border-white/10 shadow-xs hover:border-brand-500/40 transition-all flex flex-col justify-between space-y-4"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-sm flex items-center justify-center shrink-0 overflow-hidden">
                                                    {trainee.photo_path ? (
                                                        <img src={`/storage/${trainee.photo_path}`} alt="" className="w-full h-full object-cover" />
                                                    ) : (
                                                        `${trainee.first_name[0]}${trainee.last_name[0]}`
                                                    )}
                                                </div>
                                                <div>
                                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                                        {trainee.first_name} {trainee.last_name}
                                                    </h3>
                                                    <span className="text-[10px] text-zinc-400 font-mono block mt-0.5">
                                                        {isFr ? "Passeport : " : "جواز: "}{trainee.passport_number}
                                                    </span>
                                                </div>
                                            </div>
                                            <Badge variant="success" className="text-[10px]">
                                                {trainee.status === "CERTIFIED" ? (isFr ? "Homologué" : "معتمد") : (isFr ? "Inscrit" : "مسجل")}
                                            </Badge>
                                        </div>

                                        <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 pt-2 border-t border-zinc-100 dark:border-white/5">
                                            <p className="flex items-center gap-1.5">
                                                <GraduationCap className="w-4 h-4 text-brand-600 shrink-0" />
                                                <span className="font-bold text-zinc-800 dark:text-zinc-200">{isFr ? (trainee.specialty?.name_fr || trainee.specialty?.name_ar || "Formation") : (trainee.specialty?.name_ar || "تخصص مهني")}</span>
                                            </p>
                                            <p className="flex items-center gap-1.5 text-[11px]">
                                                <Building2 className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                                                <span className="truncate">{isFr ? (trainee.etablissement?.NomFr || trainee.etablissement?.NomAr || "Établissement") : (trainee.etablissement?.NomAr || trainee.etablissement?.NomFr || "معهد تكويني")}</span>
                                            </p>
                                            <p className="flex items-center gap-1.5 text-[11px]">
                                                <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                                                <span>{isFr ? `Wilaya : ${trainee.wilaya?.Wilayaa || "Algérie"}` : `ولاية ${trainee.wilaya?.Wilayaa || "الجزائر"}`}</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 pt-3 border-t border-zinc-100 dark:border-white/5">
                                        <button
                                            type="button"
                                            onClick={() => handleOpenDrawer(trainee)}
                                            className="flex-1 py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/60 dark:hover:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-bold text-xs text-center flex items-center justify-center gap-1.5 transition"
                                        >
                                            <Eye className="w-3.5 h-3.5" />
                                            <span>{isFr ? "Voir Dossier" : "معاينة الملف"}</span>
                                        </button>
                                        <Link
                                            href={`/trainees/${trainee.id}/id-card`}
                                            className="py-2.5 px-3 rounded-xl border border-blue-200 dark:border-blue-900/40 bg-blue-50/50 hover:bg-blue-100 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                                            title={isFr ? "Éditer et imprimer la carte officielle" : "استخراج وطباعة بطاقة المتربص الرسمية"}
                                        >
                                            <BadgeCheck className="w-3.5 h-3.5 text-blue-600" />
                                            <span>{isFr ? "Carte" : "البطاقة"}</span>
                                        </Link>
                                        <Link
                                            href={`/trainees/${trainee.id}/receipt`}
                                            target="_blank"
                                            className="py-2.5 px-3 rounded-xl border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-700 dark:text-zinc-300 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                                            title={isFr ? "Imprimer le récépissé" : "طباعة وصل التسجيل"}
                                        >
                                            <Printer className="w-3.5 h-3.5" />
                                            <span>{isFr ? "Récépissé" : "الوصل"}</span>
                                        </Link>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* Table View (When viewMode === 'table') */}
                {viewMode === 'table' && (
                    <div className="bg-white dark:bg-[#171226] rounded-3xl border border-zinc-200/80 dark:border-white/10 shadow-xs overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-right text-xs">
                                <thead className="bg-zinc-50 dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 font-bold border-b border-zinc-100 dark:border-white/5">
                                    <tr>
                                        <th className="py-3.5 px-4 w-12 text-center">#</th>
                                        <th className="py-3.5 px-4">{isFr ? "Stagiaire" : "المتربص"}</th>
                                        <th className="py-3.5 px-4">{isFr ? "N° Passeport" : "رقم الجواز"}</th>
                                        <th className="py-3.5 px-4">{isFr ? "Code Inscription" : "رمز التسجيل"}</th>
                                        <th className="py-3.5 px-4">{isFr ? "Wilaya & Établissement" : "الولاية والمؤسسة"}</th>
                                        <th className="py-3.5 px-4">{isFr ? "Spécialité / Métier" : "التخصص"}</th>
                                        <th className="py-3.5 px-4">{isFr ? "Statut" : "الحالة"}</th>
                                        <th className="py-3.5 px-4 text-center">{isFr ? "Actions" : "الإجراءات"}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                                    {trainees.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="py-12 text-center text-zinc-400">
                                                {isFr ? "Aucun enregistrement ne correspond aux critères de recherche actuels" : "لا توجد سجلات مطابقة لمعايير البحث الحالية"}
                                            </td>
                                        </tr>
                                    ) : (
                                        trainees.data.map((trainee, idx) => (
                                            <tr key={trainee.id} className="hover:bg-purple-50/40 dark:hover:bg-white/[0.02] transition">
                                                <td className="py-3.5 px-4 text-center font-mono text-zinc-400">
                                                    {trainees.from + idx}
                                                </td>
                                                <td className="py-3.5 px-4">
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-bold text-xs flex items-center justify-center shrink-0 overflow-hidden">
                                                            {trainee.photo_path ? (
                                                                <img src={`/storage/${trainee.photo_path}`} alt="" className="w-full h-full object-cover" />
                                                            ) : (
                                                                `${trainee.first_name[0]}${trainee.last_name[0]}`
                                                            )}
                                                        </div>
                                                        <div>
                                                            <p className="font-black text-zinc-900 dark:text-white">
                                                                {trainee.first_name} {trainee.last_name}
                                                            </p>
                                                            <span className="text-[10px] text-zinc-400">
                                                                {trainee.gender === 'MALE' ? (isFr ? 'Masculin' : 'ذكر') : (isFr ? 'Féminin' : 'أنثى')}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-3.5 px-4 font-mono font-bold text-zinc-700 dark:text-zinc-300">
                                                    {trainee.passport_number}
                                                </td>
                                                <td className="py-3.5 px-4 font-mono text-purple-700 dark:text-purple-300">
                                                    <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60">
                                                        {trainee.registration_code}
                                                    </span>
                                                </td>
                                                <td className="py-3.5 px-4">
                                                    <p className="font-bold text-zinc-800 dark:text-zinc-200">
                                                        {trainee.wilaya?.Wilayaa || (isFr ? 'Wilaya' : 'ولاية')}
                                                    </p>
                                                    <p className="text-[10px] text-zinc-400 truncate max-w-xs">
                                                        {trainee.etablissement?.NomAr || trainee.etablissement?.NomFr || 'مؤسسة تكوينية'}
                                                    </p>
                                                </td>
                                                <td className="py-3.5 px-4 font-medium text-zinc-700 dark:text-zinc-300">
                                                    {isFr ? (trainee.specialty?.name_fr || trainee.specialty?.name_ar || 'Formation générale') : (trainee.specialty?.name_ar || 'تكوين عام')}
                                                </td>
                                                <td className="py-3.5 px-4">
                                                    <Badge variant="success" className="text-[10px]">
                                                        {trainee.status === "CERTIFIED" ? (isFr ? "Homologué" : "معتمد") : (isFr ? "Inscrit" : "مسجل")}
                                                    </Badge>
                                                </td>
                                                <td className="py-3.5 px-4 text-center">
                                                    <div className="flex items-center justify-center gap-1.5">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleOpenDrawer(trainee)}
                                                            className="p-1.5 rounded-lg text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/50 transition"
                                                            title={isFr ? "Consulter le dossier complet" : "فحص ومعاينة الملف"}
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </button>
                                                        <Link
                                                            href={`/trainees/${trainee.id}/id-card`}
                                                            className="p-1.5 rounded-lg text-zinc-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition"
                                                            title={isFr ? "Générer la carte officielle" : "استخراج بطاقة المتربص الرسمية"}
                                                        >
                                                            <BadgeCheck className="w-4 h-4 text-blue-600" />
                                                        </Link>
                                                        <Link
                                                            href={`/trainees/${trainee.id}/receipt`}
                                                            target="_blank"
                                                            className="p-1.5 rounded-lg text-zinc-400 hover:text-brand-600 hover:bg-zinc-100 dark:hover:bg-white/5 transition"
                                                            title={isFr ? "Imprimer le récépissé officiel avec QR" : "طباعة وصل التسجيل والـ QR"}
                                                        >
                                                            <Printer className="w-4 h-4" />
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* 5. Pagination */}
                {trainees.links.length > 3 && (
                    <div className="flex items-center justify-center gap-1.5 pt-4">
                        {trainees.links.map((link, idx) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                                    link.active
                                        ? 'bg-brand-600 text-white shadow-xs'
                                        : link.url
                                        ? 'bg-white dark:bg-[#171226] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 border border-zinc-200 dark:border-white/10'
                                        : 'text-zinc-300 dark:text-zinc-600 cursor-not-allowed'
                                }`}
                            />
                        ))}
                    </div>
                )}

                {/* Trainee Details Expansive Modal */}
                <TraineeDrawer
                    isOpen={isDrawerOpen}
                    onClose={() => setIsDrawerOpen(false)}
                    trainee={selectedTrainee}
                />

            </div>
        </AuthenticatedLayout>
    );
}
