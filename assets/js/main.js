/* ==========================================================================
   Alif Bariq — Portfolio
   main.js — render konten dari data.js + navigasi + form kontak
   ========================================================================== */
(() => {
    'use strict';

    const $  = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const icons = {
        email: 'bi-envelope',
        whatsapp: 'bi-whatsapp',
        github: 'bi-github',
        instagram: 'bi-instagram'
    };

    /* --------------------------------------------------------------------
       1. RENDER: HERO STATS
       -------------------------------------------------------------------- */
    function renderStats(items) {
        const mount = $('#heroStats');
        if (!mount) return;

        mount.innerHTML = items.map((item) => `
            <div class="stat">
                <dt class="stat__value" data-count="${item.value}" data-suffix="${item.suffix || ''}">0${item.suffix || ''}</dt>
                <dd class="stat__label">${item.label}</dd>
            </div>
        `).join('');
    }

    /* --------------------------------------------------------------------
       2. RENDER: ABOUT + SKILLS
       -------------------------------------------------------------------- */
    function renderAbout(items) {
        const mount = $('#aboutCards');
        if (!mount) return;

        mount.innerHTML = items.map((item, i) => `
            <article class="about-card reveal">
                <div class="about-card__top">
                    <span class="about-card__num">${String(i + 1).padStart(2, '0')}</span>
                    <i class="bi ${item.icon} about-card__icon" aria-hidden="true"></i>
                </div>
                <h3 class="about-card__title">${item.title}</h3>
                <p class="about-card__desc">${item.desc}</p>
            </article>
        `).join('');
    }

    function renderSkills(items) {
        const mount = $('#skillList');
        if (!mount) return;

        mount.innerHTML = items.map((skill) => `<span class="chip">${skill}</span>`).join('');
    }

    function renderMotto(motto) {
        if (!motto) return;

        const quote = $('#aboutMotto');
        const note = $('#aboutMottoNote');

        if (quote) {
            const safe = String(motto.text).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
            quote.innerHTML = `“${safe.replace(/measurable risk/i, '<em>measurable risk</em>')}”`;
        }

        if (note) note.textContent = motto.note;
    }

    /* --------------------------------------------------------------------
       3. RENDER: PROJECTS
       -------------------------------------------------------------------- */
    function projectMedia(item) {
        if (item.img) {
            const loading = item.featured ? 'eager' : 'lazy';
            return `<img src="${item.img}" alt="Tampilan ${item.title}" loading="${loading}" decoding="async">`;
        }

        if (item.cover === 'sipadu') {
            return `
                <div class="cover cover--sipadu">
                    <span class="cover__grid" aria-hidden="true"></span>
                    <i class="bi bi-megaphone-fill cover__icon" aria-hidden="true"></i>
                    <span class="cover__word">SIPADU</span>
                    <span class="cover__sub">Sistem Pengaduan Sekolah</span>
                </div>`;
        }

        return `
            <div class="cover cover--portfolio">
                <span class="cover__word">AB<span>.</span></span>
                <span class="cover__sub">Portfolio v3</span>
                <span class="cover__lines" aria-hidden="true"><i></i><i></i><i></i></span>
            </div>`;
    }

    function projectActions(item) {
        const actions = [];

        if (item.live && /^https?:/i.test(item.live)) {
            actions.push(`
                <a class="btn btn--primary btn--sm" href="${item.live}" target="_blank" rel="noopener noreferrer">
                    Lihat situs <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                </a>`);
        }

        if (item.repo) {
            actions.push(`
                <a class="btn btn--ghost btn--sm" href="${item.repo}" target="_blank" rel="noopener noreferrer">
                    Kode sumber
                </a>`);
        }

        return actions.length ? `<div class="project__actions">${actions.join('')}</div>` : '';
    }

    function renderProjects(items) {
        const mount = $('#projectGrid');
        if (!mount) return;

        mount.innerHTML = items.map((item) => `
            <article class="project${item.featured ? ' project--featured' : ''} reveal">
                <div class="project__media">
                    ${projectMedia(item)}
                    <span class="project__badge">${item.badge || item.category}</span>
                </div>

                <div class="project__body">
                    <div class="project__meta">
                        <span>${item.year}</span>
                        <span>${item.category}</span>
                    </div>

                    <h3 class="project__title">${item.title}</h3>
                    <p class="project__desc">${item.desc}</p>

                    ${item.metrics ? `
                        <ul class="project__metrics">
                            ${item.metrics.map((m) => `
                                <li><span>${m.k}</span><strong>${m.v}</strong></li>
                            `).join('')}
                        </ul>` : ''}

                    <div class="tags">
                        ${item.stack.map((tech) => `<span class="tag">${tech}</span>`).join('')}
                    </div>

                    ${projectActions(item)}
                </div>
            </article>
        `).join('');
    }

    /* --------------------------------------------------------------------
       4. RENDER: LAB
       -------------------------------------------------------------------- */
    function renderLab(items) {
        const mount = $('#labGrid');
        if (!mount) return;

        mount.innerHTML = items.map((item) => `
            <article class="lab-card reveal">
                <div class="lab-card__media">
                    ${item.img
                        ? `<img src="${item.img}" alt="${item.title}" loading="lazy" decoding="async">`
                        : `<div class="lab-card__logos">
                               ${item.logos.map((logo, i) => `<img src="${logo}" alt="AI tool ${i + 1}" loading="lazy" decoding="async">`).join('')}
                           </div>`}
                    <span class="lab-card__kicker">${item.kicker}</span>
                </div>
                <div class="lab-card__body">
                    <h3 class="lab-card__title">${item.title}</h3>
                    <p class="lab-card__desc">${item.desc}</p>
                    <div class="tags">
                        ${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </article>
        `).join('');
    }

    /* --------------------------------------------------------------------
       5. RENDER: CERTIFICATES
       -------------------------------------------------------------------- */
    function renderCertificates(items) {
        const mount = $('#certificateGrid');
        if (!mount) return;

        mount.innerHTML = items.map((item) => `
            <article class="cert reveal">
                <a class="cert__media" href="${item.link}" target="_blank" rel="noopener noreferrer" aria-label="Lihat sertifikat ${item.title}">
                    <img src="${item.img}" alt="Sertifikat ${item.title}" loading="lazy" decoding="async">
                    <span class="cert__year">${item.year}</span>
                    <span class="cert__zoom"><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i></span>
                </a>
                <div class="cert__body">
                    <h3 class="cert__title">${item.title}</h3>
                    <p class="cert__desc">${item.desc}</p>
                    <a class="link-arrow" href="${item.link}" target="_blank" rel="noopener noreferrer">
                        Lihat sertifikat <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
                    </a>
                </div>
            </article>
        `).join('');
    }

    /* --------------------------------------------------------------------
       6. RENDER: HOBBY
       -------------------------------------------------------------------- */
    function renderHobby(data) {
        const cap = $('#hobbyCap');
        const quote = $('#hobbyQuote');
        const mount = $('#hobiCards');

        if (cap) cap.textContent = data.feature.cap;
        if (quote) quote.textContent = data.quote;

        if (!mount) return;

        mount.innerHTML = data.cards.map((card, i) => `
            <figure class="hobby-card${card.featured ? ' hobby-card--featured' : ''} reveal">
                <img src="${card.img}" alt="${card.title}" loading="lazy" decoding="async">
                <figcaption>
                    <div>
                        <h3>${card.title}</h3>
                        <p>${card.desc}</p>
                    </div>
                    <span class="hobby-card__index">${String(i + 1).padStart(2, '0')}</span>
                </figcaption>
            </figure>
        `).join('');
    }

    /* --------------------------------------------------------------------
       7. RENDER: CONTACT + FOOTER + MARQUEE
       -------------------------------------------------------------------- */
    function renderContact(info) {
        const list = $('#contactLinks');
        const social = $('#footerSocial');

        const links = [
            { icon: icons.email, label: info.email, href: `mailto:${info.email}`, external: false },
            { icon: icons.whatsapp, label: `WhatsApp · ${info.whatsappLabel}`, href: info.whatsapp, external: true },
            { icon: icons.github, label: 'github.com/bariqal38-Fx', href: info.github, external: true },
            { icon: icons.instagram, label: '@alifbariqq', href: info.instagram, external: true }
        ];

        if (list) {
            list.innerHTML = links.map((link) => `
                <li>
                    <a href="${link.href}"${link.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
                        <i class="bi ${link.icon}" aria-hidden="true"></i>
                        <span>${link.label}</span>
                        <i class="bi bi-arrow-up-right link-arrow-icon" aria-hidden="true"></i>
                    </a>
                </li>
            `).join('');
        }

        if (social) {
            social.innerHTML = links.map((link) => `
                <a href="${link.href}"${link.external ? ' target="_blank" rel="noopener noreferrer"' : ''} aria-label="${link.label}">
                    <i class="bi ${link.icon}" aria-hidden="true"></i>
                </a>
            `).join('');
        }
    }

    function renderMarquee(items) {
        const mount = $('#marqueeTrack');
        if (!mount) return;

        const chunk = items
            .map((item) => `<span>${item}</span><i class="bi bi-asterisk" aria-hidden="true"></i>`)
            .join('');

        mount.innerHTML = chunk + chunk;
    }

    /* --------------------------------------------------------------------
       8. TYPING EFFECT
       -------------------------------------------------------------------- */
    function initTyping() {
        const el = $('#typingText');
        if (!el) return;

        const roles = PORTFOLIO.roles;

        if (reduceMotion) {
            el.textContent = roles[0];
            return;
        }

        let role = 0;
        let char = 0;
        let deleting = false;

        const tick = () => {
            const word = roles[role];
            let delay;

            if (deleting) {
                char = Math.max(0, char - 1);
                el.textContent = word.slice(0, char);

                if (char === 0) {
                    deleting = false;
                    role = (role + 1) % roles.length;
                    delay = 350;
                } else {
                    delay = 30;
                }
            } else {
                char = Math.min(word.length, char + 1);
                el.textContent = word.slice(0, char);

                if (char === word.length) {
                    deleting = true;
                    delay = 1900;
                } else {
                    delay = 65;
                }
            }

            setTimeout(tick, delay);
        };

        tick();
    }

    /* --------------------------------------------------------------------
       9. NAVIGATION
       -------------------------------------------------------------------- */
    function initNav() {
        const toggle = $('#navToggle');
        const nav = $('#navMenu');

        if (toggle && nav) {
            const main = $('#main');
            const footer = $('.site-footer');
            let lastFocused = null;

            const focusables = () => [toggle, ...$$('a', nav)]
                .filter((el) => el && el.offsetParent !== null);

            const setOpen = (open, restoreFocus = false) => {
                const wasOpen = nav.classList.contains('is-open');

                nav.classList.toggle('is-open', open);
                toggle.classList.toggle('is-open', open);
                toggle.setAttribute('aria-expanded', String(open));
                toggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
                document.body.classList.toggle('nav-open', open);

                if (open && !wasOpen) lastFocused = document.activeElement;

                if (main) main.inert = open;
                if (footer) footer.inert = open;

                if (open) {
                    requestAnimationFrame(() => {
                        const first = $('a', nav);
                        if (first) first.focus();
                    });
                } else if (restoreFocus) {
                    const target = lastFocused && lastFocused !== document.body && typeof lastFocused.focus === 'function'
                        ? lastFocused
                        : toggle;
                    target.focus();
                }
            };

            toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open'), true));

            $$('a', nav).forEach((link) => link.addEventListener('click', () => {
                setOpen(false);

                // Pindahkan fokus ke section tujuan, bukan ke link yang sudah tersembunyi.
                const id = link.getAttribute('href');
                if (!id || !id.startsWith('#')) return;

                const target = document.querySelector(id);
                if (!target) return;

                target.setAttribute('tabindex', '-1');
                requestAnimationFrame(() => target.focus({ preventScroll: true }));
            }));

            document.addEventListener('keydown', (event) => {
                if (!nav.classList.contains('is-open')) return;

                if (event.key === 'Escape') {
                    setOpen(false, true);
                    return;
                }

                if (event.key !== 'Tab') return;

                const items = focusables();
                if (!items.length) return;

                const first = items[0];
                const last = items[items.length - 1];

                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            });

            // Tap di luar menu menutup menu.
            document.addEventListener('click', (event) => {
                if (!nav.classList.contains('is-open')) return;
                if (event.target.closest('.site-header')) return;
                setOpen(false);
            });

            // Kalau layar dibesarkan ke desktop, tutup menu mobile.
            window.addEventListener('resize', () => {
                if (window.innerWidth > 860 && nav.classList.contains('is-open')) setOpen(false);
            });
        }

        const backToTop = $('#backToTop');

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                if (window.__smoothScrollTo) {
                    window.__smoothScrollTo(0);
                    return;
                }

                window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
            });
        }
    }

    /* --------------------------------------------------------------------
       10. CONTACT FORM
       -------------------------------------------------------------------- */
    function initContactForm() {
        const form = $('#contactForm');
        if (!form) return;

        const alertBox = $('#formAlert');
        const submitBtn = $('#submitBtn');
        const loadingBtn = $('#loadingBtn');

        const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxt4C8BLiTquEDwsxknOQgOFcZB86S5c0M__zYsrjs4l40O6CZehs8lbWp42feWeFSX7g/exec';

        const showAlert = (type, message) => {
            if (!alertBox) return;
            alertBox.className = `form-alert form-alert--${type}`;
            alertBox.textContent = message;
            alertBox.hidden = false;
        };

        form.addEventListener('submit', (event) => {
            event.preventDefault();

            // Honeypot: kalau terisi, hampir pasti bot. Pura-pura sukses.
            const honeypot = form.elements.website;
            if (honeypot && honeypot.value.trim() !== '') {
                showAlert('success', 'Pesan Anda telah terkirim. Terima kasih!');
                form.reset();
                return;
            }

            if (alertBox) alertBox.hidden = true;

            if (submitBtn) submitBtn.classList.add('is-hidden');
            if (loadingBtn) loadingBtn.classList.remove('is-hidden');

            fetch(SCRIPT_URL, { method: 'POST', body: new FormData(form) })
                .then(() => {
                    showAlert('success', 'Pesan Anda telah terkirim. Terima kasih!');
                    form.reset();
                })
                .catch(() => {
                    showAlert('error', 'Terjadi kesalahan. Silakan coba lagi atau hubungi WhatsApp.');
                })
                .finally(() => {
                    if (loadingBtn) loadingBtn.classList.add('is-hidden');
                    if (submitBtn) submitBtn.classList.remove('is-hidden');
                });
        });
    }

    /* --------------------------------------------------------------------
       INIT
       -------------------------------------------------------------------- */
    function init() {
        renderStats(PORTFOLIO.stats);
        renderAbout(PORTFOLIO.about);
        renderMotto(PORTFOLIO.motto);
        renderSkills(PORTFOLIO.skills);
        renderProjects(PORTFOLIO.projects);
        renderLab(PORTFOLIO.lab);
        renderCertificates(PORTFOLIO.certificates);
        renderHobby(PORTFOLIO.hobi);
        renderContact(PORTFOLIO.contact);
        renderMarquee(PORTFOLIO.skills);

        initNav();
        initTyping();
        initContactForm();

        const yearEl = $('#year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();

        document.dispatchEvent(new CustomEvent('portfolio:rendered'));
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
