import { PropsWithChildren, ReactNode, useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { useLanguage } from '@/Contexts/LanguageContext';
import LanguageSwitcher from '@/Components/LanguageSwitcher';
import LiveClock from '@/Components/LiveClock';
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
    ChevronRight,
    Clock,
    Sparkles,
    Shield,
    Download,
    BadgeCheck,
    FileText,
    Globe
} from 'lucide-react';

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage<PageProps>().props.auth.user;
    const { locale, setLocale, toggleLocale, isRtl, t, l } = useLanguage();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('mfep_sidebar_collapsed') === 'true';
        }
        return false;
    });
    const [installPrompt, setInstallPrompt] = useState<any>(null);

    const toggleSidebar = () => {
        setSidebarCollapsed(prev => {
            const next = !prev;
            if (typeof window !== 'undefined') {
                localStorage.setItem('mfep_sidebar_collapsed', String(next));
            }
            return next;
        });
    };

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
            name: isRtl ? 'لوحة القيادة' : 'Tableau de Bord',
            href: route('dashboard'),
            icon: LayoutDashboard,
            active: route().current('dashboard') || route().current('*.dashboard'),
            show: true,
        },
        {
            name: isRtl ? 'سجل المتربصين' : 'Registre Stagiaires',
            href: route('trainees.index'),
            icon: Users,
            active: route().current('trainees.index'),
            show: !isTrainee,
        },
        {
            name: isRtl ? 'تسجيل متربص جديد' : 'Nouvelle Inscription',
            href: route('trainees.create'),
            icon: UserPlus,
            active: route().current('trainees.create'),
            show: canCreateTrainee,
        },
        {
            name: isRtl ? 'الامتحانات والتقييم' : 'Examens & Évaluations',
            href: route('exams.index'),
            icon: GraduationCap,
            active: route().current('exams.*'),
            show: true,
        },
        {
            name: isRtl ? 'المؤشرات والتقارير' : 'Analytique & Rapports',
            href: route('analytics.index'),
            icon: BarChart3,
            active: route().current('analytics.index'),
            show: !isTrainee,
        },
        {
            name: isRtl ? 'إدارة المستخدمين' : 'Gestion Utilisateurs',
            href: route('admin.users.index'),
            icon: Shield,
            active: route().current('admin.users.*'),
            show: isSuperAdmin,
        },
        {
            name: isTrainee ? (isRtl ? 'بطاقة المتربص الدولي' : 'Carte Stagiaire') : (isRtl ? 'بطاقتي المهنية' : 'Carte Professionnelle'),
            href: route('idcard.my'),
            icon: BadgeCheck,
    FileText,
    Globe,
            active: route().current('idcard.*') || route().current('trainees.idcard'),
            show: true,
        },
        {
            name: isRtl ? 'التقرير السنوي الرسمي' : 'Rapport Annuel Officiel',
            href: route('reports.annual'),
            icon: FileText,
            active: route().current('reports.annual'),
            show: !isTrainee,
        },
        {
            name: isRtl ? 'الملف الشخصي' : 'Profil Utilisateur',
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
        <div className="min-h-screen bg-slate-100/80 dark:bg-[#0A0713] text-zinc-900 dark:text-zinc-100 flex flex-col md:flex-row font-sans selection:bg-brand-500 selection:text-white" dir={isRtl ? "rtl" : "ltr"}>
            
            {/* Desktop Collapsible & Expandable Sidebar (الوضع الكامل والوضع المصغر) */}
            <aside 
                className={`hidden md:flex flex-col fixed inset-y-0 ${isRtl ? 'right-0 border-l' : 'left-0 border-r'} z-40 bg-white/95 dark:bg-[#120E22]/95 backdrop-blur-xl border-zinc-200/80 dark:border-white/10 shadow-xs justify-between transition-all duration-300 ease-in-out ${
                    sidebarCollapsed ? 'w-20' : 'w-64'
                }`}
            >
                {/* Edge Floating Toggle Button */}
                <button
                    type="button"
                    onClick={toggleSidebar}
                    title={sidebarCollapsed ? (isRtl ? "توسيع القائمة" : "Agrandir le menu") : (isRtl ? "تصغير القائمة" : "Réduire le menu")}
                    className={`absolute ${isRtl ? '-left-3.5' : '-right-3.5'} top-6 z-50 w-7 h-7 rounded-full bg-white dark:bg-[#1c1635] border border-zinc-200 dark:border-white/20 shadow-md flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:text-brand-600 dark:hover:text-brand-400 hover:scale-110 active:scale-95 transition-all cursor-pointer`}
                >
                    {sidebarCollapsed ? (
                        isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
                    ) : (
                        isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />
                    )}
                </button>

                {/* Sidebar Top: Logo & Nav items */}
                <div className={sidebarCollapsed ? 'p-2.5' : 'p-4 sm:p-5'}>
                    
                    {/* Header Logo Box */}
                    {sidebarCollapsed ? (
                        <Link 
                            href="/" 
                            className="flex flex-col items-center justify-center pb-3 border-b border-zinc-100 dark:border-white/5 focus:outline-hidden group"
                            title="الجمهورية الجزائرية — وزارة التكوين والتعليم المهنيين"
                        >
                            <div className="w-11 h-11 p-1.5 rounded-xl bg-white dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 shadow-xs flex items-center justify-center transition-all group-hover:border-purple-300">
                                <img 
                                    src="/images/ministry-logo.png" 
                                    alt="MFEP" 
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </Link>
                    ) : (
                        <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/5">
                            <Link href="/" className="block focus:outline-hidden group flex-1">
                                <div className="p-2.5 rounded-2xl bg-white dark:bg-white/5 border border-zinc-200/70 dark:border-white/10 shadow-xs flex items-center justify-center transition-all group-hover:border-purple-300">
                                    <img 
                                        src="/images/ministry-logo.png" 
                                        alt="الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين" 
                                        className="w-full h-auto max-h-11 object-contain group-hover:scale-102 transition-transform duration-200"
                                    />
                                </div>
                            </Link>
                        </div>
                    )}

                    {/* Navigation Links */}
                    <nav className="mt-4 space-y-1.5">
                        {navItems.filter(item => item.show).map((item) => {
                            const Icon = item.icon;
                            
                            // Collapsed Mode (الوضع المصغر)
                            if (sidebarCollapsed) {
                                return (
                                    <div key={item.name} className="relative group flex justify-center">
                                        <Link
                                            href={item.href}
                                            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 ${
                                                item.active
                                                    ? 'bg-purple-100/90 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 shadow-xs border border-purple-200/60 dark:border-purple-800/40 font-black'
                                                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100/80 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white'
                                            }`}
                                        >
                                            <Icon className={`w-5 h-5 transition-colors ${
                                                item.active ? 'text-brand-600 dark:text-brand-400' : 'text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200'
                                            }`} />
                                        </Link>

                                        {/* Floating Tooltip in RTL (appears to the left) */}
                                        <div className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-1 group-hover:translate-x-0 whitespace-nowrap bg-zinc-900/95 dark:bg-black/95 text-white text-xs font-bold py-1.5 px-3 rounded-xl shadow-xl border border-white/10 backdrop-blur-md">
                                            {item.name}
                                        </div>
                                    </div>
                                );
                            }

                            // Full Expanded Mode (الوضع الكامل)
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

                        {/* PWA Install Button */}
                        {installPrompt && (
                            sidebarCollapsed ? (
                                <div className="relative group flex justify-center mt-3">
                                    <button
                                        type="button"
                                        onClick={handleInstallClick}
                                        className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-r from-brand-600 to-purple-600 text-white shadow-md hover:scale-105 transition"
                                    >
                                        <Download className="w-5 h-5" />
                                    </button>
                                    <div className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap bg-zinc-900/95 text-white text-xs font-bold py-1.5 px-3 rounded-xl shadow-xl">
                                        تثبيت التطبيق PWA
                                    </div>
                                </div>
                            ) : (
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
                            )
                        )}
                    </nav>
                </div>

                {/* Language Switcher Pill in Sidebar */}
                <div className={sidebarCollapsed ? "px-2 mb-2 flex justify-center" : "px-4 mb-2 flex items-center justify-between"}>
                    {sidebarCollapsed ? (
                        <button
                            type="button"
                            onClick={toggleLocale}
                            title={isRtl ? "Basculer en Français (Niger)" : "التبديل إلى العربية (الجزائر)"}
                            className="w-10 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/40 text-purple-700 dark:text-purple-300 flex items-center justify-center text-xs font-black hover:scale-105 transition"
                        >
                            {locale === 'ar' ? 'FR' : 'عربي'}
                        </button>
                    ) : (
                        <div className="w-full flex items-center justify-between p-1.5 rounded-xl bg-purple-50/80 dark:bg-purple-950/40 border border-purple-200/60 dark:border-purple-800/40 text-xs">
                            <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
                                <Globe className="w-3.5 h-3.5 text-brand-600" />
                                <span>{isRtl ? 'اللغة' : 'Langue'}</span>
                            </span>
                            <div className="inline-flex rounded-lg bg-white dark:bg-[#120E22] p-0.5 border border-purple-200/50">
                                <button
                                    type="button"
                                    onClick={() => setLocale('ar')}
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-black transition ${
                                        isRtl ? 'bg-brand-600 text-white shadow-2xs' : 'text-zinc-500 hover:text-zinc-900'
                                    }`}
                                >
                                    عربية 🇩🇿
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setLocale('fr')}
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-black transition ${
                                        !isRtl ? 'bg-brand-600 text-white shadow-2xs' : 'text-zinc-500 hover:text-zinc-900'
                                    }`}
                                >
                                    FR 🇳🇪
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar Bottom: User Profile Capsule */}
                <div className={`border-t border-zinc-100 dark:border-white/10 ${
                    sidebarCollapsed ? 'p-2 mx-2 mb-3' : 'p-3 m-3'
                } rounded-2xl bg-zinc-50/80 dark:bg-[#171226]/80 border border-zinc-200/60`}>
                    {sidebarCollapsed ? (
                        <div className="flex flex-col items-center gap-2">
                            <div className="relative group">
                                <Link href={route('profile.edit')} className="block hover:opacity-80 transition">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 text-white font-black text-xs flex items-center justify-center shadow-xs overflow-hidden">
                                        {user.avatar_url ? (
                                            <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <span>{user.name ? user.name.charAt(0) : 'U'}</span>
                                        )}
                                    </div>
                                </Link>
                                <div className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 z-50 pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap bg-zinc-900/95 text-white text-xs font-bold py-1.5 px-3 rounded-xl shadow-xl">
                                    <p className="font-bold">{user.name}</p>
                                    <span className="text-[10px] text-purple-300">{(user.role && roleLabels[user.role]) || user.role || ''}</span>
                                </div>
                            </div>

                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                title="تسجيل الخروج"
                                className="w-8 h-8 rounded-lg text-zinc-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center justify-center transition"
                            >
                                <LogOut className="w-4 h-4" />
                            </Link>
                        </div>
                    ) : (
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
                    )}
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
                            src="/images/ministry-logo.png" 
                            alt="وزارة التكوين والتعليم المهنيين" 
                            className="h-8 w-auto max-w-[180px] object-contain"
                        />
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={toggleLocale}
                        className="px-2.5 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800/40 text-purple-700 dark:text-purple-300 text-xs font-black"
                    >
                        {locale === 'ar' ? 'FR 🇳🇪' : 'عربي 🇩🇿'}
                    </button>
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
                                        src="/images/ministry-logo.png" 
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
            <main className={`flex-1 ${isRtl ? (sidebarCollapsed ? "md:mr-20" : "md:mr-64") : (sidebarCollapsed ? "md:ml-20" : "md:ml-64")} p-3 sm:p-5 lg:p-7 pt-16 md:pt-6 pb-28 md:pb-8 min-w-0 max-w-full overflow-x-hidden transition-all duration-300 ease-in-out`}>
                <div className="max-w-7xl mx-auto space-y-6">
                    {/* Desktop Sovereign Top Bar with Prominent Language Switcher */}
                    <div className="hidden md:flex items-center justify-between p-3.5 rounded-2xl bg-white/90 dark:bg-[#16112C]/90 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-xs mb-4 select-none">
                        <div className="flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-xs font-black text-zinc-800 dark:text-zinc-200">
                                {locale === 'fr' 
                                    ? 'Système Numérique National • Algérie 🇩🇿 — Niger 🇳🇪'
                                    : 'المنظومة الرقمية الوطنية الموحدة • الجزائر 🇩🇿 — النيجر 🇳🇪'}
                            </span>
                        </div>

                        <div className="flex items-center gap-3">
                            {/* Prominent Language Switcher */}
                            <LanguageSwitcher variant="pill" />

                            {/* Live Clock */}
                            <LiveClock variant="card" showDate={false} className="py-1 px-3 text-xs rounded-full border-zinc-200 dark:border-white/10" />

                            {/* Annual Report Direct Link */}
                            <Link
                                href="/reports/annual"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/20 text-xs font-bold transition"
                                title={locale === 'fr' ? 'Rapport Annuel Ministériel' : 'التقرير السنوي الرسمي'}
                            >
                                <FileText className="w-3.5 h-3.5" />
                                <span>{locale === 'fr' ? 'Rapport Annuel' : 'التقرير السنوي'}</span>
                            </Link>
                        </div>
                    </div>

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
                    <span className="text-[9px] font-bold mt-0.5">{l("الرئيسية", "Accueil")}</span>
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
                        <span className="text-[9px] font-bold mt-0.5">{l("المتربصون", "Stagiaires")}</span>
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
                        <span className="text-[9px] font-black text-purple-600 dark:text-purple-300 mt-0.5">{l("تسجيل", "Inscription")}</span>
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
                        <span className="text-[9px] font-black text-purple-600 dark:text-purple-300 mt-0.5">{l("الامتحانات", "Examens")}</span>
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
                    title={isTrainee ? l('الامتحانات', 'Examens') : l('المؤشرات', 'Indicateurs')}
                >
                    {isTrainee ? <GraduationCap className="w-5 h-5" /> : <BarChart3 className="w-5 h-5" />}
                    <span className="text-[9px] font-bold mt-0.5">{isTrainee ? l('الامتحانات', 'Examens') : l('المؤشرات', 'Indicateurs')}</span>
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
                    <span className="text-[9px] font-bold mt-0.5">{l("حسابي", "Profil")}</span>
                </Link>
            </nav>

        </div>
    );
}
