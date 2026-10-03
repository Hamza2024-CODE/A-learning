import React from 'react';

interface LogoProps {
    className?: string;
    showText?: boolean;
    variant?: 'full' | 'image-only' | 'compact';
}

export default function InstitutionalLogo({ 
    className = 'h-11 sm:h-13', 
}: LogoProps) {
    return (
        <div className="relative shrink-0 flex items-center justify-center p-1.5 rounded-2xl bg-white shadow-xs border border-zinc-200/80 dark:border-white/20 transition-transform duration-200 hover:scale-[1.02]">
            <img 
                src="/images/ministry-logo.png" 
                alt="شعار وزارة التكوين والتعليم المهنيين" 
                className={`${className} w-auto object-contain`}
            />
        </div>
    );
}
