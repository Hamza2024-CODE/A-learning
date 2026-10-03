import React, { useState, useEffect } from 'react';
import { Clock, Calendar } from 'lucide-react';

interface Props {
    className?: string;
    showDate?: boolean;
}

export default function LiveClock({ className = '', showDate = true }: Props) {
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

    return (
        <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-brand-500/10 dark:bg-brand-950/40 border border-brand-500/20 text-brand-700 dark:text-brand-300 text-xs font-semibold backdrop-blur-xs select-none ${className}`}>
            <Clock className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 animate-pulse" />
            <span className="font-mono tracking-wider font-bold">{timeString}</span>
            {showDate && (
                <>
                    <span className="text-brand-400 dark:text-brand-600">|</span>
                    <span className="hidden md:inline">{dateString}</span>
                </>
            )}
        </div>
    );
}
