/* ==========================================================================
   Alif Bariq — Portfolio
   animations.js — reveal, parallax, tilt, counter, scroll-spy, cursor glow
   ========================================================================== */
(() => {
    'use strict';

    const $  = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let lenis = null;

    /* --------------------------------------------------------------------
       0. SMOOTH SCROLL (Lenis)
       -------------------------------------------------------------------- */
    function initSmoothScroll() {
        if (reduceMotion || typeof window.Lenis !== 'function') return;

        lenis = new window.Lenis({
            duration: 1.1,
            smoothWheel: true,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });

        window.__lenis = lenis;

        const loop = (time) => {
            lenis.raf(time);
            requestAnimationFrame(loop);
        };

        requestAnimationFrame(loop);
    }

    const raf = (fn) => {
        let scheduled = false;
        return (...args) => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                fn(...args);
            });
        };
    };

    /* --------------------------------------------------------------------
       1. REVEAL ON SCROLL
       -------------------------------------------------------------------- */
    function initReveal() {
        const items = $$('[data-reveal], .reveal');

        if (reduceMotion || !('IntersectionObserver' in window)) {
            items.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, {
            rootMargin: '0px 0px -8% 0px',
            threshold: 0.08
        });

        items.forEach((el) => {
            if (el.classList.contains('is-visible')) return;
            observer.observe(el);
        });
    }

    /* --------------------------------------------------------------------
       2. HEADER / PROGRESS / BACK TO TOP
       -------------------------------------------------------------------- */
    function initScrollChrome() {
        const header = $('#siteHeader');
        const progress = $('#scrollProgress');
        const backToTop = $('#backToTop');

        const update = raf(() => {
            const y = window.scrollY || document.documentElement.scrollTop;
            const max = document.documentElement.scrollHeight - window.innerHeight;

            if (header) header.classList.toggle('is-scrolled', y > 20);
            if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
            if (backToTop) backToTop.classList.toggle('is-visible', y > 700);
        });

        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    }

    /* --------------------------------------------------------------------
       3. SCROLL SPY
       -------------------------------------------------------------------- */
    function initScrollSpy() {
        const links = $$('#navMenu .nav-link');

        const pairs = links
            .map((link) => {
                const id = link.getAttribute('href');
                if (!id || !id.startsWith('#')) return null;

                const section = document.querySelector(id);
                return section ? { link, section } : null;
            })
            .filter(Boolean);

        if (!pairs.length) return;

        const setActive = (activeLink) => {
            links.forEach((link) => {
                const isActive = link === activeLink;
                link.classList.toggle('is-active', isActive);

                if (isActive) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        };

        const update = raf(() => {
            const y = window.scrollY || document.documentElement.scrollTop;
            const line = y + window.innerHeight * 0.38;
            let active = null;

            pairs.forEach(({ link, section }) => {
                const rect = section.getBoundingClientRect();
                const top = rect.top + y;
                const bottom = top + rect.height;

                if (top <= line && bottom > line) active = link;
            });

            setActive(active);
        });

        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    }

    /* --------------------------------------------------------------------
       4. PARALLAX
       -------------------------------------------------------------------- */
    function initParallax() {
        if (reduceMotion || !finePointer) return;

        const portrait = $('.portrait');
        const glow = $('.hero-glow');
        const codeCard = $('.code-card');

        if (!portrait && !glow && !codeCard) return;

        const update = raf(() => {
            const y = window.scrollY || 0;
            if (y > window.innerHeight * 1.2) return;

            if (portrait) portrait.style.transform = `translate3d(0, ${y * 0.045}px, 0)`;
            if (codeCard) codeCard.style.transform = `translate3d(0, ${y * 0.09}px, 0)`;
            if (glow) glow.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
        });

        window.addEventListener('scroll', update, { passive: true });
        update();
    }

    /* --------------------------------------------------------------------
       5. TILT CARDS
       -------------------------------------------------------------------- */
    function initTilt() {
        if (reduceMotion || !finePointer) return;

        const cards = $$('.project, .lab-card');

        cards.forEach((card) => {
            const strength = 3.2;

            const onMove = (event) => {
                const rect = card.getBoundingClientRect();
                const px = (event.clientX - rect.left) / rect.width - 0.5;
                const py = (event.clientY - rect.top) / rect.height - 0.5;

                card.style.transform = `perspective(900px) rotateX(${(-py * strength).toFixed(2)}deg) rotateY(${(px * strength).toFixed(2)}deg)`;
            };

            const reset = () => {
                card.style.transform = '';
            };

            card.addEventListener('pointermove', onMove);
            card.addEventListener('pointerleave', reset);
            card.addEventListener('pointercancel', reset);
        });
    }

    /* --------------------------------------------------------------------
       6. COUNTERS
       -------------------------------------------------------------------- */
    function animateCounter(el) {
        const target = Number.parseFloat(el.dataset.count || '0');
        const suffix = el.dataset.suffix || '';

        if (!Number.isFinite(target)) return;

        if (reduceMotion) {
            el.textContent = `${target}${suffix}`;
            return;
        }

        const duration = 1300;
        const start = performance.now();

        const step = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(target * eased);

            el.textContent = `${value}${suffix}`;

            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = `${target}${suffix}`;
        };

        requestAnimationFrame(step);
    }

    function initCounters() {
        const counters = $$('.stat__value[data-count]');
        if (!counters.length) return;

        if (!('IntersectionObserver' in window)) {
            counters.forEach(animateCounter);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.6 });

        counters.forEach((el) => observer.observe(el));
    }

    /* --------------------------------------------------------------------
       7. CURSOR GLOW
       -------------------------------------------------------------------- */
    function initCursorGlow() {
        if (reduceMotion || !finePointer) return;

        const glow = $('#cursorGlow');
        if (!glow) return;

        let visible = false;

        const move = raf((event) => {
            glow.style.transform = `translate3d(${event.clientX - 220}px, ${event.clientY - 220}px, 0)`;

            if (!visible) {
                visible = true;
                glow.classList.add('is-visible');
            }
        });

        window.addEventListener('pointermove', move, { passive: true });

        document.addEventListener('pointerleave', () => {
            visible = false;
            glow.classList.remove('is-visible');
        });
    }

    /* --------------------------------------------------------------------
       8. SMOOTH ANCHOR SCROLL (offset untuk header)
       -------------------------------------------------------------------- */
    function initAnchorScroll() {
        const header = $('#siteHeader');

        const scrollToY = (targetY) => {
            const offset = header ? header.offsetHeight + 8 : 0;
            const top = Math.max(0, targetY - offset);

            if (lenis) {
                lenis.scrollTo(top);
                return;
            }

            window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
        };

        window.__smoothScrollTo = (targetY) => {
            if (typeof targetY !== 'number') return;

            if (lenis) {
                lenis.scrollTo(targetY);
                return;
            }

            window.scrollTo({ top: targetY, behavior: reduceMotion ? 'auto' : 'smooth' });
        };

        $$('a[href^="#"]').forEach((link) => {
            link.addEventListener('click', (event) => {
                const id = link.getAttribute('href');

                if (!id || id === '#') return;

                const target = document.querySelector(id);
                if (!target) return;

                event.preventDefault();

                const top = target.getBoundingClientRect().top + (window.scrollY || 0);
                scrollToY(top);

                if (history.replaceState) history.replaceState(null, '', id);
            });
        });
    }

    /* --------------------------------------------------------------------
       INIT
       -------------------------------------------------------------------- */
    function init() {
        initSmoothScroll();
        initReveal();
        initScrollChrome();
        initScrollSpy();
        initParallax();
        initTilt();
        initCounters();
        initCursorGlow();
        initAnchorScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Kalau konten di-render ulang, pasang lagi animasi untuk elemen baru.
    document.addEventListener('portfolio:rendered', () => {
        initReveal();
        initTilt();
        initCounters();
    });
})();
