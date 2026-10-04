import React, { useState, useRef } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/Contexts/LanguageContext';
import { PageProps } from '@/Types';
import { Head, usePage, router } from '@inertiajs/react';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { 
    User, 
    ShieldCheck, 
    Sparkles, 
    KeyRound, 
    Mail, 
    Building2, 
    MapPin, 
    Clock, 
    Shield,
    Camera,
    Upload,
    Trash2,
    Check,
    AlertCircle,
    Loader2
} from 'lucide-react';

export default function Edit({
    mustVerifyEmail,
    status,
}: PageProps<{ mustVerifyEmail: boolean; status?: string }>) {
    const { isFr, isRtl, l } = useLanguage();
    const user = usePage<PageProps>().props.auth.user;
    
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);

    const roleLabels: Record<string, string> = {
        'SUPER_ADMIN': 'مدير النظام العام',
        'MINISTRY_ADMIN': 'مسؤول الإدارة المركزية بالوزارة',
        'DIRECTORATE_ADMIN': 'مديرية التكوين المهني (DFEP)',
        'INSTITUTION_ADMIN': 'إدارة المؤسسة التكوينية',
        'TRAINEE': 'متربص دولة النيجر الشقيقة',
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        setUploadError(null);
        if (!file) return;

        // Validation
        if (!file.type.match(/^image\/(jpeg|png|jpg|webp)$/i)) {
            setUploadError('يرجى اختيار صورة صالحة بصيغة PNG أو JPG أو WEBP.');
            return;
        }

        if (file.size > 4 * 1024 * 1024) {
            setUploadError('حجم الصورة كبير جداً. الحد الأقصى المسموح به هو 4 ميغابايت.');
            return;
        }

        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const handleUploadAvatar = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedFile) return;

        setUploading(true);
        setUploadError(null);

        const formData = new FormData();
        formData.append('avatar', selectedFile);

        router.post(route('profile.avatar.update'), formData, {
            forceFormData: true,
            onSuccess: () => {
                setSelectedFile(null);
                setPreviewUrl(null);
                setUploading(false);
            },
            onError: (errors) => {
                setUploadError(errors.avatar || 'حدث خطأ أثناء رفع الصورة.');
                setUploading(false);
            },
        });
    };

    const handleCancelPreview = () => {
        setSelectedFile(null);
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
            setPreviewUrl(null);
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleDeleteAvatar = () => {
        if (!confirm('هل أنت متأكد من رغبتك في حذف صورتك الشخصية؟')) return;

        setUploading(true);
        router.delete(route('profile.avatar.destroy'), {
            onFinish: () => setUploading(false),
        });
    };

    const currentDisplayAvatar = previewUrl || user.avatar_url;

    return (
        <AuthenticatedLayout>
            <Head title="الملف الشخصي وإعدادات الحساب" />

            <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
                
                {/* 1. Top Royal Purple Hero Banner */}
                <div className="rounded-3xl bg-gradient-to-r from-brand-950 via-purple-900 to-indigo-950 p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-white/10 animate-fade-in-up">
                    <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="relative group">
                                <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-3xl bg-gradient-to-tr from-brand-600 to-purple-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-brand-500/30 border-2 border-white/20 shrink-0 overflow-hidden">
                                    {currentDisplayAvatar ? (
                                        <img 
                                            src={currentDisplayAvatar} 
                                            alt={user.name} 
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span>{user.name ? user.name.charAt(0) : 'U'}</span>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute -bottom-1 -left-1 p-2 rounded-full bg-brand-600 hover:bg-brand-500 text-white shadow-md border-2 border-white dark:border-[#120E22] transition-transform hover:scale-110"
                                    title="تغيير الصورة الشخصية"
                                >
                                    <Camera className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="text-right">
                                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold bg-white/10 border border-white/15 text-purple-200 mb-1.5 backdrop-blur-md">
                                    <Sparkles className="w-3 h-3 text-brand-300" />
                                    <span>{(user.role && roleLabels[user.role]) || user.role}</span>
                                </div>
                                <h1 className="text-xl sm:text-2xl font-black tracking-tight">
                                    {user.name}
                                </h1>
                                <p className="text-xs text-purple-200/80 font-mono mt-0.5">
                                    اسم المستخدم: {user.username || user.email}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-auto bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs text-purple-100">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            <span>جلسة عمل مؤمنة بنظام التشفير الحكومي</span>
                        </div>
                    </div>
                </div>

                {/* 2. Main Content Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* Forms Column (8 cols) */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* Profile Avatar Upload Card */}
                        <div className="p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                            <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-white/5 mb-5">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                                        <Camera className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h2 className="text-sm font-black text-zinc-900 dark:text-white">
                                            الصورة الشخصية للحساب
                                        </h2>
                                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                            يمكنك رفع صورتك الشخصية للظهور في لوحة التحكم، شريط التنقل، وسجل النظام
                                        </p>
                                    </div>
                                </div>

                                {user.avatar_url && !selectedFile && (
                                    <button
                                        type="button"
                                        onClick={handleDeleteAvatar}
                                        disabled={uploading}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        <span>حذف الصورة</span>
                                    </button>
                                )}
                            </div>

                            <form onSubmit={handleUploadAvatar} className="space-y-4">
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/jpg,image/webp"
                                    onChange={handleFileChange}
                                    className="hidden"
                                    id="profile-avatar-input"
                                />

                                <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-zinc-50 dark:bg-[#1E1733]/50 border border-zinc-200/70 dark:border-white/5">
                                    {/* Avatar Display */}
                                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 text-white font-black text-3xl flex items-center justify-center shadow-md border-2 border-white dark:border-[#2D2247] shrink-0 overflow-hidden relative">
                                        {currentDisplayAvatar ? (
                                            <img
                                                src={currentDisplayAvatar}
                                                alt="صورة الملف الشخصي"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <span>{user.name ? user.name.charAt(0) : 'U'}</span>
                                        )}
                                        {selectedFile && (
                                            <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[9px] font-bold">
                                                {isFr ? "Aperçu" : "معاينة"}
                                            </div>
                                        )}
                                    </div>

                                    {/* Actions and Controls */}
                                    <div className="flex-1 space-y-2.5 text-center sm:text-right">
                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                                            <button
                                                type="button"
                                                onClick={() => fileInputRef.current?.click()}
                                                className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-[#171226] border border-zinc-300 dark:border-[#2D2247] hover:bg-zinc-50 dark:hover:bg-[#1E1733] text-zinc-800 dark:text-zinc-200 rounded-xl text-xs font-bold transition shadow-xs"
                                            >
                                                <Upload className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
                                                <span>{currentDisplayAvatar ? 'اختيار صورة بديلة' : 'رفع صورة شخصية'}</span>
                                            </button>

                                            {selectedFile && (
                                                <>
                                                    <button
                                                        type="submit"
                                                        disabled={uploading}
                                                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white rounded-xl text-xs font-bold shadow-md transition disabled:opacity-50"
                                                    >
                                                        {uploading ? (
                                                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                        ) : (
                                                            <Check className="w-3.5 h-3.5" />
                                                        )}
                                                        <span>حفظ وتأكيد الصورة</span>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={handleCancelPreview}
                                                        disabled={uploading}
                                                        className="px-3 py-2 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 text-xs font-medium"
                                                    >
                                                        {isFr ? "Annuler" : "إلغاء"}
                                                    </button>
                                                </>
                                            )}
                                        </div>

                                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                                            الحد الأقصى لحجم الملف: 4 ميغابايت • الصيغ المقبولة: PNG, JPG, JPEG, WEBP.
                                        </p>

                                        {uploadError && (
                                            <div className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-semibold pt-1">
                                                <AlertCircle className="w-4 h-4 shrink-0" />
                                                <span>{uploadError}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </form>
                        </div>

                        {/* Profile Info Card */}
                        <div className="p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                            />
                        </div>

                        {/* Password Card */}
                        <div className="p-6 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs">
                            <UpdatePasswordForm />
                        </div>

                    </div>

                    {/* Account Security & Overview Column (4 cols) */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* Account Details Card */}
                        <div className="p-5 rounded-3xl bg-white dark:bg-[#171226] border border-zinc-200/80 dark:border-white/10 shadow-xs space-y-4">
                            <div className="flex items-center gap-2 pb-3 border-b border-zinc-100 dark:border-white/5">
                                <Shield className="w-5 h-5 text-brand-600" />
                                <h3 className="text-xs font-black text-zinc-900 dark:text-white">
                                    بيانات الاعتماد الوظيفي
                                </h3>
                            </div>

                            <div className="space-y-3 text-xs">
                                <div>
                                    <span className="text-[10px] text-zinc-400 block">الدور المعتمد</span>
                                    <span className="font-bold text-zinc-800 dark:text-zinc-200">
                                        {(user.role && roleLabels[user.role]) || user.role}
                                    </span>
                                </div>

                                <div>
                                    <span className="text-[10px] text-zinc-400 block">اسم المستخدم (المعرف)</span>
                                    <span className="font-mono text-zinc-800 dark:text-zinc-200 font-bold">
                                        {user.username || '—'}
                                    </span>
                                </div>

                                <div>
                                    <span className="text-[10px] text-zinc-400 block">حالة الحساب</span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full mt-1">
                                        نشط وموثق
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Security Guidelines */}
                        <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-50 to-indigo-50/50 dark:from-purple-950/30 dark:to-indigo-950/20 border border-purple-200/60 dark:border-purple-800/30 space-y-2 text-xs">
                            <h4 className="font-bold text-purple-900 dark:text-purple-200">إرشادات السلامة الرقمية</h4>
                            <p className="text-[11px] text-purple-800/80 dark:text-purple-300/80 leading-relaxed">
                                تقع على عاتق المستخدم مسؤولية الحفاظ على سرية حسابه وكلمة مروره وعدم مشاركتها مع أي جهة، حيث يتم تسجيل كافة العمليات والتعديلات في سجل التدقيق الأمني المباشر.
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </AuthenticatedLayout>
    );
}
