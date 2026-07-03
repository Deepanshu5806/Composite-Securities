/* ============================================================
   COMPOSITE SECURITIES — GLOBAL JS
   ============================================================ */

// ==================== TICKER (TradingView Widget) ====================
// Ticker is now powered by TradingView Ticker Tape widget embedded in HTML.
// Always uses dark theme with black background ribbon.

// ==================== NAVBAR SCROLL ====================
function initNavbar(){
    const nav = document.getElementById('navbar');
    if(!nav) return;
    window.addEventListener('scroll',()=>{
        nav.classList.toggle('scrolled', window.scrollY > 60);
    });
    // trigger on load
    nav.classList.toggle('scrolled', window.scrollY > 60);
}

// ==================== MOBILE NAV ====================
function initMobileNav(){
    const toggle = document.getElementById('mobileToggle');
    const overlay = document.getElementById('mobileNav');
    const close = document.getElementById('mobileClose');
    if(!toggle || !overlay) return;
    toggle.addEventListener('click',()=> overlay.classList.add('open'));
    if(close) close.addEventListener('click',()=> overlay.classList.remove('open'));
    overlay.querySelectorAll('a').forEach(a=>{
        a.addEventListener('click',()=> overlay.classList.remove('open'));
    });
}

// ==================== COUNTER ANIMATION ====================
function animateCounters(){
    document.querySelectorAll('[data-count]').forEach(el=>{
        if(el.dataset.animated) return;
        const rect = el.getBoundingClientRect();
        if(rect.top > window.innerHeight || rect.bottom < 0) return;
        el.dataset.animated = 'true';
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const isRaw = el.dataset.raw === 'true';
        const duration = 2000;
        const start = performance.now();
        function update(now){
            const p = Math.min((now-start)/duration,1);
            const eased = 1-Math.pow(1-p,3);
            const cur = Math.floor(eased*target);
            if(isRaw) el.textContent = prefix+cur+suffix;
            else if(target>=1000) el.textContent = prefix+cur.toLocaleString('en-IN')+suffix;
            else el.textContent = prefix+cur+suffix;
            if(p<1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// ==================== SCROLL REVEAL ====================
function revealElements(){
    document.querySelectorAll('.reveal').forEach(el=>{
        const rect = el.getBoundingClientRect();
        if(rect.top < window.innerHeight - 60) el.classList.add('visible');
    });
    animateCounters();
}

// ==================== CURSOR GLOW ====================
function initCursorGlow(){
    const g = document.getElementById('cursorGlow');
    if(!g) return;
    document.addEventListener('mousemove',e=>{
        g.style.left = e.clientX+'px';
        g.style.top = e.clientY+'px';
    });
}

// ==================== ACTIVE NAV LINK ====================
function setActiveNav(){
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a=>{
        const href = a.getAttribute('href').split('/').pop();
        if(href === path) a.classList.add('active');
        else a.classList.remove('active');
    });
}

// ==================== THEME TOGGLE ====================
function initTheme(){
    const root = document.documentElement;
    // Check saved preference, then system preference
    const saved = localStorage.getItem('cs-theme');
    if(saved){
        root.setAttribute('data-theme', saved);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
    updateToggleIcon();

    // Listen for system preference changes (if no saved pref)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e=>{
        if(!localStorage.getItem('cs-theme')){
            root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
            updateToggleIcon();
        }
    });
}

function updateToggleIcon(){
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    document.querySelectorAll('.theme-toggle .toggle-thumb i').forEach(i=>{
        i.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
    });
}

function toggleTheme(){
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') !== 'light';
    const next = isDark ? 'light' : 'dark';

    // Enable transition class
    root.setAttribute('data-theme-transitioning','');
    root.setAttribute('data-theme', next);
    localStorage.setItem('cs-theme', next);
    updateToggleIcon();

    // Remove transition class after animation completes
    setTimeout(()=> root.removeAttribute('data-theme-transitioning'), 450);
}

function bindThemeToggle(){
    document.querySelectorAll('.theme-toggle').forEach(btn=>{
        btn.addEventListener('click', toggleTheme);
    });
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded',()=>{
    initNavbar();
    initMobileNav();
    initCursorGlow();
    setActiveNav();
    initTheme();
    bindThemeToggle();
    revealElements();
    window.addEventListener('scroll', revealElements);
});
