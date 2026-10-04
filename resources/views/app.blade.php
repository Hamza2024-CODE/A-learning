<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" dir="{{ app()->getLocale() === 'ar' ? 'rtl' : 'ltr' }}" class="overflow-x-hidden w-full">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <!-- PWA Primary Meta Tags -->
        <meta name="theme-color" content="#2E1065">
        <meta name="mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-capable" content="yes">
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
        <meta name="apple-mobile-web-app-title" content="منظومة النيجر">
        <meta name="application-name" content="منظومة النيجر">
        <link rel="manifest" href="/manifest.json">
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192x192.png">

        <title inertia>{{ config('app.name', 'منصة متابعة المتربصين - النيجر') }}</title>

        <!-- Google Fonts: Cairo & Tajawal for High-End Arabic Typography -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&family=Tajawal:wght@400;500;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

        <!-- Scripts & Styles -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
        @inertiaHead

        <script>
            // Sync initial direction and locale immediately before render
            try {
                var savedLoc = localStorage.getItem('mfep_locale');
                if (savedLoc === 'fr') {
                    document.documentElement.lang = 'fr';
                    document.documentElement.dir = 'ltr';
                } else if (savedLoc === 'ar') {
                    document.documentElement.lang = 'ar';
                    document.documentElement.dir = 'rtl';
                }
            } catch(e) {}

            if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                    navigator.serviceWorker.register('/sw.js').then(reg => {
                        reg.update();
                    }).catch(err => {
                        console.log('SW registration error:', err);
                    });
                });
            }
        </script>
    </head>
    <body class="font-sans antialiased bg-slate-50 text-slate-800 dark:bg-[#0F0B1A] dark:text-slate-100 selection:bg-brand-500 selection:text-white overflow-x-hidden w-full relative">
        @inertia
    </body>
</html>
