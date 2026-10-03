import React from 'react';

interface LogoProps {
    className?: string;
    showText?: boolean;
    subtitle?: string;
    variant?: 'full' | 'image-only' | 'compact';
}

export default function InstitutionalLogo({ 
    className = 'h-11 sm:h-13', 
    showText = true,
    subtitle = 'الجمهورية الجزائرية الديمقراطية الشعبية',
    variant = 'full'
}: LogoProps) {
    if (variant === 'image-only') {
        return (
            <img 
                src="/images/ministry-logo.png" 
                alt="شعار وزارة التكوين والتعليم المهنيين" 
                className={`${className} object-contain transition-transform duration-300 hover:scale-[1.02]`}
            />
        );
    }

    return (
        <div className="flex items-center gap-3.5 select-none" dir="rtl">
            <div className="relative shrink-0 flex items-center justify-center p-1 rounded-xl bg-white/80 dark:bg-white/10 backdrop-blur-xs border border-zinc-200/60 dark:border-white/10 shadow-xs">
                <img 
                    src="/images/ministry-logo.png" 
                    alt="شعار وزارة التكوين والتعليم المهنيين" 
                    className={`${className} w-auto object-contain drop-shadow-xs transition-transform duration-300 hover:scale-[1.03]`}
                />
            </div>

            {showText && (
                <div className="flex flex-col text-right leading-tight">
                    <span className="text-[10px] sm:text-[11px] font-bold tracking-wide text-zinc-500 dark:text-zinc-400">
                        {subtitle}
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-brand-900 dark:text-brand-300 tracking-tight">
                        وزارة التكوين والتعليم المهنيين
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-brand-600 dark:text-brand-400">
                        المنظومة الوطنية لمتابعة متربصي دولة النيجر
                    </span>
                </div>
            )}
        </div>
    );
}
