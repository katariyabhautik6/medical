export function animateFlyToCart(triggerEl) {
  const cartBtn = document.getElementById('cartBtn');
  const cartBadge = document.getElementById('cartCountBadge');
  if (!triggerEl || !cartBtn) return;

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const card = triggerEl.closest('.product-card, .product-detail-grid, .page-card');
  const sourceImg = card ? card.querySelector('img') : null;
  if (!sourceImg) return;

  const startRect = sourceImg.getBoundingClientRect();
  const endRect = cartBtn.getBoundingClientRect();
  if (!startRect.width || !endRect.width) return;

  const clone = document.createElement('img');
  clone.src = sourceImg.currentSrc || sourceImg.src;
  clone.className = 'flying-cart-img';
  const startW = Math.min(82, startRect.width);
  const startH = Math.min(82, startRect.height);
  const startX = startRect.left + (startRect.width - startW) / 2;
  const startY = startRect.top + (startRect.height - startH) / 2;

  clone.style.left = startX + 'px';
  clone.style.top = startY + 'px';
  clone.style.width = startW + 'px';
  clone.style.height = startH + 'px';
  clone.style.opacity = '0.98';
  document.body.appendChild(clone);

  const endX = endRect.left + endRect.width / 2 - startW / 2;
  const endY = endRect.top + endRect.height / 2 - startH / 2;
  const dx = endX - startX;
  const dy = endY - startY;

  const anim = clone.animate(
    [
      { transform: 'translate(0px, 0px) scale(1) rotate(0deg)', opacity: 0.98 },
      { transform: `translate(${dx * 0.48}px, ${Math.min(-85, dy * 0.55)}px) scale(0.76) rotate(-10deg)`, opacity: 0.94, offset: 0.48 },
      { transform: `translate(${dx}px, ${dy}px) scale(0.24) rotate(8deg)`, opacity: 0.18 }
    ],
    {
      duration: 1350,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'forwards'
    }
  );

  anim.onfinish = () => {
    clone.remove();
    cartBtn.classList.remove('cart-btn-bounce');
    void cartBtn.offsetWidth;
    cartBtn.classList.add('cart-btn-bounce');
    if (cartBadge) {
      cartBadge.classList.remove('cart-badge-pop');
      void cartBadge.offsetWidth;
      cartBadge.classList.add('cart-badge-pop');
    }
  };
}
