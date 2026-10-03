import { PropsWithChildren, ReactNode, useState } from 'react';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import InstitutionalLogo from '@/Components/InstitutionalLogo';
import { Link, usePage } from '@inertiajs/react';
import { PageProps } from '@/Types';
import { LayoutDashboard, LogOut, User, ChevronDown, Users, UserPlus, GraduationCap, BarChart3 } from 'lucide-react';

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage<PageProps>().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    const isTrainee = user.role === 'TRAINEE';
    const canCreateTrainee = user.role ? ['SUPER_ADMIN', 'MINISTRY_ADMIN', 'INSTITUTION_ADMIN'].includes(user.role) : false;

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0F0B1A] text-zinc-900 dark:text-[#F8FAFC] flex flex-col font-sans" dir="rtl">
            {/* Top Official Banner */}
            <div className="bg-brand-900 text-brand-100 text-[11px] py-1.5 px-4 text-center border-b border-brand-800 flex items-center justify-between">
                <span>الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين</span>
                <span className="hidden sm:inline-block font-semibold">بوابة المتابعة والتسيير الرسمية لمتربصي دولة النيجر</span>
            </div>

            {/* Main Navbar */}
            <nav className="bg-white dark:bg-[#171226] border-b border-zinc-200 dark:border-[#2D2247] sticky top-0 z-40 shadow-xs">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between items-center">
                        <div className="flex items-center gap-6">
                            <Link href="/dashboard" className="shrink-0 flex items-center gap-2">
                                <InstitutionalLogo className="w-9 h-9" />
                                <span className="font-bold text-sm tracking-tight text-brand-700 dark:text-brand-300 hidden md:inline">
                                    منصة التكوين المهني
                                </span>
                            </Link>

                            <div className="hidden sm:flex items-center gap-3">
                                <NavLink
                                    href={route('dashboard')}
                                    active={route().current('dashboard') || route().current('admin.dashboard') || route().current('ministry.dashboard') || route().current('directorate.dashboard') || route().current('institution.dashboard') || route().current('trainee.dashboard')}
                                    className="gap-2 font-bold text-sm"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>لوحة القيادة</span>
                                </NavLink>

                                {!isTrainee && (
                                    <NavLink
                                        href={route('trainees.index')}
                                        active={route().current('trainees.index')}
                                        className="gap-2 font-bold text-sm"
                                    >
                                        <Users className="w-4 h-4" />
                                        <span>سجل المتربصين</span>
                                    </NavLink>
                                )}

                                {canCreateTrainee && (
                                    <NavLink
                                        href={route('trainees.create')}
                                        active={route().current('trainees.create')}
                                        className="gap-2 font-bold text-sm"
                                    >
                                        <UserPlus className="w-4 h-4" />
                                        <span>تسجيل متربص</span>
                                    </NavLink>
                                )}

                                <NavLink
                                    href={route('exams.index')}
                                    active={route().current('exams.*')}
                                    className="gap-2 font-bold text-sm"
                                >
                                    <GraduationCap className="w-4 h-4" />
                                    <span>الامتحانات والتقييم</span>
                                </NavLink>

                                {!isTrainee && (
                                    <NavLink
                                        href={route('analytics.index')}
                                        active={route().current('analytics.index')}
                                        className="gap-2 font-bold text-sm"
                                    >
                                        <BarChart3 className="w-4 h-4" />
                                        <span>المؤشرات والتقارير</span>
                                    </NavLink>
                                )}
                            </div>
                        </div>

                        <div className="hidden sm:flex sm:items-center sm:gap-4">
                            <div className="relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-[#2D2247] bg-zinc-50 dark:bg-[#0F0B1A] px-3.5 py-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-[#1E1733] transition"
                                        >
                                            <div className="w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs">
                                                <User className="w-3.5 h-3.5" />
                                            </div>
                                            <span>{user.name}</span>
                                            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                                        </button>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content align="left" contentClasses="py-1 bg-white dark:bg-[#171226] border border-zinc-200 dark:border-[#2D2247] rounded-xl shadow-lg">
                                        <div className="px-4 py-2 border-b border-zinc-100 dark:border-[#2D2247] text-xs">
                                            <p className="font-bold text-zinc-800 dark:text-zinc-100">{user.name}</p>
                                            <p className="text-zinc-500 dark:text-zinc-400 text-[11px] truncate">{user.email || user.username || 'مستخدم معتمد'}</p>
                                        </div>

                                        <Dropdown.Link
                                            href={route('profile.edit')}
                                            className="flex items-center gap-2 text-xs"
                                        >
                                            <User className="w-3.5 h-3.5" />
                                            <span>الملف الشخصي</span>
                                        </Dropdown.Link>

                                        <Dropdown.Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                        >
                                            <LogOut className="w-3.5 h-3.5" />
                                            <span>تسجيل الخروج</span>
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        {/* Mobile hamburger */}
                        <div className="flex items-center sm:hidden">
                            <button
                                onClick={() => setShowingNavigationDropdown((prev) => !prev)}
                                className="p-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-[#171226] focus:outline-none"
                            >
                                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                    <path
                                        className={!showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={showingNavigationDropdown ? 'inline-flex' : 'hidden'}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {showingNavigationDropdown && (
                    <div className="sm:hidden border-t border-zinc-200 dark:border-[#2D2247] px-4 pt-2 pb-4 space-y-2 bg-white dark:bg-[#171226]">
                        <ResponsiveNavLink href={route('dashboard')} active={route().current('dashboard')}>
                            لوحة القيادة
                        </ResponsiveNavLink>
                        {!isTrainee && (
                            <ResponsiveNavLink href={route('trainees.index')} active={route().current('trainees.index')}>
                                سجل المتربصين
                            </ResponsiveNavLink>
                        )}
                        {canCreateTrainee && (
                            <ResponsiveNavLink href={route('trainees.create')} active={route().current('trainees.create')}>
                                تسجيل متربص
                            </ResponsiveNavLink>
                        )}
                        <ResponsiveNavLink href={route('exams.index')} active={route().current('exams.*')}>
                            الامتحانات والتقييم
                        </ResponsiveNavLink>
                        {!isTrainee && (
                            <ResponsiveNavLink href={route('analytics.index')} active={route().current('analytics.index')}>
                                المؤشرات والتقارير
                            </ResponsiveNavLink>
                        )}
                        <ResponsiveNavLink href={route('profile.edit')}>
                            الملف الشخصي
                        </ResponsiveNavLink>
                        <ResponsiveNavLink method="post" href={route('logout')} as="button">
                            تسجيل الخروج
                        </ResponsiveNavLink>
                    </div>
                )}
            </nav>

            {header && (
                <header className="bg-white dark:bg-[#171226] border-b border-zinc-200 dark:border-[#2D2247] py-4 shadow-2xs">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main className="flex-1 py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>

            <footer className="bg-white dark:bg-[#171226] border-t border-zinc-200 dark:border-[#2D2247] py-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
                <span>جميع الحقوق محفوظة © {new Date().getFullYear()} وزارة التكوين والتعليم المهنيين — الجمهورية الجزائرية الديمقراطية الشعبية</span>
            </footer>
        </div>
    );
}
