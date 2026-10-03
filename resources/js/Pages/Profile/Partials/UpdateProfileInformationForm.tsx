import React, { FormEventHandler } from 'react';
import { Transition } from '@headlessui/react';
import { useForm, usePage } from '@inertiajs/react';
import { User, Mail, Check, AlertCircle } from 'lucide-react';
import { PageProps } from '@/Types';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}: {
    mustVerifyEmail: boolean;
    status?: string;
    className?: string;
}) {
    const user = usePage<PageProps>().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <header className="pb-4 border-b border-zinc-100 dark:border-white/5">
                <div className="flex items-center gap-2 text-zinc-900 dark:text-white">
                    <User className="w-5 h-5 text-brand-600" />
                    <h2 className="text-base font-black">
                        البيانات الشخصية والحساب
                    </h2>
                </div>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    تحديث الاسم والبريد الإلكتروني المرتبط بحسابك على المنظومة
                </p>
            </header>

            <form onSubmit={submit} className="mt-5 space-y-4">
                <div>
                    <label htmlFor="name" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        الاسم الكامل
                    </label>
                    <div className="relative">
                        <input
                            id="name"
                            type="text"
                            className="w-full ps-9 pe-3 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            autoComplete="name"
                        />
                        <User className="w-4 h-4 text-zinc-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.name && <p className="text-[10px] text-rose-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                    <label htmlFor="email" className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        البريد الإلكتروني
                    </label>
                    <div className="relative">
                        <input
                            id="email"
                            type="email"
                            className="w-full ps-9 pe-3 py-2.5 text-xs rounded-xl border border-zinc-300 dark:border-white/10 bg-zinc-50 dark:bg-white/5 text-zinc-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-brand-500"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            autoComplete="username"
                        />
                        <Mail className="w-4 h-4 text-zinc-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.email && <p className="text-[10px] text-rose-500 mt-1">{errors.email}</p>}
                </div>

                <div className="flex items-center gap-4 pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-black text-xs shadow-md transition disabled:opacity-50"
                    >
                        <Check className="w-4 h-4" />
                        <span>حفظ التعديلات</span>
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-xs text-emerald-600 font-bold">
                            تم الحفظ بنجاح.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
