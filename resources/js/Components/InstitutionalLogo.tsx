import { GraduationCap } from 'lucide-react';

interface LogoProps {
    className?: string;
    subtitle?: string;
}

export default function InstitutionalLogo({ className = 'w-10 h-10', subtitle = 'الجمهورية الجزائرية الديمقراطية الشعبية' }: LogoProps) {
    return (
        <div className="flex items-center gap-3">
            <div className={`rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 ${className}`}>
                <GraduationCap className="w-3/5 h-3/5" />
            </div>
            <div className="flex flex-col text-right">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tracking-wider">
                    {subtitle}
                </span>
                <span className="text-sm font-extrabold text-slate-900 dark:text-white leading-tight">
                    منصة متابعة المتربصين — النيجر
                </span>
            </div>
        </div>
    );
}
