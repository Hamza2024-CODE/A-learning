import { PropsWithChildren, ReactNode, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { 
    LayoutDashboard, 
    LogOut, 
    User, 
    Users, 
    UserPlus, 
    GraduationCap, 
    BarChart3, 
    Menu, 
    X, 
    Shield, 
    ChevronLeft,
    Clock,
    Search
} from 'lucide-react';

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage<PageProps>().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isTrainee = user.role === 'TRAINEE';
    const canCreateTrainee = user.role ? ['SUPER_ADMIN', 'MINISTRY_ADMIN', 'INSTITUTION_ADMIN'].includes(user.role) : false;
    const isSuperAdmin = user.role === 'SUPER_ADMIN';

    // Role display in Arabic
    const roleLabels: Record<string, string> = {
        'SUPER_ADMIN': 'مدير النظام العام',
        'MINISTRY_ADMIN': 'مسؤول الإدارة المركزية',
        'DIRECTORATE_ADMIN': 'مديرية التكوين المهني',
        'INSTITUTION_ADMIN': 'إدارة المعهد التكويني',
        'TRAINEE': 'متربص دولة النيجر',
    };

    const navItems = [
        {
            name: 'لوحة القيادة',
            href: route('dashboard'),
            icon: LayoutDashboard,
            active: route().current('dashboard') || route().current('*.dashboard'),
            show: true,
        },
        {
            name: 'سجل المتربصين',
            href: route('trainees.index'),
            icon: Users,
            active: route().current('trainees.index'),
            show: !isTrainee,
        },
        {
            name: 'تسجيل متربص جديد',
            href: route('trainees.create'),
            icon: UserPlus,
            active: route().current('trainees.create'),
            show: canCreateTrainee,
        },
        {
            name: 'الامتحانات والتقييم',
            href: route('exams.index'),
            icon: GraduationCap,
            active: route().current('exams.*'),
            show: true,
        },
        {
            name: 'المؤشرات والتقارير',
            href: route('analytics.index'),
            icon: BarChart3,
            active: route().current('analytics.index'),
            show: !isTrainee,
        },
        {
            name: 'الملف الشخصي',
            href: route('profile.edit'),
            icon: User,
            active: route().current('profile.edit'),
            show: true,
        },
    ];

    return (
        <div className="min-h-screen bg-slate-100/70 dark:bg-[#0A0713] text-zinc-900 dark:text-zinc-100 flex font-sans selection:bg-brand-500 selection:text-white" dir="rtl">
            
            {/* Desktop Persistent Disera-Style Sidebar */}
            <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 right-0 z-40 bg-white dark:bg-[#120E22] border-l border-zinc-200/80 dark:border-white/10 shadow-sm justify-between transition-all">
                
                {/* Sidebar Top: Logo & Platform Identity */}
                <div className="p-6">
                    <Link href="/" className="flex items-center gap-3 group focus:outline-hidden">
                        <div className="p-1.5 rounded-2xl bg-white shadow-xs border border-zinc-200/80 dark:border-white/20 shrink-0">
                            <img 
                                src="/images/ministry-logo.png" 
                                alt="شعار الوزارة" 
                                className="h-9 w-auto object-contain"
                            />
                        </div>
                        <div className="min-w-0">
                            <h2 className="font-black text-sm text-zinc-900 dark:text-white tracking-tight truncate">
                                منصة التكوين المهني
                            </h2>
                            <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 block tracking-wider uppercase">
                                جمهورية النيجر — الجزائر
                            </span>
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    <nav className="mt-8 space-y-1.5">
                        {navItems.filter(item => item.show).map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-200 group ${
                                        item.active
                                            ? 'bg-purple-100/90 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 shadow-xs border border-purple-200/60 dark:border-purple-800/40'
                                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <Icon className={`w-4 h-4 transition-colors ${
                                            item.active ? 'text-brand-600 dark:text-brand-400' : 'text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-200'
                                        }`} />
                                        <span>{item.name}</span>
                                    </div>
                                    {item.active && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600 dark:bg-brand-400" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Sidebar Bottom: User Profile Capsule (Disera style) */}
                <div className="p-4 border-t border-zinc-100 dark:border-white/10 m-2 rounded-2xl bg-zinc-50 dark:bg-[#171226]/80 border border-zinc-200/60">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-500 text-white font-black text-xs flex items-center justify-center shadow-xs shrink-0">
                                {user.name ? user.name.charAt(0) : 'U'}
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                                    {user.name}
                                </p>
                                <span className="text-[10px] text-brand-600 dark:text-brand-400 font-medium block truncate">
                                    {(user.role && roleLabels[user.role]) || user.role || ""}
                                </span>
                            </div>
                        </div>

                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            title="تسجيل الخروج"
                            className="p-1.5 rounded-xl text-zinc-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition shrink-0"
                        >
                            <LogOut className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Mobile Header Bar & Off-canvas Drawer */}
            <div className="md:hidden fixed top-0 inset-x-0 z-50 bg-white/95 dark:bg-[#120E22]/95 backdrop-blur-xl border-b border-zinc-200 dark:border-white/10 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        aria-label="القائمة الجانبية"
                        className="p-2 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200"
                    >
                        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>

                    <span className="font-bold text-xs text-zinc-800 dark:text-zinc-200">
                        {(user.role && roleLabels[user.role]) || 'لوحة القيادة'}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-brand-600 text-white font-bold text-xs flex items-center justify-center">
                        {user.name ? user.name.charAt(0) : 'U'}
                    </div>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="p-1.5 rounded-lg text-rose-500"
                    >
                        <LogOut className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            {/* Mobile Drawer Overlay */}
            {sidebarOpen && (
                <div 
                    className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity"
                    onClick={() => setSidebarOpen(false)}
                >
                    <div 
                        className="w-72 max-w-[80vw] bg-white dark:bg-[#120E22] h-full shadow-2xl p-6 flex flex-col justify-between"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div>
                            <div className="flex items-center gap-3 pb-6 border-b border-zinc-100 dark:border-white/10">
                                <img src="/images/ministry-logo.png" alt="الوزارة" className="h-8 w-auto" />
                                <div>
                                    <h3 className="font-bold text-xs">منصة التكوين المهني</h3>
                                    <p className="text-[10px] text-zinc-400">متابعة متربصي النيجر</p>
                                </div>
                            </div>

                            <nav className="mt-6 space-y-2">
                                {navItems.filter(item => item.show).map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold ${
                                                item.active
                                                    ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300'
                                                    : 'text-zinc-600 dark:text-zinc-400'
                                            }`}
                                        >
                                            <Icon className="w-4 h-4" />
                                            <span>{item.name}</span>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        <div className="pt-4 border-t border-zinc-100 dark:border-white/10">
                            <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{user.name}</p>
                            <p className="text-[11px] text-zinc-400">{(user.role && roleLabels[user.role]) || user.role || ""}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content Workspace (Disera Style) */}
            <div className="flex-1 md:mr-64 flex flex-col min-w-0 transition-all pt-14 md:pt-0">
                <main className="flex-1 p-4 sm:p-7 max-w-7xl w-full mx-auto space-y-6">
                    {children}
                </main>

                {/* Sub-footer */}
                <footer className="py-4 text-center text-[11px] text-zinc-400 dark:text-zinc-500 border-t border-zinc-200/60 dark:border-white/5">
                    الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين © {new Date().getFullYear()}
                </footer>
            </div>
        </div>
    );
}
