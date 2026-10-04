import React, { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
import Badge from '@/Components/Badge';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { 
    Users, 
    ShieldCheck, 
    ShieldAlert, 
    Search, 
    Filter, 
    UserCheck, 
    UserX, 
    Building2, 
    MapPin, 
    Sparkles, 
    ArrowLeft,
    CheckCircle2,
    XCircle,
    User,
    Lock,
    UserPlus,
    X,
    Save,
    Eye,
    EyeOff,
    Check,
    AlertCircle,
    Loader2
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

interface UserItem {
    id: number;
    name: string;
    username: string;
    email: string;
    role: string;
    is_active: boolean;
    created_at: string;
    audit_logs_count?: number;
    wilaya?: {
        IDWilayaa: number;
        Wilayaa: string;
    };
    etablissement?: {
        IDetablissement: number;
        NomFr: string;
        NomAr: string;
    };
}

interface Props {
    users: PaginatedData<UserItem>;
    stats: {
        total: number;
        active: number;
        inactive: number;
        superadmins: number;
        ministry: number;
        directorate: number;
        institution: number;
        trainees: number;
    };
    filters: {
        search?: string;
        role?: string;
        status?: string;
        wilaya_id?: string;
    };
    wilayas: Array<{ IDWilayaa: number; Wilayaa: string }>;
}

export default function UsersIndex({ users, stats, filters, wilayas }: Props) {
    const { isFr, isRtl, l, t, locale } = useLanguage();
    const authUser = usePage<PageProps>().props.auth.user;

    const [search, setSearch] = useState(filters.search || '');
    const [role, setRole] = useState(filters.role || '');
    const [status, setStatus] = useState(filters.status || '');
    const [wilayaId, setWilayaId] = useState(filters.wilaya_id || '');

    // Add User Modal State
    const [isAddUserOpen, setIsAddUserOpen] = useState(false);
    const [addForm, setAddForm] = useState({
        name: '',
        username: '',
        email: '',
        password: '',
        role: 'INSTITUTION_ADMIN',
        wilaya_id: '',
        etablissement_id: '',
        is_active: true,
    });
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});
    const [saving, setSaving] = useState(false);
    const [institutions, setInstitutions] = useState<Array<{ IDetablissement: number; Nom: string }>>([]);
    const [loadingInstitutions, setLoadingInstitutions] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Fetch institutions dynamically when wilaya changes in Add User form
    useEffect(() => {
        if (!addForm.wilaya_id) {
            setInstitutions([]);
            setAddForm(prev => ({ ...prev, etablissement_id: '' }));
            return;
        }

        setLoadingInstitutions(true);
        fetch(`/api/wilayas/${addForm.wilaya_id}/etablissements`)
            .then(res => res.json())
            .then(data => {
                setInstitutions(data || []);
                setLoadingInstitutions(false);
            })
            .catch(() => {
                setInstitutions([]);
                setLoadingInstitutions(false);
            });
    }, [addForm.wilaya_id]);

    const handleFilter = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        router.get(
            route('admin.users.index'),
            { search, role, status, wilaya_id: wilayaId },
            { preserveState: true, replace: true }
        );
    };

    const handleReset = () => {
        setSearch('');
        setRole('');
        setStatus('');
        setWilayaId('');
        router.get(route('admin.users.index'));
    };

    const handleToggleStatus = (targetUser: UserItem) => {
        const actionText = targetUser.is_active ? 'تعطيل' : 'تفعيل';
        if (!confirm(`هل أنت متأكد من رغبتك في ${actionText} حساب المستخدم: ${targetUser.name}؟`)) {
            return;
        }

        router.patch(route('admin.users.toggle-status', targetUser.id), {}, {
            preserveScroll: true,
        });
    };

    const handleCreateUser = (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setFormErrors({});

        router.post(route('admin.users.store'), addForm, {
            preserveScroll: true,
            onSuccess: () => {
                setIsAddUserOpen(false);
                setAddForm({
                    name: '',
                    username: '',
                    email: '',
                    password: '',
                    role: 'INSTITUTION_ADMIN',
                    wilaya_id: '',
                    etablissement_id: '',
                    is_active: true,
                });
                setSaving(false);
            },
            onError: (errors) => {
                setFormErrors(errors);
                setSaving(false);
            },
        });
    };

    const roleLabels: Record<string, { label: string; color: 'brand' | 'blue' | 'purple' | 'amber' | 'emerald' | 'zinc' }> = {
        'SUPER_ADMIN': { label: 'مدير النظام العام', color: 'purple' },
        'MINISTRY_ADMIN': { label: 'مسؤول الوزارة', color: 'brand' },
        'DIRECTORATE_ADMIN': { label: 'مديرية التكوين (DFEP)', color: 'blue' },
        'INSTITUTION_ADMIN': { label: 'إدارة المعهد التكويني', color: 'amber' },
        'TRAINEE': { label: 'متربص نيجيري', color: 'emerald' },
    };

    return (
        <AuthenticatedLayout>
            <Head title="إدارة المستخدمين وحسابات النظام" />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Header Banner with Action Buttons */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/15 text-purple-200 mb-2 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>لوحة الرقابة والتحكم المركزي في صلاحيات الوصول</span>
                            </div>
                            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                                إدارة المستخدمين وتفعيل الحسابات
                            </h1>
                            <p className="text-xs sm:text-sm text-purple-200/80 max-w-2xl mt-1">
                                إدارة الحسابات الإدارية، إضافة مستخدمين جدد، ومراقبة الصلاحيات وتعطيل الحسابات غير المصرح لها فوراً.
                            </p>
                        </div>

                        {/* Primary Action Button */}
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => setIsAddUserOpen(true)}
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white rounded-2xl text-xs font-black shadow-lg shadow-purple-900/40 border border-white/20 transition-all hover:scale-102"
                            >
                                <UserPlus className="w-4 h-4" />
                                <span>{isFr ? "Nouvel Utilisateur" : "إضافة مستخدم جديد"}</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* 2. Real-time Metric Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-zinc-400">إجمالي الحسابات</p>
                            <p className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">{stats.total}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                            <Users className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">الحسابات النشطة</p>
                            <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-0.5">{stats.active}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                            <UserCheck className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-rose-500">الحسابات المعطلة</p>
                            <p className="text-xl font-black text-rose-600 mt-0.5">{stats.inactive}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
                            <UserX className="w-5 h-5" />
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs flex items-center justify-between">
                        <div>
                            <p className="text-[11px] font-bold text-zinc-400">حسابات المعاهد التكوينية</p>
                            <p className="text-xl font-black text-amber-600 mt-0.5">{stats.institution}</p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center">
                            <Building2 className="w-5 h-5" />
                        </div>
                    </div>
                </div>

                {/* 3. Filter Bar */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-4">
                    <form onSubmit={handleFilter} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                        <div className="sm:col-span-4 relative">
                            <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="بحث بالاسم، اسم المستخدم، البريد..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pr-10 pl-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            />
                        </div>

                        <div className="sm:col-span-3">
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            >
                                <option value="">كل الرتب والصلاحيات</option>
                                <option value="SUPER_ADMIN">مدير النظام العام</option>
                                <option value="MINISTRY_ADMIN">مسؤول الوزارة</option>
                                <option value="DIRECTORATE_ADMIN">مديرية التكوين (DFEP)</option>
                                <option value="INSTITUTION_ADMIN">إدارة المؤسسة التكوينية</option>
                                <option value="TRAINEE">متربص نيجيري</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            >
                                <option value="">كل الحالات</option>
                                <option value="active">نشط فقط</option>
                                <option value="inactive">معطل فقط</option>
                            </select>
                        </div>

                        <div className="sm:col-span-3 flex items-center gap-2">
                            <button
                                type="submit"
                                className="flex-1 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-xs transition"
                            >
                                تطبيق التصفية
                            </button>
                            {(search || role || status || wilayaId) && (
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="px-3 py-2 text-xs font-semibold text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                                >
                                    {isFr ? "Réinitialiser" : "إعادة ضبط"}
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* 4. Users Table */}
                <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-right text-xs">
                            <thead className="bg-zinc-50/80 dark:bg-white/5 text-zinc-500 font-bold border-b border-zinc-100 dark:border-white/10">
                                <tr>
                                    <th className="py-3.5 px-4">المستخدم</th>
                                    <th className="py-3.5 px-4">الصلاحية / الدور</th>
                                    <th className="py-3.5 px-4">النطاق الإداري / المعهد</th>
                                    <th className="py-3.5 px-4">حالة الحساب</th>
                                    <th className="py-3.5 px-4 text-center">الإجراءات والتحكم</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                                {users.data.length > 0 ? (
                                    users.data.map((u) => {
                                        const roleConfig = roleLabels[u.role] || { label: u.role, color: 'zinc' };
                                        const isSelf = authUser?.id === u.id;

                                        return (
                                            <tr key={u.id} className="hover:bg-zinc-50/50 dark:hover:bg-white/5 transition-colors">
                                                <td className="py-3.5 px-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                                                            {u.name ? u.name.charAt(0) : 'U'}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                                                                <span>{u.name}</span>
                                                                {isSelf && (
                                                                    <span className="text-[9px] bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300 px-1.5 py-0.2 rounded font-bold">
                                                                        أنت
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div className="text-[11px] text-zinc-400 font-mono">
                                                                @{u.username} • {u.email}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="py-3.5 px-4">
                                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                                        u.role === 'SUPER_ADMIN' ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300' :
                                                        u.role === 'MINISTRY_ADMIN' ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300' :
                                                        u.role === 'DIRECTORATE_ADMIN' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300' :
                                                        u.role === 'INSTITUTION_ADMIN' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300' :
                                                        'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                                                    }`}>
                                                        {roleConfig.label}
                                                    </span>
                                                </td>

                                                <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-300">
                                                    {u.etablissement ? (
                                                        <div className="truncate max-w-xs font-medium">
                                                            {u.etablissement.NomAr || u.etablissement.NomFr}
                                                        </div>
                                                    ) : u.wilaya ? (
                                                        <span>ولاية {u.wilaya.Wilayaa}</span>
                                                    ) : (
                                                        <span className="text-zinc-400">إشراف وطني مركزي</span>
                                                    )}
                                                </td>

                                                <td className="py-3.5 px-4">
                                                    {u.is_active ? (
                                                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800/40">
                                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                                            <span>نشط</span>
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 rounded-full border border-rose-200 dark:border-rose-800/40">
                                                            <XCircle className="w-3.5 h-3.5 text-rose-500" />
                                                            <span>{isFr ? "Désactivé" : "معطل"}</span>
                                                        </span>
                                                    )}
                                                </td>

                                                <td className="py-3.5 px-4 text-center">
                                                    {isSelf ? (
                                                        <span className="text-[10px] text-zinc-400 italic">
                                                            حسابك الحالي
                                                        </span>
                                                    ) : (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleToggleStatus(u)}
                                                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition shadow-xs ${
                                                                u.is_active
                                                                    ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:hover:bg-rose-950/70 dark:text-rose-300 border border-rose-200 dark:border-rose-800/40'
                                                                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40'
                                                            }`}
                                                            title={u.is_active ? 'تعطيل الحساب ومنع تسجيل الدخول' : 'تفعيل الحساب والسماح بالدخول'}
                                                        >
                                                            {u.is_active ? (
                                                                <>
                                                                    <UserX className="w-3.5 h-3.5" />
                                                                    <span>{isFr ? "Désactiver le Compte" : "تعطيل الحساب"}</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <UserCheck className="w-3.5 h-3.5" />
                                                                    <span>{isFr ? "Activer le Compte" : "تفعيل الحساب"}</span>
                                                                </>
                                                            )}
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="py-12 text-center text-zinc-400 text-xs">
                                            لا توجد حسابات تطابق معايير البحث المحددة.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {users.links && users.links.length > 3 && (
                        <div className="p-4 border-t border-zinc-100 dark:border-white/5 flex items-center justify-between text-xs">
                            <span className="text-zinc-500">
                                عرض {users.from || 0} إلى {users.to || 0} من أصل {users.total} مستخدم
                            </span>
                            <div className="flex items-center gap-1">
                                {users.links.map((link, idx) => (
                                    <Link
                                        key={idx}
                                        href={link.url || '#'}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        className={`px-3 py-1.5 rounded-lg font-bold transition ${
                                            link.active
                                                ? 'bg-brand-600 text-white shadow-xs'
                                                : link.url
                                                ? 'hover:bg-zinc-100 dark:hover:bg-white/5 text-zinc-600 dark:text-zinc-300'
                                                : 'text-zinc-300 dark:text-zinc-600 pointer-events-none'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

            </div>

            {/* Modal: إضافة مستخدم جديد (Add User Modal) */}
            {isAddUserOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
                    <div 
                        className="bg-white dark:bg-[#171226] rounded-3xl shadow-2xl border border-zinc-200 dark:border-white/10 w-full max-w-xl p-6 sm:p-7 space-y-5 animate-scale-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/5">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                                    <UserPlus className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-zinc-900 dark:text-white">
                                        إضافة مستخدم جديد للنظام
                                    </h3>
                                    <p className="text-[11px] text-zinc-400">إنشاء حساب إداري وتعيين الرتبة والصلاحيات المعتمدة</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsAddUserOpen(false)}
                                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        الاسم واللقب الكامل <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="مثال: أحمد بوعلام"
                                        value={addForm.name}
                                        onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                    {formErrors.name && <p className="text-[10px] text-rose-500 mt-1">{formErrors.name}</p>}
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        اسم المستخدم للدخول <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="مثال: admin_wilaya_16"
                                        value={addForm.username}
                                        onChange={(e) => setAddForm({ ...addForm, username: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                    {formErrors.username && <p className="text-[10px] text-rose-500 mt-1">{formErrors.username}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        {isFr ? "Adresse Email" : "البريد الإلكتروني"} <span className="text-rose-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="user@mfep.gov.dz"
                                        value={addForm.email}
                                        onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
                                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                    />
                                    {formErrors.email && <p className="text-[10px] text-rose-500 mt-1">{formErrors.email}</p>}
                                </div>

                                <div>
                                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                        كلمة المرور الأولية <span className="text-rose-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            required
                                            minLength={8}
                                            placeholder="8 أحرف على الأقل"
                                            value={addForm.password}
                                            onChange={(e) => setAddForm({ ...addForm, password: e.target.value })}
                                            className="w-full pr-3 pl-8 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white font-mono focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                                        >
                                            {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                        </button>
                                    </div>
                                    {formErrors.password && <p className="text-[10px] text-rose-500 mt-1">{formErrors.password}</p>}
                                </div>
                            </div>

                            <div>
                                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                    الرتبة والصلاحية <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    value={addForm.role}
                                    onChange={(e) => setAddForm({ ...addForm, role: e.target.value })}
                                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-bold"
                                >
                                    <option value="INSTITUTION_ADMIN">إدارة المؤسسة التكوينية (معهد / مركز)</option>
                                    <option value="DIRECTORATE_ADMIN">مديرية التكوين والتعليم المهنيين (DFEP)</option>
                                    <option value="MINISTRY_ADMIN">مسؤول الإدارة المركزية بالوزارة</option>
                                    <option value="SUPER_ADMIN">مدير النظام العام (Super Admin)</option>
                                    <option value="TRAINEE">متربص دولي</option>
                                </select>
                            </div>

                            {/* Wilaya & Institution selectors (Shown when relevant) */}
                            {(addForm.role === 'DIRECTORATE_ADMIN' || addForm.role === 'INSTITUTION_ADMIN') && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                    <div>
                                        <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                            الولاية التابع لها <span className="text-rose-500">*</span>
                                        </label>
                                        <select
                                            required
                                            value={addForm.wilaya_id}
                                            onChange={(e) => setAddForm({ ...addForm, wilaya_id: e.target.value })}
                                            className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                                        >
                                            <option value="">اختر الولاية...</option>
                                            {wilayas.map((w) => (
                                                <option key={w.IDWilayaa} value={w.IDWilayaa}>
                                                    {w.IDWilayaa} - {w.Wilayaa}
                                                </option>
                                            ))}
                                        </select>
                                        {formErrors.wilaya_id && <p className="text-[10px] text-rose-500 mt-1">{formErrors.wilaya_id}</p>}
                                    </div>

                                    {addForm.role === 'INSTITUTION_ADMIN' && (
                                        <div>
                                            <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                                                {isFr ? "Établissement de Formation" : "المؤسسة التكوينية"} <span className="text-rose-500">*</span>
                                            </label>
                                            <select
                                                required
                                                disabled={!addForm.wilaya_id || loadingInstitutions}
                                                value={addForm.etablissement_id}
                                                onChange={(e) => setAddForm({ ...addForm, etablissement_id: e.target.value })}
                                                className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500 disabled:opacity-50"
                                            >
                                                <option value="">
                                                    {loadingInstitutions ? 'جاري تحميل المؤسسات...' : !addForm.wilaya_id ? 'اختر الولاية أولاً' : 'اختر المؤسسة...'}
                                                </option>
                                                {institutions.map((ets) => (
                                                    <option key={ets.IDetablissement} value={ets.IDetablissement}>
                                                        {ets.Nom}
                                                    </option>
                                                ))}
                                            </select>
                                            {formErrors.etablissement_id && <p className="text-[10px] text-rose-500 mt-1">{formErrors.etablissement_id}</p>}
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="pt-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={addForm.is_active}
                                        onChange={(e) => setAddForm({ ...addForm, is_active: e.target.checked })}
                                        className="rounded text-brand-600 focus:ring-brand-500"
                                    />
                                    <span className="font-bold text-zinc-700 dark:text-zinc-300">
                                        تفعيل الحساب فوراً والسماح للمستخدم بالولوج للمنظومة
                                    </span>
                                </label>
                            </div>

                            <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-100 dark:border-white/5">
                                <button
                                    type="button"
                                    onClick={() => setIsAddUserOpen(false)}
                                    className="px-4 py-2 rounded-xl border border-zinc-300 dark:border-white/10 font-bold text-zinc-700 dark:text-zinc-300"
                                >
                                    {isFr ? "Annuler" : "إلغاء"}
                                </button>
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center gap-1.5 px-6 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-black shadow-md transition disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                    <span>{saving ? 'جاري الإنشاء...' : 'إنشاء وحفظ الحساب'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
