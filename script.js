document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const root = document.documentElement;

    const updateThemeIcon = () => {
        if (!themeIcon) return;
        const isDark = root.getAttribute('data-theme') === 'dark';
        themeIcon.innerHTML = isDark ? '&#9788;' : '&#9790;';
    };

    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = root.getAttribute('data-theme') === 'dark';
            const nextTheme = isDark ? 'light' : 'dark';
            if (nextTheme === 'dark') {
                root.setAttribute('data-theme', 'dark');
            } else {
                root.removeAttribute('data-theme');
            }
            localStorage.setItem('theme', nextTheme);
            updateThemeIcon();
        });
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Scroll spy for in-page section links
    const sectionLinks = Array.from(document.querySelectorAll('.nav-link')).filter(link => {
        const href = link.getAttribute('href') || '';
        return href.startsWith('#');
    });

    if (sectionLinks.length > 0) {
        const sections = sectionLinks
            .map(link => document.querySelector(link.getAttribute('href')))
            .filter(Boolean);

        const onScroll = () => {
            const scrollPos = window.scrollY + 140;
            let activeId = '';

            sections.forEach(section => {
                if (section.offsetTop <= scrollPos) {
                    activeId = `#${section.id}`;
                }
            });

            sectionLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === activeId);
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // Expandable experience roles & responsibilities
    document.querySelectorAll('.exp-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const details = btn.nextElementSibling;
            if (!details) return;
            const isOpen = details.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(isOpen));
            btn.innerHTML = isOpen
                ? 'Hide roles &amp; responsibilities &uarr;'
                : 'View roles &amp; responsibilities &darr;';
        });
    });

    // Expandable writing notes on blog.html
    document.querySelectorAll('.read-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const body = btn.nextElementSibling;
            if (!body) return;
            const isOpen = body.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(isOpen));
            btn.innerHTML = isOpen ? 'Close note &uarr;' : 'Read note &darr;';
        });
    });

    // Expandable report sections on project pages
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.accordion-item');
            if (!item) return;
            const isOpen = item.classList.toggle('open');
            trigger.setAttribute('aria-expanded', String(isOpen));
            const icon = trigger.querySelector('.accordion-icon');
            if (icon) icon.textContent = isOpen ? '−' : '+';
        });
    });

    const expandAllBtn = document.getElementById('expand-all-btn');
    const collapseAllBtn = document.getElementById('collapse-all-btn');

    if (expandAllBtn) {
        expandAllBtn.addEventListener('click', () => {
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.add('open');
                const trigger = item.querySelector('.accordion-trigger');
                const icon = item.querySelector('.accordion-icon');
                if (trigger) trigger.setAttribute('aria-expanded', 'true');
                if (icon) icon.textContent = '−';
            });
        });
    }

    if (collapseAllBtn) {
        collapseAllBtn.addEventListener('click', () => {
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('open');
                const trigger = item.querySelector('.accordion-trigger');
                const icon = item.querySelector('.accordion-icon');
                if (trigger) trigger.setAttribute('aria-expanded', 'false');
                if (icon) icon.textContent = '+';
            });
        });
    }

    // Tap-to-enlarge lightbox for report figures & graphs
    const figures = document.querySelectorAll('.report-figure img');
    if (figures.length > 0) {
        const lightbox = document.createElement('div');
        lightbox.className = 'figure-lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.innerHTML = `
            <button type="button" class="figure-lightbox-close" aria-label="Close figure">&times;</button>
            <img src="" alt="">
            <div class="figure-lightbox-caption"></div>
        `;
        document.body.appendChild(lightbox);

        const lbImg = lightbox.querySelector('img');
        const lbCaption = lightbox.querySelector('.figure-lightbox-caption');
        const lbClose = lightbox.querySelector('.figure-lightbox-close');

        const closeLightbox = () => {
            lightbox.classList.remove('open');
            document.body.style.overflow = '';
        };

        figures.forEach(img => {
            img.addEventListener('click', () => {
                lbImg.src = img.src;
                lbImg.alt = img.alt;
                const cap = img.closest('.report-figure')?.querySelector('figcaption');
                lbCaption.textContent = cap ? cap.textContent : img.alt;
                lightbox.classList.add('open');
                document.body.style.overflow = 'hidden';
            });
        });

        lbClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('open')) {
                closeLightbox();
            }
        });
    }
});
