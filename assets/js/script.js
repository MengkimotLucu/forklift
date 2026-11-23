/* Satria Mandiri Forklift — lightweight, accessible interactions. */
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger-btn');
    const nav = document.getElementById('nav-menu');

    const closeMenu = () => {
        hamburger?.classList.remove('active');
        nav?.classList.remove('active');
        hamburger?.setAttribute('aria-expanded', 'false');
    };

    if (hamburger && nav) {
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-controls', 'nav-menu');
        hamburger.addEventListener('click', () => {
            const opening = !nav.classList.contains('active');
            hamburger.classList.toggle('active', opening);
            nav.classList.toggle('active', opening);
            hamburger.setAttribute('aria-expanded', String(opening));
        });
        nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
        document.addEventListener('click', (event) => {
            if (!hamburger.contains(event.target) && !nav.contains(event.target)) closeMenu();
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMenu();
        });
    }

    document.querySelectorAll('.faq-item').forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (!question || !answer) return;

        const answerId = `faq-answer-${index + 1}`;
        question.setAttribute('role', 'button');
        question.setAttribute('tabindex', '0');
        question.setAttribute('aria-controls', answerId);
        question.setAttribute('aria-expanded', 'false');
        answer.id = answerId;
        answer.setAttribute('aria-hidden', 'true');

        const toggle = () => {
            const opening = !item.classList.contains('active');
            document.querySelectorAll('.faq-item.active').forEach((openItem) => {
                if (openItem === item) return;
                openItem.classList.remove('active');
                openItem.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
                openItem.querySelector('.faq-answer')?.setAttribute('aria-hidden', 'true');
            });
            item.classList.toggle('active', opening);
            question.setAttribute('aria-expanded', String(opening));
            answer.setAttribute('aria-hidden', String(!opening));
        };

        question.addEventListener('click', toggle);
        question.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggle();
            }
        });
    });

    const initTabs = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (!section) return;
        const buttons = [...section.querySelectorAll('.tab-btn')];
        const panels = [...section.querySelectorAll('.unit-tab-content')];
        const tabList = section.querySelector('.unit-tabs');
        tabList?.setAttribute('role', 'tablist');

        const activate = (button) => {
            const targetId = button.dataset.target;
            buttons.forEach((item) => {
                const selected = item === button;
                item.classList.toggle('active', selected);
                item.setAttribute('aria-selected', String(selected));
                item.tabIndex = selected ? 0 : -1;
            });
            panels.forEach((panel) => {
                const selected = panel.id === targetId;
                panel.classList.toggle('active', selected);
                panel.hidden = !selected;
            });
        };

        buttons.forEach((button, index) => {
            button.setAttribute('role', 'tab');
            button.setAttribute('aria-controls', button.dataset.target);
            button.addEventListener('click', () => activate(button));
            button.addEventListener('keydown', (event) => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                event.preventDefault();
                let nextIndex = index;
                if (event.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
                if (event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
                if (event.key === 'Home') nextIndex = 0;
                if (event.key === 'End') nextIndex = buttons.length - 1;
                buttons[nextIndex].focus();
                activate(buttons[nextIndex]);
            });
        });
        const initial = buttons.find((button) => button.classList.contains('active')) || buttons[0];
        if (initial) activate(initial);
    };

    initTabs('unit');
    initTabs('crane');

    // Halaman turunan: lompat sekali ke section relevan setelah tab aktif dibuka.
    const { scrollTarget, openTab } = document.body.dataset;
    const openPanel = openTab ? document.getElementById(openTab) : null;
    openPanel?.classList.add('active');
    if (scrollTarget) {
        const section = document.getElementById(scrollTarget.slice(1));
        const jump = () => section?.scrollIntoView();
        if (document.readyState === 'complete') jump();
        else window.addEventListener('load', jump, { once: true });
    }

    const langButton = document.querySelector('.lang-dropdown-btn');
    const langDropdown = document.querySelector('.lang-dropdown');
    if (langButton && langDropdown) {
        langButton.addEventListener('click', (event) => {
            event.stopPropagation();
            const opening = !langDropdown.classList.contains('active');
            langDropdown.classList.toggle('active', opening);
            langButton.setAttribute('aria-expanded', String(opening));
        });
        document.addEventListener('click', (event) => {
            if (!langDropdown.contains(event.target)) {
                langDropdown.classList.remove('active');
                langButton.setAttribute('aria-expanded', 'false');
            }
        });
    }

    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        const updateBackToTop = () => backToTop.classList.toggle('visible', window.scrollY > 500);
        window.addEventListener('scroll', updateBackToTop, { passive: true });
        updateBackToTop();
    }

    const year = document.getElementById('currentYear');
    if (year) year.textContent = String(new Date().getFullYear());
});
