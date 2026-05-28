/* ============================================
   BITEBOLT — Wireframe Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Category chip toggle (Screen 1) ── */
  document.querySelectorAll('.cat-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cat-chip .cat-icon-wrap').forEach(w => {
        w.classList.remove('active');
      });
      chip.querySelector('.cat-icon-wrap').classList.add('active');
    });
  });

  /* ── Menu tab switching (Screen 2) ── */
  document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      tab.closest('.menu-tabs').querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  /* ── Cart quantity controls (Screen 3) ── */
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const control = btn.closest('.qty-control');
      const numEl = control.querySelector('.qty-num');
      let val = parseInt(numEl.textContent, 10);
      if (btn.dataset.action === 'inc') val = Math.min(val + 1, 9);
      if (btn.dataset.action === 'dec') val = Math.max(val - 1, 1);
      numEl.textContent = val;
      updateCartTotal(control.closest('.device'));
    });
  });

  function updateCartTotal(device) {
    if (!device) return;
    const items = device.querySelectorAll('.cart-item');
    let subtotal = 0;
    items.forEach(item => {
      const priceText = item.querySelector('.cart-item-price')?.textContent || '';
      const priceMatch = priceText.match(/\$([0-9.]+)/);
      const qty = parseInt(item.querySelector('.qty-num')?.textContent || '1', 10);
      if (priceMatch) subtotal += parseFloat(priceMatch[1]) * qty;
    });
    const totalEl = device.querySelector('.summary-row.total .total-val');
    if (totalEl) {
      const delivery = 1.99;
      totalEl.textContent = `$${(subtotal + delivery).toFixed(2)}`;
    }
    const checkoutAmt = device.querySelector('.checkout-amt');
    if (checkoutAmt) {
      const delivery = 1.99;
      checkoutAmt.textContent = `$${(subtotal + delivery).toFixed(2)}`;
    }
  }

  /* ── Add to cart buttons (Screen 2) ── */
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '✓';
      btn.style.background = 'var(--green)';
      setTimeout(() => {
        btn.textContent = '+';
        btn.style.background = 'var(--ink)';
      }, 900);
    });
  });

  /* ── Favourite button toggle (Screen 1) ── */
  document.querySelectorAll('.fav-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.textContent = btn.textContent === '♡' ? '♥' : '♡';
      btn.style.color = btn.textContent === '♥' ? 'var(--accent)' : 'inherit';
    });
  });

  /* ── Tracking progress animation ── */
  const trackDevice = document.querySelector('#screen-track');
  if (trackDevice) {
    let step = 2; // currently on step 2 (rider picked up)
    const dots = trackDevice.querySelectorAll('.step-dot');
    const connectors = trackDevice.querySelectorAll('.step-connector');
    const etaEl = trackDevice.querySelector('.eta-time');

    // animate ETA countdown
    if (etaEl) {
      let minutes = 18;
      const countdown = setInterval(() => {
        minutes = Math.max(0, minutes - 1);
        etaEl.textContent = `${minutes}min`;
        if (minutes === 0) clearInterval(countdown);
      }, 4000);
    }

    // rider dot animation on map
    const mapRider = trackDevice.querySelector('.map-rider');
    if (mapRider) {
      let pos = 52;
      const moveRider = setInterval(() => {
        pos = Math.min(pos + 2, 78);
        mapRider.style.left = pos + '%';
        if (pos >= 78) clearInterval(moveRider);
      }, 800);
    }
  }

  /* ── Nav item switching (per device) ── */
  document.querySelectorAll('.bottom-nav').forEach(nav => {
    nav.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        nav.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
      });
    });
  });

  /* ── Promo apply interaction (Screen 3) ── */
  document.querySelectorAll('.promo-apply').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.promo-box');
      btn.textContent = '✓ Applied!';
      btn.style.color = 'var(--green)';
      if (box) box.style.background = 'var(--green-lt)';
    });
  });

  /* ── Subtle hover on restaurant cards ── */
  document.querySelectorAll('.rest-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-2px)';
      card.style.transition = 'transform 0.15s ease';
      card.style.boxShadow = '0 6px 18px rgba(15,14,13,0.1)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });

  /* ── Checkout button pulse ── */
  document.querySelectorAll('.checkout-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.style.transform = 'scale(0.97)';
      setTimeout(() => btn.style.transform = '', 150);
    });
  });

});