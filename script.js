document.addEventListener('DOMContentLoaded', () => {

    // --- 1. THEME TOGGLE (Dark/Light Mode) ---
    const themeBtn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    
    // Verifica preferência salva ou do sistema
    const savedTheme = localStorage.getItem('vivafit-theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        root.setAttribute('data-theme', savedTheme);
    } else if (systemDark) {
        root.setAttribute('data-theme', 'dark');
    } else {
        root.setAttribute('data-theme', 'light');
    }

    themeBtn.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        root.setAttribute('data-theme', newTheme);
        localStorage.setItem('vivafit-theme', newTheme);
    });

    // --- 2. DYNAMIC TAB SYSTEM (Público-alvo) ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove ativação de todos
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Ativa o clicado
            btn.classList.add('active');
            const targetId = `pane-${btn.getAttribute('data-target')}`;
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- 3. SCROLL REVEAL ANIMATIONS (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal-zone');
    
    const revealOptions = {
        threshold: 0.15, // Aciona quando 15% do elemento está visível
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Anima apenas uma vez
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });
    
});
