import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import TraineeDrawer, { TraineeDetail } from '@/Components/TraineeDrawer';
import { 
    Search, 
    Filter, 
    UserPlus, 
    Eye, 
    FileText, 
    ChevronLeft, 
    ChevronRight, 
    Building2, 
    ShieldCheck, 
    X,
    User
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
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedWilaya, setSelectedWilaya] = useState(filters.wilaya_id || '');
    const [selectedEtablissement, setSelectedEtablissement] = useState(filters.etablissement_id || '');
    const [selectedSpecialty, setSelectedSpecialty] = useState(filters.specialty_id || '');
    const [selectedStatus, setSelectedStatus] = useState(filters.status || '');
    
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
        <AuthenticatedLayout
            header={
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                            <Building2 className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                            إدارة وسجل المتربصين (دولة النيجر)
                        </h1>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                            المنظومة الرقمية لإدارة تسجيل، توجيه وفحص ملفات المتربصين التكوينيين
                        </p>
                    </div>

                    {canCreate && (
                        <Link
                            href="/trainees/create"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all self-start sm:self-auto"
                        >
                            <UserPlus className="w-4 h-4" />
                            تسجيل متربص جديد
                        </Link>
                    )}
                </div>
            }
        >
            <Head title="سجل المتربصين" />

            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Search & Filter Bar Card */}
                <div className="bg-white dark:bg-[#171226] p-5 rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm space-y-4">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-3">
                        {/* Search Input */}
                        <div className="md:col-span-4 relative">
                            <input
                                type="text"
                                placeholder="بحث بالاسم، رقم الجواز أو رقم التسجيل..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-4 pr-10 py-2.5 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                            />
                            <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-3.5" />
                        </div>

                        {/* Wilaya Filter (if present) */}
                        {wilayas.length > 0 && (
                            <div className="md:col-span-2">
                                <select
                                    value={selectedWilaya}
                                    onChange={(e) => {
                                        setSelectedWilaya(e.target.value);
                                        applyFilters({ wilaya_id: e.target.value, etablissement_id: '' });
                                    }}
                                    className="w-full py-2.5 px-3 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="">جميع الولايات</option>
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
                            <div className="md:col-span-3">
                                <select
                                    value={selectedEtablissement}
                                    onChange={(e) => {
                                        setSelectedEtablissement(e.target.value);
                                        applyFilters({ etablissement_id: e.target.value });
                                    }}
                                    className="w-full py-2.5 px-3 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                                >
                                    <option value="">جميع المؤسسات التكوينية</option>
                                    {etablissements.map((etab) => (
                                        <option key={etab.IDetablissement} value={etab.IDetablissement}>
                                            {etab.NomAr || etab.NomFr}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Specialty Filter */}
                        <div className="md:col-span-2">
                            <select
                                value={selectedSpecialty}
                                onChange={(e) => {
                                    setSelectedSpecialty(e.target.value);
                                    applyFilters({ specialty_id: e.target.value });
                                }}
                                className="w-full py-2.5 px-3 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                            >
                                <option value="">جميع التخصصات</option>
                                {specialties.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.name_ar}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Status Filter */}
                        <div className="md:col-span-1">
                            <select
                                value={selectedStatus}
                                onChange={(e) => {
                                    setSelectedStatus(e.target.value);
                                    applyFilters({ status: e.target.value });
                                }}
                                className="w-full py-2.5 px-2 text-sm rounded-xl border border-zinc-300 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                            >
                                <option value="">الحالة</option>
                                <option value="CERTIFIED">معتمد</option>
                                <option value="ACTIVE">قيد التكوين</option>
                                <option value="DRAFT">مسودة</option>
                            </select>
                        </div>
                    </form>

                    {/* Filter Action Tags & Reset */}
                    {(searchTerm || selectedWilaya || selectedEtablissement || selectedSpecialty || selectedStatus) && (
                        <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-[#2D2247] text-xs">
                            <div className="flex items-center gap-2 text-zinc-500">
                                <Filter className="w-3.5 h-3.5 text-brand-600" />
                                <span>تم تطبيق معايير تصفية محددة</span>
                            </div>
                            <button
                                onClick={clearFilters}
                                className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 hover:underline font-semibold"
                            >
                                <X className="w-3 h-3" />
                                إعادة ضبط الفلاتر
                            </button>
                        </div>
                    )}
                </div>

                {/* Trainees Data Table */}
                <div className="bg-white dark:bg-[#171226] rounded-2xl border border-zinc-200 dark:border-[#2D2247] shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-right text-sm">
                            <thead className="bg-zinc-50 dark:bg-[#0F0B1A] text-zinc-700 dark:text-zinc-300 font-bold border-b border-zinc-200 dark:border-[#2D2247]">
                                <tr>
                                    <th className="py-4 px-4 w-12 text-center">#</th>
                                    <th className="py-4 px-4">الصورة</th>
                                    <th className="py-4 px-4">الاسم واللقب</th>
                                    <th className="py-4 px-4">رقم التسجيل</th>
                                    <th className="py-4 px-4">الجنس</th>
                                    <th className="py-4 px-4">الولاية</th>
                                    <th className="py-4 px-4">المؤسسة التكوينية</th>
                                    <th className="py-4 px-4">التخصص</th>
                                    <th className="py-4 px-4">الحالة</th>
                                    <th className="py-4 px-4">تاريخ التسجيل</th>
                                    <th className="py-4 px-4 text-center">الإجراءات</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-200 dark:divide-[#2D2247]">
                                {trainees.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={11} className="py-12 text-center text-zinc-500 dark:text-zinc-400">
                                            <div className="flex flex-col items-center justify-center space-y-2">
                                                <User className="w-10 h-10 text-zinc-400" />
                                                <p className="text-base font-semibold">لم يتم العثور على أي متربصين مطابقين</p>
                                                <p className="text-xs">جرّب تعديل كلمات البحث أو تصفية المعايير المحددة.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    trainees.data.map((trainee, index) => (
                                        <tr
                                            key={trainee.id}
                                            onClick={() => handleOpenDrawer(trainee)}
                                            className="hover:bg-zinc-50/80 dark:hover:bg-[#1E1733] cursor-pointer transition-colors"
                                        >
                                            <td className="py-3.5 px-4 text-center text-xs text-zinc-400">
                                                {trainees.from + index}
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-zinc-200 dark:border-[#2D2247] bg-zinc-100 dark:bg-[#0F0B1A] flex items-center justify-center">
                                                    <img
                                                        src={`/trainees/${trainee.id}/document/photo`}
                                                        alt={trainee.first_name}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            (e.target as HTMLElement).style.display = 'none';
                                                        }}
                                                    />
                                                    <User className="w-5 h-5 text-zinc-400 -z-10 absolute" />
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4 font-bold text-zinc-900 dark:text-white">
                                                <div>{trainee.first_name} {trainee.last_name}</div>
                                                <div className="text-xs font-mono font-normal text-zinc-400">
                                                    جواز: {trainee.passport_number}
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-4 font-mono font-semibold text-brand-600 dark:text-brand-400">
                                                {trainee.registration_code}
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="text-xs px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-[#0F0B1A] font-medium">
                                                    {trainee.gender === 'MALE' ? 'ذكر' : 'أنثى'}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-300">
                                                {trainee.wilaya?.Wilayaa || '—'}
                                            </td>
                                            <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-300 max-w-[200px] truncate" title={trainee.etablissement?.NomAr || trainee.etablissement?.NomFr}>
                                                {trainee.etablissement?.NomAr || trainee.etablissement?.NomFr || '—'}
                                            </td>
                                            <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-300 max-w-[180px] truncate" title={trainee.specialty?.name_ar}>
                                                {trainee.specialty?.name_ar || '—'}
                                            </td>
                                            <td className="py-3.5 px-4">
                                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                                                    <ShieldCheck className="w-3 h-3" />
                                                    {trainee.status === 'CERTIFIED' ? 'معتمد' : trainee.status}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                                                {new Date(trainee.created_at).toLocaleDateString('ar-DZ')}
                                            </td>
                                            <td className="py-3.5 px-4 text-center" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <button
                                                        onClick={() => handleOpenDrawer(trainee)}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-bold transition-colors"
                                                    >
                                                        <Eye className="w-3.5 h-3.5" />
                                                        عرض الملف
                                                    </button>
                                                    <a
                                                        href={`/trainees/${trainee.id}/receipt`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-[#2D2247] text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                                                        title="طباعة وصل التسجيل"
                                                    >
                                                        <FileText className="w-4 h-4" />
                                                    </a>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Bar */}
                    {trainees.total > 0 && (
                        <div className="px-6 py-4 border-t border-zinc-200 dark:border-[#2D2247] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm bg-zinc-50 dark:bg-[#0F0B1A]">
                            <div className="text-zinc-500 dark:text-zinc-400 text-xs">
                                عرض من <span className="font-bold">{trainees.from}</span> إلى{' '}
                                <span className="font-bold">{trainees.to}</span> من أصل{' '}
                                <span className="font-bold">{trainees.total}</span> متربص مسجل
                            </div>

                            <div className="flex items-center gap-1">
                                {trainees.links.map((link, idx) => {
                                    if (link.label.includes('Previous') || link.label.includes('&laquo;')) {
                                        return (
                                            <button
                                                key={idx}
                                                disabled={!link.url}
                                                onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                                className="p-2 rounded-lg border border-zinc-300 dark:border-[#2D2247] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-200/50 dark:hover:bg-[#2D2247] text-zinc-700 dark:text-zinc-300"
                                                title="السابق"
                                            >
                                                <ChevronRight className="w-4 h-4" />
                                            </button>
                                        );
                                    }
                                    if (link.label.includes('Next') || link.label.includes('&raquo;')) {
                                        return (
                                            <button
                                                key={idx}
                                                disabled={!link.url}
                                                onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                                className="p-2 rounded-lg border border-zinc-300 dark:border-[#2D2247] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-200/50 dark:hover:bg-[#2D2247] text-zinc-700 dark:text-zinc-300"
                                                title="التالي"
                                            >
                                                <ChevronLeft className="w-4 h-4" />
                                            </button>
                                        );
                                    }
                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                                                link.active
                                                    ? 'bg-brand-600 text-white shadow-sm'
                                                    : 'border border-zinc-300 dark:border-[#2D2247] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/50 dark:hover:bg-[#2D2247]'
                                            }`}
                                        >
                                            {link.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Slide-over Drawer / Modal */}
            <TraineeDrawer
                trainee={selectedTrainee}
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
            />
        </AuthenticatedLayout>
    );
}
