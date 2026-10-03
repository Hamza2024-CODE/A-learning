import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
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
    Lock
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
    const authUser = usePage<PageProps>().props.auth.user;
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [selectedRole, setSelectedRole] = useState(filters.role || '');
    const [selectedStatus, setSelectedStatus] = useState(filters.status || '');

    const roleLabels: Record<string, string> = {
        'SUPER_ADMIN': 'مدير النظام العام',
        'MINISTRY_ADMIN': 'مسؤول الإدارة المركزية',
        'DIRECTORATE_ADMIN': 'مديرية التكوين المهني',
        'INSTITUTION_ADMIN': 'إدارة المعهد التكويني',
        'TRAINEE': 'متربص دولة النيجر',
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get('/admin/users', {
            search: searchTerm,
            role: selectedRole,
            status: selectedStatus,
        }, { preserveState: true, preserveScroll: true });
    };

    const handleToggleStatus = (user: UserItem) => {
        if (user.id === authUser.id) {
            alert('لا يمكنك تعطيل حسابك الشخصي النشط حالياً.');
            return;
        }

        const actionText = user.is_active ? 'تعطيل' : 'تفعيل';
        if (confirm(`هل أنت متأكد من رغبتك في ${actionText} حساب المستخدم: ${user.name}؟`)) {
            router.patch(`/admin/users/${user.id}/toggle-status`, {}, {
                preserveScroll: true,
            });
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="إدارة المستخدمين والصلاحيات — لوحة المشرف" />

            <div className="space-y-6">
                
                {/* 1. Top Disera Royal Purple Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-2xl text-right">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-3 backdrop-blur-md">
                                <Sparkles className="w-3.5 h-3.5 text-brand-300" />
                                <span>إدارة الحسابات السيادية والصلاحيات</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
                                إدارة وتفعيل حسابات مستخدمي المنظومة
                            </h1>
                            <p className="mt-2 text-xs sm:text-sm text-purple-100/90 leading-relaxed font-normal">
                                تحكم مركزي كامل في حسابات مديري الولايات، مسؤولي المعاهد، وحسابات المتربصين مع إمكانية التفعيل والتعطيل الفوري.
                            </p>
                        </div>
                    </div>
                </div>

                {/* 2. Disera Metric Stat Cards (Real DB Numbers) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">إجمالي المستخدمين</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Users className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">{stats.total}</p>
                        <span className="text-[10px] text-zinc-400 block mt-1">حساب مسجل بالمنظومة</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">الحسابات النشطة</span>
                            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-2 font-mono">{stats.active}</p>
                        <span className="text-[10px] text-zinc-400 block mt-1">حساب مفعل حالياً</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">الحسابات المعطلة</span>
                            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                                <XCircle className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400 mt-2 font-mono">{stats.inactive}</p>
                        <span className="text-[10px] text-zinc-400 block mt-1">حساب موقوف عن الدخول</span>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                        <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400">مديريات ومعاهد</span>
                            <div className="p-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300">
                                <Building2 className="w-4 h-4" />
                            </div>
                        </div>
                        <p className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-white mt-2 font-mono">{stats.directorate + stats.institution}</p>
                        <span className="text-[10px] text-zinc-400 block mt-1">مسؤول جهوي ومؤسساتي</span>
                    </div>
                </div>

                {/* 3. Search & Filter Bar */}
                <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div className="sm:col-span-5 relative">
                            <input
                                type="text"
                                placeholder="بحث بالاسم، اسم المستخدم أو البريد..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full ps-9 pe-3 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            />
                            <Search className="w-4 h-4 text-zinc-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>

                        <div className="sm:col-span-3">
                            <select
                                value={selectedRole}
                                onChange={(e) => setSelectedRole(e.target.value)}
                                className="w-full py-2.5 px-3 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            >
                                <option value="">كافة الأدوار</option>
                                <option value="SUPER_ADMIN">مدير النظام العام (Super Admin)</option>
                                <option value="MINISTRY_ADMIN">مسؤول الإدارة المركزية</option>
                                <option value="DIRECTORATE_ADMIN">مديرية التكوين المهني (DFEP)</option>
                                <option value="INSTITUTION_ADMIN">إدارة المؤسسة التكوينية</option>
                                <option value="TRAINEE">متربص دولة النيجر</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <select
                                value={selectedStatus}
                                onChange={(e) => setSelectedStatus(e.target.value)}
                                className="w-full py-2.5 px-3 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            >
                                <option value="">كافة الحالات</option>
                                <option value="active">نشط فقط</option>
                                <option value="inactive">معطل فقط</option>
                            </select>
                        </div>

                        <div className="sm:col-span-2">
                            <button
                                type="submit"
                                className="w-full py-2.5 px-4 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition shadow-xs"
                            >
                                تصفية النتائج
                            </button>
                        </div>
                    </form>
                </div>

                {/* 4. Users Table */}
                <div className="rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-right text-xs">
                            <thead className="bg-zinc-50 dark:bg-white/[0.02] text-zinc-600 dark:text-zinc-400 font-bold border-b border-zinc-100 dark:border-white/5">
                                <tr>
                                    <th className="py-3.5 px-4">المستخدم</th>
                                    <th className="py-3.5 px-4">اسم الدخول (Username)</th>
                                    <th className="py-3.5 px-4">الدور والصلاحية</th>
                                    <th className="py-3.5 px-4">النطاق والتبعية</th>
                                    <th className="py-3.5 px-4">الحالة</th>
                                    <th className="py-3.5 px-4 text-center">التحكم في الحساب</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100 dark:divide-white/5">
                                {users.data.map((u) => {
                                    const isSelf = u.id === authUser.id;
                                    return (
                                        <tr key={u.id} className="hover:bg-purple-50/40 dark:hover:bg-white/[0.02] transition">
                                            <td className="py-3.5 px-4">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-black text-xs flex items-center justify-center shrink-0">
                                                        {u.name ? u.name.charAt(0) : 'U'}
                                                    </div>
                                                    <div>
                                                        <p className="font-black text-zinc-900 dark:text-white">
                                                            {u.name}
                                                            {isSelf && (
                                                                <span className="ms-1.5 text-[10px] bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full font-bold">
                                                                    أنت
                                                                </span>
                                                            )}
                                                        </p>
                                                        <span className="text-[10px] text-zinc-400 font-mono">{u.email}</span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-3.5 px-4 font-mono font-bold text-zinc-800 dark:text-zinc-200">
                                                {u.username}
                                            </td>

                                            <td className="py-3.5 px-4">
                                                <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                                                    {roleLabels[u.role] || u.role}
                                                </span>
                                            </td>

                                            <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-400">
                                                {u.wilaya && (
                                                    <span className="flex items-center gap-1 font-medium">
                                                        <MapPin className="w-3.5 h-3.5 text-brand-600" />
                                                        <span>ولاية {u.wilaya.Wilayaa}</span>
                                                    </span>
                                                )}
                                                {u.etablissement && (
                                                    <span className="flex items-center gap-1 text-[11px] text-zinc-400 truncate max-w-xs mt-0.5">
                                                        <Building2 className="w-3.5 h-3.5" />
                                                        <span className="truncate">{u.etablissement.NomAr || u.etablissement.NomFr}</span>
                                                    </span>
                                                )}
                                                {!u.wilaya && !u.etablissement && (
                                                    <span className="text-zinc-400">نطاق مركزي وطني</span>
                                                )}
                                            </td>

                                            <td className="py-3.5 px-4">
                                                {u.is_active ? (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full">
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                        <span>حساب نشط</span>
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 px-2.5 py-1 rounded-full">
                                                        <XCircle className="w-3.5 h-3.5" />
                                                        <span>معطل</span>
                                                    </span>
                                                )}
                                            </td>

                                            <td className="py-3.5 px-4 text-center">
                                                {isSelf ? (
                                                    <span className="text-[10px] text-zinc-400">لا يمكن تعديل الحساب الحالي</span>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleToggleStatus(u)}
                                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition shadow-xs ${
                                                            u.is_active
                                                                ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900/40'
                                                                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/40'
                                                        }`}
                                                    >
                                                        {u.is_active ? (
                                                            <>
                                                                <UserX className="w-3.5 h-3.5" />
                                                                <span>تعطيل الحساب</span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <UserCheck className="w-3.5 h-3.5" />
                                                                <span>تفعيل الحساب</span>
                                                            </>
                                                        )}
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* 5. Pagination */}
                {users.links.length > 3 && (
                    <div className="flex items-center justify-center gap-1.5 pt-4">
                        {users.links.map((link, idx) => (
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

            </div>
        </AuthenticatedLayout>
    );
}
