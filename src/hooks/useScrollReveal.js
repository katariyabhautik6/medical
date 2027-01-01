import { useEffect } from 'react';

export function useScrollReveal(depKey) {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll(
        '.scroll-reveal, .product-card, .offering-tile, .category-card, .lab-concern-card, .trust-item, .page-card'
      )
    );
    const vh = window.innerHeight || 800;

    // Batch geometry reads BEFORE DOM writes to prevent layout thrashing on refresh/navigation
    const visibleFlags = targets.map((el) => el.getBoundingClientRect().top < vh + 40);

    targets.forEach((el, idx) => {
      el.classList.add('scroll-reveal');
      el.style.setProperty('--stagger-idx', String(idx % 5));
      if (visibleFlags[idx]) {
        el.classList.add('is-revealed');
      }
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
    );

    targets.forEach((el) => {
      if (!el.classList.contains('is-revealed')) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [depKey]);
}
