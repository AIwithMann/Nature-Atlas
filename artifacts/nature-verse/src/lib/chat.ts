export function openNoupeChat() {
  const noupeSels = ['[id*="noupe"]', '[class*="noupe"]', '[data-noupe]'];
  for (const sel of noupeSels) {
    const el = document.querySelector(sel) as HTMLElement | null;
    if (el) { el.click(); return; }
  }

  const iframes = document.querySelectorAll('iframe');
  for (const iframe of iframes) {
    if (iframe.src?.includes('noupe')) {
      const parent = iframe.parentElement as HTMLElement | null;
      if (parent) { parent.click(); return; }
    }
  }

  const candidates = document.querySelectorAll<HTMLElement>('div, button, a');
  for (const el of candidates) {
    const style = window.getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (
      style.position === 'fixed' &&
      rect.bottom > window.innerHeight - 160 &&
      rect.right > window.innerWidth - 160 &&
      rect.width > 10 &&
      rect.height > 10
    ) {
      el.click();
      return;
    }
  }
}
