import { ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

interface AlertProps {
    children: ReactNode;
    type?: 'info' | 'success' | 'warning' | 'error';
    title?: string;
    className?: string;
}

export default function Alert({ children, type = 'info', title, className = '' }: AlertProps) {
    const config = {
        info: {
            bg: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200',
            icon: <Info className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />,
        },
        success: {
            bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200',
            icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />,
        },
        warning: {
            bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200',
            icon: <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />,
        },
        error: {
            bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200',
            icon: <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />,
        },
    };

    const current = config[type];

    return (
        <div className={`p-4 rounded-xl border flex gap-3 items-start ${current.bg} ${className}`}>
            {current.icon}
            <div className="flex-1 text-sm">
                {title && <h4 className="font-bold mb-1">{title}</h4>}
                <div>{children}</div>
            </div>
        </div>
    );
}
