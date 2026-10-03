import React, { useEffect, useState, useRef } from 'react';

interface CounterProps {
    end: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
}

export default function AnimatedCounter({
    end,
    duration = 1800,
    prefix = '',
    suffix = '',
    decimals = 0,
}: CounterProps) {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLSpanElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        // Trigger animation
        let startTime: number | null = null;
        let animationFrameId: number;

        const updateCount = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            // Ease-out cubic calculation
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = easeProgress * end;
            
            setCount(current);

            if (progress < 1) {
                animationFrameId = requestAnimationFrame(updateCount);
            } else {
                setCount(end);
                setHasAnimated(true);
            }
        };

        animationFrameId = requestAnimationFrame(updateCount);

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [end, duration]);

    const displayValue = decimals > 0 
        ? count.toFixed(decimals) 
        : Math.floor(count).toLocaleString('fr-FR');

    return (
        <span ref={countRef} className="font-mono font-black select-none tracking-tight">
            {prefix}{displayValue}{suffix}
        </span>
    );
}
