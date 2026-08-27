// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// Case Study Section Animation
const desktopSrc = {
  before: "images/website_before_full.jpeg",
  after: "images/website_after_full.jpeg"
};
const mobileSrc = {
  before: "images/website_before_full_mobile.jpeg",
  after: "images/website_after_full_mobile.jpeg"
};

const beforeImg = document.getElementById('beforeImg');
const afterImg = document.getElementById('afterImg');
const beforeFrame = document.getElementById('beforeFrame');
const afterFrame = document.getElementById('afterFrame');
const cols = document.getElementById('cols');
const syncBox = document.getElementById('syncScroll');
const tabBtns = document.querySelectorAll('.tab-btn');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const view = btn.dataset.view;
    beforeFrame.scrollTop = 0;
    afterFrame.scrollTop = 0;
    if (view === 'mobile') {
      beforeImg.src = mobileSrc.before;
      afterImg.src = mobileSrc.after;
      cols.classList.add('mobile-mode');
    } else {
      beforeImg.src = desktopSrc.before;
      afterImg.src = desktopSrc.after;
      cols.classList.remove('mobile-mode');
    }
  });
});

let syncing = false;
function syncPair(source, target) {
  source.addEventListener('scroll', () => {
    if (!syncBox.checked || syncing) return;
    syncing = true;
    const ratio = source.scrollTop / (source.scrollHeight - source.clientHeight || 1);
    target.scrollTop = ratio * (target.scrollHeight - target.clientHeight);
    requestAnimationFrame(() => { syncing = false; });
  });
}
syncPair(beforeFrame, afterFrame);
syncPair(afterFrame, beforeFrame);

// Scroll-reveal animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.case-study-content, .case-study-cta').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    observer.observe(el);
});