import { useLanguage } from '@/Contexts/LanguageContext';
import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Calendar as CalendarIcon, Clock, CheckCircle2 } from 'lucide-react';

interface CalendarProps {
    className?: string;
    events?: Array<{
        id: number;
        title: string;
        time: string;
        type: 'exam' | 'registration' | 'milestone';
    }>;
}

export default function DashboardCalendar({ className = '', events }: CalendarProps) {
    const { isFr, isRtl } = useLanguage();
    const today = new Date();
    const [currentDate, setCurrentDate] = useState(new Date(2026, 9, 3)); // Oct 2026
    const [selectedDay, setSelectedDay] = useState(today.getDate());

    const monthNamesFr = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];
const weekDaysFr = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const monthNamesAr = [
        'جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان',
        'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];

    const weekDaysAr = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Days in current month
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const prevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const defaultEvents = events || [
        {
            id: 1,
            title: 'امتحان تقييمي: تطوير البرمجيات والويب',
            time: '14:00 - فضاء الامتحانات',
            type: 'exam' as const,
        },
        {
            id: 2,
            title: 'المصادقة الدورية على وثائق المتربصين',
            time: '10:30 - أمانة المعهد',
            type: 'registration' as const,
        },
    ];

    return (
        <div className={`bg-white dark:bg-[#171226] rounded-3xl border border-zinc-200/80 dark:border-white/10 p-5 shadow-xs ${className}`}>
            {/* Header: Title and Navigation */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-300 flex items-center justify-center">
                        <CalendarIcon className="w-4 h-4" />
                    </div>
                    <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white">
                        {isFr ? "Calendrier Pédagogique & Échéances" : "التقويم الأكاديمي والمواعيد"}
                    </h3>
                </div>

                <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-zinc-600 dark:text-zinc-300 px-2 font-sans">
                        {isFr ? monthNamesFr[month] : monthNamesAr[month]} {year}
                    </span>
                    <button
                        type="button"
                        onClick={prevMonth}
                        aria-label="الشهر السابق"
                        className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 transition"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={nextMonth}
                        aria-label="الشهر التالي"
                        className="p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 transition"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {(isFr ? weekDaysFr : weekDaysAr).map((day, idx) => (
                    <span key={idx} className="text-[10px] font-bold text-zinc-400 py-1">
                        {day}
                    </span>
                ))}
            </div>

            {/* Month Days Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {/* Empty cells before first day */}
                {Array.from({ length: firstDayIndex }).map((_, idx) => (
                    <div key={`empty-${idx}`} className="h-8" />
                ))}

                {/* Days of the month */}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const isSelected = dayNum === selectedDay;
                    const hasEvent = dayNum === 3 || dayNum === 12 || dayNum === 20;

                    return (
                        <button
                            key={`day-${dayNum}`}
                            type="button"
                            onClick={() => setSelectedDay(dayNum)}
                            className={`h-8 w-8 mx-auto rounded-full flex flex-col items-center justify-center font-bold text-xs transition relative ${
                                isSelected
                                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                                    : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10'
                            }`}
                        >
                            <span>{dayNum}</span>
                            {hasEvent && !isSelected && (
                                <span className="w-1 h-1 rounded-full bg-brand-500 absolute bottom-1" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Upcoming Milestones List (Disera style) */}
            <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-white/10 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                    <span>{isFr ? "Activités & Séances Prévues" : "المواعيد والأنشطة المقررة"}</span>
                    <span className="text-[10px] text-purple-600 dark:text-purple-400">{isFr ? `${selectedDay} ${monthNamesFr[month]}` : `يوم ${selectedDay} ${monthNamesAr[month]}`}</span>
                </div>

                {defaultEvents.map((evt) => (
                    <div
                        key={evt.id}
                        className="p-3 rounded-2xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/30 flex items-start gap-2.5 hover:border-purple-300 transition-colors"
                    >
                        <div className="p-1.5 rounded-xl bg-brand-600 text-white mt-0.5 shrink-0">
                            <Clock className="w-3 h-3" />
                        </div>
                        <div className="min-w-0 flex-1 text-right">
                            <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                                {evt.title}
                            </h4>
                            <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                <span>{evt.time}</span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
