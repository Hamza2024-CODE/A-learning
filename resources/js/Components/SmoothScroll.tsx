import React, { useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';
import { ArrowUp } from 'lucide-react';

export default function SmoothScroll({ children }: { children?: React.ReactNode }) {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        // Initialize high-performance Lenis Smooth Scroll
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth exponential easing
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1.05,
            touchMultiplier: 1.5,
        });

        lenisRef.current = lenis;

        // RAF Loop
        let animationFrameId: number;
        function raf(time: number) {
            lenis.raf(time);
            animationFrameId = requestAnimationFrame(raf);
        }
        animationFrameId = requestAnimationFrame(raf);

        // Track scroll progress and Back-to-Top visibility
        const onScroll = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
            setScrollProgress(progress);
            setShowBackToTop(scrollTop > 350);
        };

        window.addEventListener('scroll', onScroll, { passive: true });

        // Smooth scroll for anchor links
        const handleAnchorClick = (e: MouseEvent) => {
            const target = (e.target as HTMLElement).closest('a');
            if (!target) return;
            const href = target.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                const element = document.querySelector(href);
                if (element) {
                    e.preventDefault();
                    lenis.scrollTo(element as HTMLElement, {
                        offset: -90,
                        duration: 1.2,
                    });
                }
            }
        };

        document.addEventListener('click', handleAnchorClick);

        // Scroll Reveal Observer
        const observerCallback: IntersectionObserverCallback = (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, {
            threshold: 0.08,
            rootMargin: '0px 0px -40px 0px',
        });

        const observeElements = () => {
            const revealElements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-scale');
            revealElements.forEach((el) => {
                if (!el.classList.contains('is-revealed')) {
                    observer.observe(el);
                }
            });
        };

        observeElements();
        const timer = setTimeout(observeElements, 250);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('scroll', onScroll);
            document.removeEventListener('click', handleAnchorClick);
            cancelAnimationFrame(animationFrameId);
            observer.disconnect();
            lenis.destroy();
        };
    }, []);

    const scrollToTop = () => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { duration: 1.2 });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <>
            {/* Ultra-Modern Neon Purple Scroll Progress Bar */}
            <div 
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-600 via-purple-400 to-indigo-500 z-[100] transition-all duration-75 pointer-events-none shadow-[0_0_12px_rgba(168,85,247,0.7)]"
                style={{ width: `${scrollProgress}%` }}
                role="progressbar"
                aria-valuenow={Math.round(scrollProgress)}
                aria-valuemin={0}
                aria-valuemax={100}
            />

            {children}

            {/* Floating Glassmorphism Back To Top Button */}
            <button
                type="button"
                onClick={scrollToTop}
                aria-label="العودة إلى الأعلى"
                className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 p-2.5 sm:p-3.5 rounded-2xl bg-brand-950/85 hover:bg-brand-900 border border-purple-500/30 text-white shadow-2xl backdrop-blur-xl transition-all duration-300 hover:scale-110 active:scale-95 group ${
                    showBackToTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
            >
                <div className="relative flex items-center justify-center">
                    <ArrowUp className="w-5 h-5 text-purple-300 group-hover:-translate-y-0.5 transition-transform duration-200" />
                    <span className="sr-only">العودة للأعلى</span>
                </div>
            </button>
        </>
    );
}
