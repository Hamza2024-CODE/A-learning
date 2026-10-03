import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface Props {
    className?: string;
    showDate?: boolean;
    variant?: 'topbar' | 'card' | 'chrome';
}

export default function LiveClock({ 
    className = '', 
    showDate = true,
    variant = 'topbar'
}: Props) {
    const [currentTime, setCurrentTime] = useState<Date>(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const timeString = currentTime.toLocaleTimeString('ar-DZ', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    });

    const dateString = currentTime.toLocaleDateString('ar-DZ', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    if (variant === 'topbar') {
        return (
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white/10 dark:bg-white/10 border border-white/20 text-white text-xs font-semibold backdrop-blur-md shadow-xs select-none ${className}`}>
                <Clock className="w-3.5 h-3.5 text-brand-300 animate-pulse" />
                <span className="font-mono tracking-wider font-bold text-white text-[13px]">{timeString}</span>
                {showDate && (
                    <>
                        <span className="text-white/40">|</span>
                        <span className="text-brand-100 hidden sm:inline text-[11px]">{dateString}</span>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 text-zinc-800 dark:text-white text-xs font-semibold backdrop-blur-xl shadow-lg select-none ${className}`}>
            <Clock className="w-4 h-4 text-brand-500 dark:text-brand-300 animate-pulse" />
            <span className="font-mono tracking-wider font-bold text-sm">{timeString}</span>
            {showDate && (
                <>
                    <span className="text-zinc-400 dark:text-zinc-600">|</span>
                    <span className="hidden md:inline text-xs text-zinc-600 dark:text-zinc-300">{dateString}</span>
                </>
            )}
        </div>
    );
}
