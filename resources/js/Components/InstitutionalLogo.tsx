import React from 'react';

interface LogoProps {
    className?: string;
    showText?: boolean;
    subtitle?: string;
    variant?: 'full' | 'image-only' | 'compact';
}

export default function InstitutionalLogo({ 
    className = 'h-10 sm:h-12', 
    showText = true,
    variant = 'full'
}: LogoProps) {
    if (variant === 'image-only') {
        return (
            <div className="inline-flex items-center p-1 rounded-xl bg-white shadow-xs border border-zinc-200/80 dark:border-white/10">
                <img 
                    src="/images/ministry-logo.png" 
                    alt="وزارة التكوين والتعليم المهنيين" 
                    className={`${className} w-auto object-contain`}
                />
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3 select-none" dir="rtl">
            <div className="relative shrink-0 flex items-center justify-center p-1.5 rounded-xl bg-white shadow-sm border border-zinc-200/80 dark:border-white/20 transition-transform duration-200 hover:scale-[1.02]">
                <img 
                    src="/images/ministry-logo.png" 
                    alt="وزارة التكوين والتعليم المهنيين" 
                    className={`${className} w-auto object-contain`}
                />
            </div>

            {showText && (
                <div className="hidden lg:flex flex-col text-right leading-tight">
                    <span className="text-xs font-black text-brand-900 dark:text-brand-300">
                        منظومة متابعة متربصي دولة النيجر
                    </span>
                    <span className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400">
                        المنصة الرقمية الوطنية المعتمدة
                    </span>
                </div>
            )}
        </div>
    );
}
