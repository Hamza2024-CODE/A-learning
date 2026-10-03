import Dropdown from '@/Components/Dropdown';
import InstitutionalLogo from '@/Components/InstitutionalLogo';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState } from 'react';
import { User, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { PageProps } from '@/Types';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage<PageProps>().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-slate-100/70 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans">
            {/* Top Institutional Header */}
            <div className="bg-emerald-800 text-emerald-100 text-[11px] py-1 px-4 sm:px-6 lg:px-8 flex justify-between items-center border-b border-emerald-900/40">
                <span className="font-medium">الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين</span>
                <span className="hidden sm:inline-block font-semibold">بوابة المتابعة والتسيير الرسمية</span>
            </div>

            {/* Main Navbar */}
            <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40 shadow-xs">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between items-center">
                        <div className="flex items-center gap-8">
                            <Link href="/dashboard" className="shrink-0">
                                <InstitutionalLogo className="w-9 h-9" />
                            </Link>

                            <div className="hidden sm:flex items-center gap-2">
                                <NavLink
                                    href={route('dashboard')}
                                    active={route().current('dashboard')}
                                    className="gap-2 font-bold text-sm"
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    <span>لوحة القيادة</span>
                                </NavLink>
                            </div>
                        </div>

                        <div className="hidden sm:flex sm:items-center sm:gap-4">
                            <div className="relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button
                                            type="button"
                                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                                        >
                                            <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                                                <User className="w-3.5 h-3.5" />
                                            </div>
                                            <span>{user.name}</span>
                                            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                                        </button>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content align="left" contentClasses="py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg">
                                        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-700 text-xs">
                                            <p className="font-bold text-slate-800 dark:text-slate-100">{user.name}</p>
                                            <p className="text-slate-500 text-[11px] truncate">{user.email || user.username || 'مستخدم معتمد'}</p>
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
                                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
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
                    <div className="sm:hidden border-t border-slate-200 dark:border-slate-800 px-4 pt-2 pb-4 space-y-2 bg-white dark:bg-slate-900">
                        <ResponsiveNavLink href={route('dashboard')} active={route().current('dashboard')}>
                            لوحة القيادة
                        </ResponsiveNavLink>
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
                <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-4 shadow-2xs">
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

            <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-500">
                <span>جميع الحقوق محفوظة © {new Date().getFullYear()} وزارة التكوين والتعليم المهنيين — الجمهورية الجزائرية الديمقراطية الشعبية</span>
            </footer>
        </div>
    );
}
