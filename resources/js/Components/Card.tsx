import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: ReactNode;
    subtitle?: ReactNode;
    action?: ReactNode;
}

export default function Card({ children, className = '', title, subtitle, action }: CardProps) {
    return (
        <div className={`bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/80 shadow-sm overflow-hidden ${className}`}>
            {(title || action) && (
                <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                    <div>
                        {title && <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>}
                        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
                    </div>
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className="p-6">{children}</div>
        </div>
    );
}
