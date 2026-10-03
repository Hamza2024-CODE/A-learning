import InstitutionalLogo from '@/Components/InstitutionalLogo';
import LiveClock from '@/Components/LiveClock';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen flex flex-col justify-between bg-gradient-to-b from-white via-brand-50/20 to-brand-100/30 dark:from-[#0F0B1A] dark:via-[#171226] dark:to-[#0F0B1A] text-zinc-900 dark:text-zinc-100 font-sans" dir="rtl">
            {/* Top Bar with Live Clock */}
            <div className="w-full bg-brand-950 text-brand-100 text-[11px] py-1.5 px-4 sm:px-8 flex items-center justify-between border-b border-brand-900/60 shadow-xs">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse inline-block" />
                    <span>الجمهورية الجزائرية الديمقراطية الشعبية — وزارة التكوين والتعليم المهنيين</span>
                </div>
                <LiveClock showDate={false} />
            </div>

            {/* Content Container */}
            <div className="flex-1 flex flex-col justify-center items-center py-10 px-4 sm:px-6 lg:px-8">
                <div className="w-full sm:max-w-md flex flex-col items-center mb-6">
                    <Link href="/" className="transition hover:scale-105 duration-300">
                        <InstitutionalLogo className="h-14 sm:h-16" showText={false} />
                    </Link>
                </div>

                <div className="w-full sm:max-w-md bg-white/95 dark:bg-[#171226]/95 shadow-xl shadow-brand-950/5 dark:shadow-black/60 rounded-2xl border border-zinc-200/80 dark:border-[#2D2247] p-6 sm:p-8 backdrop-blur-md">
                    {children}
                </div>

                <div className="mt-8 text-center text-xs text-zinc-500 dark:text-zinc-400 flex flex-col gap-1 select-none">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">وزارة التكوين والتعليم المهنيين</span>
                    <span>برنامج الشراكة والتبادل التكويني مع دولة النيجر الشقيقة</span>
                </div>
            </div>

            {/* Bottom Subtle Ribbon */}
            <div className="py-3 text-center text-[11px] text-zinc-400 dark:text-zinc-500 border-t border-zinc-200/50 dark:border-[#2D2247]/50 bg-white/40 dark:bg-[#171226]/40">
                جميع الحقوق محفوظة © {new Date().getFullYear()} — نظام المتابعة والتسيير المركزي
            </div>
        </div>
    );
}
