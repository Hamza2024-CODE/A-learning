import React, { useEffect, useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import QRCode from 'qrcode';
import { 
    Printer, 
    ArrowRight, 
    ShieldCheck, 
    User, 
    Building2, 
    MapPin, 
    Calendar, 
    CheckCircle2, 
    AlertTriangle,
    KeyRound
} from 'lucide-react';
import { TraineeDetail } from '@/Components/TraineeDrawer';

interface Props {
    trainee: TraineeDetail;
    credentials?: {
        username: string;
        temp_password: string;
        registration_code: string;
    } | null;
}

export default function Receipt({ trainee, credentials }: Props) {
    const qrCanvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (qrCanvasRef.current) {
            const qrData = JSON.stringify({
                code: trainee.registration_code,
                name: `${trainee.first_name} ${trainee.last_name}`,
                passport: trainee.passport_number,
                etab: trainee.etablissement?.NomAr || trainee.etablissement?.NomFr,
                wilaya: trainee.wilaya?.Wilayaa,
                status: trainee.status,
            });

            QRCode.toCanvas(qrCanvasRef.current, qrData, {
                width: 140,
                margin: 1,
                color: {
                    dark: '#171226',
                    light: '#FFFFFF',
                },
            });
        }
    }, [trainee]);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-zinc-100 dark:bg-[#0F0B1A] py-8 px-4 text-zinc-900 dark:text-zinc-100 font-sans" dir="rtl">
            <Head title={`وصل تسجيل - ${trainee.first_name} ${trainee.last_name}`} />

            {/* Action Bar (Hidden in Print) */}
            <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between print:hidden">
                <Link
                    href="/trainees"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#171226] border border-zinc-300 dark:border-[#2D2247] rounded-xl text-sm font-semibold hover:bg-zinc-50 dark:hover:bg-[#1E1733] transition-colors"
                >
                    <ArrowRight className="w-4 h-4" />
                    العودة لقائمة المتربصين
                </Link>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handlePrint}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all"
                    >
                        <Printer className="w-4 h-4" />
                        طباعة الوصل الرسمي
                    </button>
                </div>
            </div>

            {/* Printable Document Paper */}
            <div className="max-w-4xl mx-auto bg-white text-zinc-900 shadow-xl rounded-2xl print:rounded-none print:shadow-none print:border-none border border-zinc-200 p-8 sm:p-12 relative overflow-hidden">
                
                {/* Institutional Header */}
                <div className="text-center border-b-2 border-zinc-800 pb-6 mb-6">
                    <div className="text-sm font-bold tracking-wide">
                        الجمهورية الجزائرية الديمقراطية الشعبية
                    </div>
                    <div className="text-xs text-zinc-600 tracking-wider mb-2">
                        République Algérienne Démocratique et Populaire
                    </div>

                    <div className="text-base font-bold text-brand-800 my-1">
                        وزارة التكوين والتعليم المهنيين
                    </div>
                    <div className="text-xs text-zinc-600 mb-3">
                        Ministère de la Formation et de l'Enseignement Professionnels
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-zinc-700 pt-2 border-t border-zinc-200">
                        <div className="text-right">
                            مديرية التكوين والتعليم المهنيين لولاية: <span className="font-bold text-zinc-900">{trainee.wilaya?.Wilayaa}</span>
                        </div>
                        <div className="text-left">
                            المؤسسة: <span className="font-bold text-zinc-900">{trainee.etablissement?.NomAr || trainee.etablissement?.NomFr}</span>
                        </div>
                    </div>
                </div>

                {/* Document Title Banner */}
                <div className="text-center my-6">
                    <div className="inline-block bg-zinc-900 text-white px-8 py-2 rounded-xl text-lg font-bold shadow-sm">
                        وصل تسجيل ومصادقة متربص أجنبي
                    </div>
                    <p className="text-xs text-zinc-600 mt-2 font-medium">
                        برنامج التكوين المهني لمتدربي دولة النيجر الشقيقة بالجزائر
                    </p>
                </div>

                {/* Top Identification Block (Photo + QR Code + Core Code) */}
                <div className="grid grid-cols-12 gap-6 items-center bg-zinc-50 p-5 rounded-2xl border border-zinc-200 mb-6">
                    {/* Trainee Photo */}
                    <div className="col-span-3 flex justify-center">
                        <div className="w-28 h-36 rounded-xl border-2 border-zinc-800 overflow-hidden shadow-sm bg-white">
                            <img
                                src={`/trainees/${trainee.id}/document/photo`}
                                alt={trainee.first_name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Basic Meta */}
                    <div className="col-span-6 space-y-2">
                        <div className="text-xs text-zinc-500">رقم التسجيل المرجعي الرسمي:</div>
                        <div className="text-2xl font-black font-mono tracking-wider text-brand-700">
                            {trainee.registration_code}
                        </div>
                        <div className="text-lg font-bold text-zinc-900">
                            {trainee.first_name} {trainee.last_name}
                        </div>
                        <div className="text-xs text-zinc-600">
                            جواز سفر رقم: <span className="font-mono font-bold text-zinc-900">{trainee.passport_number}</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            ملف مصادق عليه ومعتمد رسمياً
                        </div>
                    </div>

                    {/* QR Code */}
                    <div className="col-span-3 flex flex-col items-center justify-center">
                        <canvas ref={qrCanvasRef} className="rounded-lg border border-zinc-300 shadow-sm" />
                        <span className="text-[10px] text-zinc-500 mt-1 font-mono">التحقق الرقمي السريع</span>
                    </div>
                </div>

                {/* Trainee Detailed Information Table */}
                <div className="mb-6">
                    <h3 className="text-xs font-bold text-zinc-800 mb-2 flex items-center gap-1.5">
                        <User className="w-4 h-4 text-brand-600" />
                        البيانات البيداغوجية والمدنية المعتمدة
                    </h3>
                    <table className="w-full border-collapse border border-zinc-300 text-sm">
                        <tbody>
                            <tr className="border-b border-zinc-200">
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700 w-1/4">الاسم واللقب:</td>
                                <td className="py-2.5 px-3 font-semibold">{trainee.first_name} {trainee.last_name}</td>
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700 w-1/4">الجنس:</td>
                                <td className="py-2.5 px-3">{trainee.gender === 'MALE' ? 'ذكر' : 'أنثى'}</td>
                            </tr>
                            <tr className="border-b border-zinc-200">
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700">تاريخ الميلاد:</td>
                                <td className="py-2.5 px-3 font-mono">{trainee.birth_date}</td>
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700">مكان الميلاد:</td>
                                <td className="py-2.5 px-3">{trainee.birth_place}</td>
                            </tr>
                            <tr className="border-b border-zinc-200">
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700">الشعبة / التخصص:</td>
                                <td colSpan={3} className="py-2.5 px-3 font-bold text-brand-900">
                                    {trainee.specialty?.name_ar} {trainee.specialty?.code && `(${trainee.specialty.code})`}
                                </td>
                            </tr>
                            <tr className="border-b border-zinc-200">
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700">المؤسسة التكوينية:</td>
                                <td colSpan={3} className="py-2.5 px-3 font-semibold">
                                    {trainee.etablissement?.NomAr || trainee.etablissement?.NomFr}
                                </td>
                            </tr>
                            <tr>
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700">ولاية الإقامة:</td>
                                <td className="py-2.5 px-3">{trainee.wilaya?.Wilayaa}</td>
                                <td className="py-2.5 px-3 bg-zinc-50 font-bold text-zinc-700">تاريخ المصادقة:</td>
                                <td className="py-2.5 px-3 font-mono text-xs">
                                    {trainee.certified_at ? new Date(trainee.certified_at).toLocaleDateString('ar-DZ') : new Date(trainee.created_at).toLocaleDateString('ar-DZ')}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Temporary User Credentials (Shown upon initial registration) */}
                {credentials && (
                    <div className="bg-amber-50 border-2 border-dashed border-amber-400 p-4 rounded-xl mb-6 space-y-2">
                        <div className="flex items-center gap-2 text-amber-900 font-bold text-xs">
                            <KeyRound className="w-4 h-4 text-amber-700" />
                            بيانات حساب الدخول للمنصة الرقمية (تُسلّم للمتربص شخصياً):
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm pt-1">
                            <div>
                                <span className="text-xs text-zinc-600 block">اسم المستخدم (Username):</span>
                                <span className="font-mono font-bold text-brand-700 bg-white px-2 py-1 rounded border border-amber-200 inline-block">
                                    {credentials.username}
                                </span>
                            </div>
                            <div>
                                <span className="text-xs text-zinc-600 block">كلمة المرور المؤقتة:</span>
                                <span className="font-mono font-bold text-zinc-900 bg-white px-2 py-1 rounded border border-amber-200 inline-block">
                                    {credentials.temp_password}
                                </span>
                            </div>
                        </div>
                        <p className="text-[11px] text-amber-800">
                            ملاحظة هامة: يجب على المتربص الدخول للمنصة عبر الرابط وتغيير كلمة المرور فور استلام هذا الوصل.
                        </p>
                    </div>
                )}

                {/* Certification Statement */}
                <div className="text-xs text-zinc-600 bg-zinc-50 p-3 rounded-lg border border-zinc-200 mb-8 italic text-center">
                    «يشهد مدير المؤسسة التكوينية الموقّع أدناه أن المتدرب المذكور أعلاه مسجل بصفة نظامية ومصادق على ملفه وفقاً للاتفاقيات المبرمة»
                </div>

                {/* Signatures and Stamps Block */}
                <div className="grid grid-cols-2 gap-12 pt-6 text-center text-xs font-bold text-zinc-800">
                    <div>
                        <p className="mb-16">مصلحة التمدرس والتوجيه والتقييم</p>
                        <p className="text-zinc-400 font-normal">الختم والتأشيرة</p>
                    </div>

                    <div>
                        <p className="mb-16">مدير المؤسسة التكوينية</p>
                        <p className="text-zinc-400 font-normal">التوقيع والختم الرسمي</p>
                    </div>
                </div>

                {/* Print Footer Watermark */}
                <div className="text-center text-[10px] text-zinc-400 mt-12 pt-4 border-t border-zinc-200">
                    تم استخراج هذا الوصل آلياً من المنصة الوطنية لإدارة متربصي دولة النيجر • رمز التحقق: {trainee.registration_code}
                </div>
            </div>
        </div>
    );
}
