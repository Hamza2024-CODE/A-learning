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
            bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200',
            icon: <Info className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />,
        },
        success: {
            bg: 'bg-purple-50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200',
            icon: <CheckCircle2 className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />,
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
