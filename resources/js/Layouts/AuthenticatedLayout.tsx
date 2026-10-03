import { PropsWithChildren, ReactNode, useState, useEffect } from 'react';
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
    ChevronLeft,
    Clock,
    Sparkles,
    Shield,
    Download
} from 'lucide-react';

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage<PageProps>().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [installPrompt, setInstallPrompt] = useState<any>(null);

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
            name: 'إدارة المستخدمين',
            href: route('admin.users.index'),
            icon: Shield,
            active: route().current('admin.users.*'),
            show: isSuperAdmin,
        },
        {
            name: 'الملف الشخصي',
            href: route('profile.edit'),
            icon: User,
            active: route().current('profile.edit'),
            show: true,
        },
    ];

    // Scroll reveal observer & PWA Install Listener
    useEffect(() => {
        const handleScroll = () => {
            const reveals = document.querySelectorAll('.scroll-reveal');
            reveals.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top <= window.innerHeight * 0.88) {
                    el.classList.add('is-revealed');
                }
            });
        };

        const handleBeforeInstall = (e: any) => {
            e.preventDefault();
            setInstallPrompt(e);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('beforeinstallprompt', handleBeforeInstall);
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!installPrompt) return;
        installPrompt.prompt();
        const { outcome } = await installPrompt.userChoice;
        if (outcome === 'accepted') {
            setInstallPrompt(null);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100/80 dark:bg-[#0A0713] text-zinc-900 dark:text-zinc-100 flex flex-col md:flex-row font-sans selection:bg-brand-500 selection:text-white" dir="rtl">
            
            {/* Desktop Persistent Disera-Style Sidebar */}
            <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 right-0 z-40 bg-white dark:bg-[#120E22] border-l border-zinc-200/80 dark:border-white/10 shadow-xs justify-between transition-all">
                
                {/* Sidebar Top: Ministry Logo (ministry-logo-trimmed.png) */}
                <div className="p-4 sm:p-5">
                    <Link href="/" className="block pb-4 border-b border-zinc-100 dark:border-white/5 focus:outline-hidden group">
                        <div className="p-2.5 rounded-2xl bg-white dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 shadow-xs flex items-center justify-center transition-all group-hover:border-purple-300">
                            <img 
                                src="/images/ministry-logo-trimmed.png" 
                                alt="الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين" 
                                className="w-full h-auto max-h-12 object-contain group-hover:scale-102 transition-transform duration-200"
                            />
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    <nav className="mt-5 space-y-1">
                        {navItems.filter(item => item.show).map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 group ${
                                        item.active
                                            ? 'bg-purple-100/90 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 shadow-xs border border-purple-200/60 dark:border-purple-800/40'
                                            : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                                    }`}
                                >
                                    <div className="flex items-center gap-2.5">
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

                        {/* PWA Install Button if available */}
                        {installPrompt && (
                            <button
                                type="button"
                                onClick={handleInstallClick}
                                className="w-full mt-3 flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-md hover:scale-102 active:scale-98 transition"
                            >
                                <div className="flex items-center gap-2">
                                    <Download className="w-4 h-4" />
                                    <span>تثبيت تطبيق المنظومة</span>
                                </div>
                                <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded">PWA</span>
                            </button>
                        )}
                    </nav>
                </div>

                {/* Sidebar Bottom: User Profile Capsule */}
                <div className="p-3 border-t border-zinc-100 dark:border-white/10 m-3 rounded-2xl bg-zinc-50/80 dark:bg-[#171226]/80 border border-zinc-200/60">
                    <div className="flex items-center justify-between gap-2.5">
                        <Link href={route('profile.edit')} className="flex items-center gap-2.5 min-w-0 flex-1 hover:opacity-80 transition">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 text-white font-black text-xs flex items-center justify-center shadow-xs shrink-0 overflow-hidden">
                                {user.avatar_url ? (
                                    <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
                                ) : (
                                    <span>{user.name ? user.name.charAt(0) : 'U'}</span>
                                )}
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                                    {user.name}
                                </p>
                                <span className="text-[10px] text-brand-600 dark:text-brand-400 font-medium block truncate">
                                    {(user.role && roleLabels[user.role]) || user.role || 'مستخدم'}
                                </span>
                            </div>
                        </Link>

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

            {/* Mobile Header Bar */}
            <header className="md:hidden fixed top-0 inset-x-0 z-50 bg-white/95 dark:bg-[#120E22]/95 backdrop-blur-xl border-b border-zinc-200 dark:border-white/10 px-4 py-2.5 flex items-center justify-between shadow-xs">
                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        aria-label="القائمة الجانبية"
                        className="p-1.5 rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 active:scale-95 transition"
                    >
                        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>

                    <Link href="/" className="block">
                        <img 
                            src="/images/ministry-logo-trimmed.png" 
                            alt="وزارة التكوين والتعليم المهنيين" 
                            className="h-8 w-auto max-w-[180px] object-contain"
                        />
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    {installPrompt && (
                        <button
                            type="button"
                            onClick={handleInstallClick}
                            className="p-1.5 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-bold flex items-center gap-1"
                            title="تثبيت التطبيق"
                        >
                            <Download className="w-4 h-4" />
                        </button>
                    )}
                    <Link
                        href={route('profile.edit')}
                        className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-purple-600 text-white font-black text-xs flex items-center justify-center shadow-xs overflow-hidden"
                        title="الملف الشخصي"
                    >
                        {user.avatar_url ? (
                            <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                            <span>{user.name ? user.name.charAt(0) : 'U'}</span>
                        )}
                    </Link>
                </div>
            </header>

            {/* Mobile Drawer Overlay */}
            {sidebarOpen && (
                <div 
                    className="md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity"
                    onClick={() => setSidebarOpen(false)}
                >
                    <div 
                        className="w-72 max-w-[85vw] bg-white dark:bg-[#120E22] h-full shadow-2xl p-5 flex flex-col justify-between animate-fade-in-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div>
                            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/10">
                                <div className="p-2 rounded-xl bg-white dark:bg-white/5 border border-zinc-200 dark:border-white/10 flex-1 me-2">
                                    <img 
                                        src="/images/ministry-logo-trimmed.png" 
                                        alt="وزارة التكوين والتعليم المهنيين" 
                                        className="h-8 w-full object-contain"
                                    />
                                </div>
                                <button
                                    onClick={() => setSidebarOpen(false)}
                                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <nav className="mt-5 space-y-1.5">
                                {navItems.filter(item => item.show).map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                                                item.active
                                                    ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300'
                                                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                                            }`}
                                        >
                                            <Icon className="w-4 h-4" />
                                            <span>{item.name}</span>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        <div className="pt-4 border-t border-zinc-100 dark:border-white/10 flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 text-white font-black text-sm flex items-center justify-center shadow-xs shrink-0 overflow-hidden">
                                    {user.avatar_url ? (
                                        <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <span>{user.name ? user.name.charAt(0) : 'U'}</span>
                                    )}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{user.name}</p>
                                    <p className="text-[10px] text-brand-600 dark:text-brand-400">
                                        {(user.role && roleLabels[user.role]) || user.role || ''}
                                    </p>
                                </div>
                            </div>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                            >
                                <LogOut className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Application Area */}
            <main className="flex-1 md:mr-64 p-3 sm:p-5 lg:p-7 pt-16 md:pt-6 pb-28 md:pb-8 min-w-0 max-w-full overflow-x-hidden transition-all duration-300">
                <div className="max-w-7xl mx-auto space-y-6">
                    {children}
                </div>
            </main>

            {/* PWA Floating Curved Bottom Dock (Matches Attached Image 1) */}
            <nav className="md:hidden fixed bottom-3 inset-x-4 z-40 bg-white/95 dark:bg-[#16112C]/95 backdrop-blur-xl rounded-full shadow-2xl border border-zinc-200/80 dark:border-white/10 px-4 py-1.5 flex items-center justify-around transition-all">
                {/* 1. Home / Dashboard */}
                <Link
                    href={route('dashboard')}
                    className={`flex flex-col items-center justify-center py-1 px-2 rounded-full transition-all ${
                        route().current('dashboard') || route().current('*.dashboard')
                            ? 'text-brand-600 dark:text-brand-400 scale-105 font-black'
                            : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                    }`}
                    title="الرئيسية"
                >
                    <LayoutDashboard className="w-5 h-5" />
                    <span className="text-[9px] font-bold mt-0.5">الرئيسية</span>
                </Link>

                {/* 2. Trainees Registry */}
                {!isTrainee && (
                    <Link
                        href={route('trainees.index')}
                        className={`flex flex-col items-center justify-center py-1 px-2 rounded-full transition-all ${
                            route().current('trainees.index')
                                ? 'text-brand-600 dark:text-brand-400 scale-105 font-black'
                                : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                        }`}
                        title="المتربصون"
                    >
                        <Users className="w-5 h-5" />
                        <span className="text-[9px] font-bold mt-0.5">المتربصون</span>
                    </Link>
                )}

                {/* 3. Center Elevated Floating Action Button (Elevated Circle) */}
                {canCreateTrainee ? (
                    <Link
                        href={route('trainees.create')}
                        className="flex flex-col items-center -translate-y-4 group focus:outline-hidden"
                        title="تسجيل متربص جديد"
                    >
                        <div className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center shadow-lg shadow-purple-600/50 ring-4 ring-white dark:ring-[#16112C] group-active:scale-95 transition-transform">
                            <UserPlus className="w-6 h-6 text-white stroke-[2.5]" />
                        </div>
                        <span className="text-[9px] font-black text-purple-600 dark:text-purple-300 mt-0.5">تسجيل</span>
                    </Link>
                ) : (
                    <Link
                        href={route('exams.index')}
                        className="flex flex-col items-center -translate-y-4 group focus:outline-hidden"
                        title="الامتحانات"
                    >
                        <div className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center shadow-lg shadow-purple-600/50 ring-4 ring-white dark:ring-[#16112C] group-active:scale-95 transition-transform">
                            <GraduationCap className="w-6 h-6 text-white stroke-[2.5]" />
                        </div>
                        <span className="text-[9px] font-black text-purple-600 dark:text-purple-300 mt-0.5">الامتحانات</span>
                    </Link>
                )}

                {/* 4. Exams / Analytics */}
                <Link
                    href={isTrainee ? route('exams.index') : route('analytics.index')}
                    className={`flex flex-col items-center justify-center py-1 px-2 rounded-full transition-all ${
                        route().current('exams.*') || route().current('analytics.index')
                            ? 'text-brand-600 dark:text-brand-400 scale-105 font-black'
                            : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                    }`}
                    title={isTrainee ? 'الامتحانات' : 'المؤشرات'}
                >
                    {isTrainee ? <GraduationCap className="w-5 h-5" /> : <BarChart3 className="w-5 h-5" />}
                    <span className="text-[9px] font-bold mt-0.5">{isTrainee ? 'الامتحانات' : 'المؤشرات'}</span>
                </Link>

                {/* 5. User Profile */}
                <Link
                    href={route('profile.edit')}
                    className={`flex flex-col items-center justify-center py-1 px-2 rounded-full transition-all ${
                        route().current('profile.edit')
                            ? 'text-brand-600 dark:text-brand-400 scale-105 font-black'
                            : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200'
                    }`}
                    title="حسابي"
                >
                    <User className="w-5 h-5" />
                    <span className="text-[9px] font-bold mt-0.5">حسابي</span>
                </Link>
            </nav>

        </div>
    );
}
