import React, { FormEventHandler, useRef } from 'react';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { KeyRound, Lock, Check } from 'lucide-react';

export default function UpdatePasswordForm({
    className = '',
}: {
    className?: string;
}) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    return (
        <section className={className}>
            <header className="pb-4 border-b border-zinc-100 dark:border-white/5">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white">
                    <KeyRound className="w-5 h-5 text-brand-600" />
                    <h2 className="text-base font-black">
                        أمان الحساب وكلمة المرور
                    </h2>
                </div>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    تأكد من اختيار كلمة مرور قوية وغير مكررة لحماية صلاحياتك الإدارية
                </p>
            </header>

            <form onSubmit={updatePassword} className="mt-5 space-y-4">
                <div>
                    <label htmlFor="current_password" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        كلمة المرور الحالية
                    </label>
                    <div className="relative">
                        <input
                            id="current_password"
                            ref={currentPasswordInput}
                            value={data.current_password}
                            onChange={(e) => setData('current_password', e.target.value)}
                            type="password"
                            className="w-full ps-9 pe-3 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            autoComplete="current-password"
                        />
                        <Lock className="w-4 h-4 text-zinc-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.current_password && <p className="text-[10px] text-rose-500 mt-1">{errors.current_password}</p>}
                </div>

                <div>
                    <label htmlFor="password" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        كلمة المرور الجديدة
                    </label>
                    <div className="relative">
                        <input
                            id="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            type="password"
                            className="w-full ps-9 pe-3 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            autoComplete="new-password"
                        />
                        <Lock className="w-4 h-4 text-zinc-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.password && <p className="text-[10px] text-rose-500 mt-1">{errors.password}</p>}
                </div>

                <div>
                    <label htmlFor="password_confirmation" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        تأكيد كلمة المرور الجديدة
                    </label>
                    <div className="relative">
                        <input
                            id="password_confirmation"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            type="password"
                            className="w-full ps-9 pe-3 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            autoComplete="new-password"
                        />
                        <Lock className="w-4 h-4 text-zinc-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.password_confirmation && <p className="text-[10px] text-rose-500 mt-1">{errors.password_confirmation}</p>}
                </div>

                <div className="flex items-center gap-4 pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-black text-xs shadow-md transition disabled:opacity-50"
                    >
                        <Check className="w-4 h-4" />
                        <span>تحديث كلمة المرور</span>
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-xs text-emerald-600 font-bold">
                            تم تحديث كلمة المرور بنجاح.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
