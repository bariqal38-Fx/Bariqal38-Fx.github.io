/* ==========================================================================
   ALIF BARIQ — MOTION LAYER
   --------------------------------------------------------------------------
   Semua efek interaksi tambahan. Tidak menyentuh data maupun struktur konten:
   hanya memecah judul, memberi stagger, kursor kustom, parallax, magnetik.
   ========================================================================== */
(() => {
    'use strict';

    const doc = document;
    const root = doc.documentElement;

    const $ = (selector, context = doc) => context.querySelector(selector);
    const $$ = (selector, context = doc) => Array.from(context.querySelectorAll(selector));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const supportsTranslate = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('translate', '1px');

    if (reduceMotion) return;

    root.classList.add('motion');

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
       1. JUDUL: PECAH JADI KATA + MASK
       -------------------------------------------------------------------- */
    function splitTitles() {
        $$('.section-title').forEach((el) => {
            if (el.dataset.split === 'done') return;
            el.dataset.split = 'done';

            const fragment = doc.createDocumentFragment();
            let index = 0;

            const walk = (source, target) => {
                Array.from(source.childNodes).forEach((node) => {
                    if (node.nodeType === Node.TEXT_NODE) {
                        const parts = node.textContent.split(/(\s+)/);

                        parts.forEach((part) => {
                            if (!part) return;

                            if (/^\s+$/.test(part)) {
                                target.appendChild(doc.createTextNode(part));
                                return;
                            }

                            const word = doc.createElement('span');
                            word.className = 'word';

                            const inner = doc.createElement('span');
                            inner.textContent = part;
                            inner.style.setProperty('--i', String(index));
                            index += 1;

                            word.appendChild(inner);
                            target.appendChild(word);
                        });

                        return;
                    }

                    if (node.nodeType !== Node.ELEMENT_NODE) return;

                    if (node.tagName === 'BR') {
                        target.appendChild(doc.createElement('br'));
                        return;
                    }

                    const clone = node.cloneNode(false);
                    walk(node, clone);
                    target.appendChild(clone);
                });
            };

            walk(el, fragment);
            el.replaceChildren(fragment);
            el.classList.add('split-title');
        });
    }

    /* --------------------------------------------------------------------
       2. STAGGER KARTU
       -------------------------------------------------------------------- */
    function applyStagger() {
        const groups = ['.about-cards', '.project-grid', '.lab-grid', '.cert-grid', '.hobby-grid'];

        groups.forEach((selector) => {
            const parent = $(selector);
            if (!parent) return;

            Array.from(parent.children).forEach((child, i) => {
                if (!child.classList.contains('reveal')) return;
                child.style.setProperty('--stagger', `${Math.min(i * 85, 420)}ms`);
            });
        });
    }

    /* --------------------------------------------------------------------
       3. SKILL CHIPS
       -------------------------------------------------------------------- */
    function initSkills() {
        const skills = $('.skills');
        if (!skills || skills.dataset.motion === 'done') return;
        skills.dataset.motion = 'done';

        Array.from(skills.children).forEach((chip, i) => {
            chip.style.setProperty('--i', String(i));
        });

        if (!('IntersectionObserver' in window)) {
            skills.classList.add('is-in');
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                skills.classList.add('is-in');
                observer.disconnect();
            });
        }, { threshold: 0.25 });

        observer.observe(skills);
    }

    /* --------------------------------------------------------------------
       4. HERO INTRO
       -------------------------------------------------------------------- */
    function initIntro() {
        if (!root.classList.contains('intro')) return;

        const finish = () => root.classList.remove('intro');
        window.setTimeout(finish, 2800);

        // Kalau tab disembunyikan saat animasi, langsung selesaikan.
        doc.addEventListener('visibilitychange', () => {
            if (doc.visibilityState === 'hidden') finish();
        }, { once: true });
    }

    /* --------------------------------------------------------------------
       5. KURSOR KUSTOM
       -------------------------------------------------------------------- */
    function initCursor() {
        if (!finePointer) return;
        if ($('.cursor-dot')) return;

        const dot = doc.createElement('div');
        dot.className = 'cursor-dot';
        dot.setAttribute('aria-hidden', 'true');

        const ring = doc.createElement('div');
        ring.className = 'cursor-ring';
        ring.setAttribute('aria-hidden', 'true');

        const label = doc.createElement('span');
        label.className = 'cursor-label';
        ring.appendChild(label);

        doc.body.append(dot, ring);

        let mx = window.innerWidth / 2;
        let my = window.innerHeight / 2;
        let rx = mx;
        let ry = my;
        let visible = false;

        const show = () => {
            if (visible) return;
            visible = true;
            rx = mx;
            ry = my;
            dot.style.opacity = '1';
            ring.style.opacity = '1';
            doc.body.classList.add('cursor-on');
        };

        const hide = () => {
            visible = false;
            dot.style.opacity = '0';
            ring.style.opacity = '0';
            doc.body.classList.remove('cursor-on');
        };

        window.addEventListener('pointermove', (event) => {
            mx = event.clientX;
            my = event.clientY;
            show();
        }, { passive: true });

        doc.addEventListener('mouseleave', hide);
        window.addEventListener('blur', hide);

        doc.addEventListener('pointerdown', () => doc.body.classList.add('cursor-press'));
        doc.addEventListener('pointerup', () => doc.body.classList.remove('cursor-press'));

        const loop = () => {
            rx += (mx - rx) * 0.18;
            ry += (my - ry) * 0.18;

            dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
            ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) translate(-50%, -50%)`;

            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);

        // Ubah mode kursor sesuai elemen yang disentuh.
        doc.addEventListener('pointerover', (event) => {
            const target = event.target;
            if (!(target instanceof Element)) return;

            const media = target.closest('.project__media, .cert__media, .hobby-card');

            if (media) {
                ring.dataset.mode = 'view';
                label.textContent = media.classList.contains('cert__media') ? 'Buka' : 'Lihat';
                return;
            }

            if (target.closest('a, button, .tag, .chip')) {
                ring.dataset.mode = 'link';
                label.textContent = '';
                return;
            }

            delete ring.dataset.mode;
            label.textContent = '';
        });
    }

    /* --------------------------------------------------------------------
       6. TOMBOL MAGNETIK
       -------------------------------------------------------------------- */
    function initMagnetic() {
        if (!finePointer) return;

        $$('.btn, .header-cta, .nav-toggle, .social a').forEach((el) => {
            if (el.dataset.magnetic === 'done') return;
            el.dataset.magnetic = 'done';
            el.classList.add('magnetic');

            const strength = el.classList.contains('btn--primary') ? 7 : 5;

            el.addEventListener('pointermove', (event) => {
                const rect = el.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;

                el.style.transform = `translate3d(${(x * strength * 2).toFixed(2)}px, ${(y * strength * 2).toFixed(2)}px, 0)`;
            });

            el.addEventListener('pointerleave', () => {
                el.style.transform = '';
            });

            el.addEventListener('blur', () => {
                el.style.transform = '';
            });
        });
    }

    /* --------------------------------------------------------------------
       7. SPOTLIGHT KARTU
       -------------------------------------------------------------------- */
    function initSpotlight() {
        if (!finePointer) return;

        $$('.project, .lab-card, .cert').forEach((card) => {
            if (card.dataset.spotlight === 'done') return;
            card.dataset.spotlight = 'done';
            card.classList.add('spotlight');

            card.addEventListener('pointermove', (event) => {
                const rect = card.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width) * 100;
                const y = ((event.clientY - rect.top) / rect.height) * 100;

                card.style.setProperty('--mx', `${x.toFixed(1)}%`);
                card.style.setProperty('--my', `${y.toFixed(1)}%`);
            });
        });
    }

    /* --------------------------------------------------------------------
       8. PARALLAX GAMBAR
       -------------------------------------------------------------------- */
    let mediaEls = [];

    function collectMedia() {
        mediaEls = $$('.hobby-card img, .hobby-feature__media img');
    }

    function updateMedia() {
        if (!supportsTranslate) return;

        const vh = window.innerHeight;

        mediaEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.bottom < -120 || rect.top > vh + 120) return;

            const progress = (vh - rect.top) / (vh + rect.height);
            const shift = (progress - 0.5) * -18;

            el.style.translate = `0 ${shift.toFixed(2)}px`;
        });
    }

    function initMediaParallax() {
        if (!supportsTranslate) return;

        collectMedia();
        const update = raf(updateMedia);

        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    }

    /* --------------------------------------------------------------------
       9. INIT
       -------------------------------------------------------------------- */
    function boot() {
        splitTitles();
        applyStagger();
        initSkills();
        initIntro();
        initCursor();
        initMagnetic();
        initSpotlight();
        initMediaParallax();
    }

    if (doc.readyState === 'loading') {
        doc.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }

    // Konten di-render ulang (mis. dari data.js) → pasang lagi.
    doc.addEventListener('portfolio:rendered', () => {
        splitTitles();
        applyStagger();
        initSkills();
        initMagnetic();
        initSpotlight();
        collectMedia();
        updateMedia();
    });
})();
