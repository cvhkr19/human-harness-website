/**
 * Makes hero elements marked with `data-drag` movable.
 *
 * - Mouse/pen: press and drag.
 * - Touch: press and hold briefly, then drag (a normal swipe still scrolls the page).
 * - Keyboard: focus an element and use the arrow keys (Shift = bigger steps).
 *
 * Bounds: on wide screens anywhere inside the hero stage; on smaller screens the nearest
 * `[data-drag-area]` ancestor. A `[data-drag-reset]` button puts everything back.
 * Positions are applied through the CSS variables --dx / --dy.
 * Nothing is persisted: every page load starts from the default layout.
 */

const HOLD_MS = 220; // touch: hold before a drag starts, so swipes still scroll
const SLOP = 8; // px of finger movement that cancels a pending touch drag
const EDGE = 14; // px an element may poke past its area (rotation, cloud bumps)
const STEP = 12; // keyboard step, px
const BIG_STEP = 48; // keyboard step with Shift, px

export function initDraggables(stage: HTMLElement, wideQuery = '(min-width: 1260px)') {
  const items = [...stage.querySelectorAll<HTMLElement>('[data-drag]')];
  if (!items.length) return;

  const resetBtn = stage.querySelector<HTMLButtonElement>('[data-drag-reset]');
  const wide = window.matchMedia(wideQuery);
  const root = document.documentElement;

  type Pos = { x: number; y: number };
  const pos = new Map<HTMLElement, Pos>(items.map((el) => [el, { x: 0, y: 0 }]));
  let z = 10;
  let dragging: HTMLElement | null = null;

  const apply = (el: HTMLElement) => {
    const p = pos.get(el)!;
    el.style.setProperty('--dx', `${p.x}px`);
    el.style.setProperty('--dy', `${p.y}px`);
  };

  const bounds = (el: HTMLElement) =>
    (wide.matches ? stage : (el.closest<HTMLElement>('[data-drag-area]') ?? stage)).getBoundingClientRect();

  /** Clamp a target offset so the element stays within its bounds. */
  const clamp = (el: HTMLElement, x: number, y: number): [number, number] => {
    const cur = pos.get(el)!;
    const r = el.getBoundingClientRect();
    const b = bounds(el);
    const minX = cur.x + (b.left - EDGE - r.left);
    const maxX = cur.x + (b.right + EDGE - r.right);
    const minY = cur.y + (b.top - EDGE - r.top);
    const maxY = cur.y + (b.bottom + EDGE - r.bottom);
    return [
      Math.min(Math.max(x, Math.min(minX, cur.x)), Math.max(maxX, cur.x)),
      Math.min(Math.max(y, Math.min(minY, cur.y)), Math.max(maxY, cur.y)),
    ];
  };

  const moveTo = (el: HTMLElement, x: number, y: number) => {
    const [cx, cy] = clamp(el, x, y);
    const p = pos.get(el)!;
    p.x = cx;
    p.y = cy;
    apply(el);
    if (resetBtn && (cx !== 0 || cy !== 0)) resetBtn.hidden = false;
  };

  const raise = (el: HTMLElement) => {
    el.style.zIndex = String(++z);
  };

  const resetAll = () => {
    items.forEach((el) => {
      pos.set(el, { x: 0, y: 0 });
      apply(el);
      el.style.zIndex = '';
    });
    z = 10;
    if (resetBtn) resetBtn.hidden = true;
  };

  items.forEach((el) => {
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || dragging) return;
      const isTouch = e.pointerType === 'touch';
      const start = { x: e.clientX, y: e.clientY, ox: pos.get(el)!.x, oy: pos.get(el)!.y };
      let active = false;
      let timer = 0;

      // Mouse: stop the browser from starting a text selection.
      if (!isTouch) e.preventDefault();

      const begin = () => {
        active = true;
        dragging = el;
        raise(el);
        el.classList.add('is-dragging');
        root.classList.add('is-dragging-thought');
        window.getSelection()?.removeAllRanges();
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* pointer already gone */
        }
      };

      const onMove = (ev: PointerEvent) => {
        if (ev.pointerId !== e.pointerId) return;
        const dx = ev.clientX - start.x;
        const dy = ev.clientY - start.y;
        if (!active) {
          if (isTouch) {
            // Finger moved before the hold finished: treat it as a scroll.
            if (Math.hypot(dx, dy) > SLOP) end();
            return;
          }
          if (Math.hypot(dx, dy) < 3) return;
          begin();
        }
        ev.preventDefault();
        moveTo(el, start.ox + dx, start.oy + dy);
      };

      const end = () => {
        window.clearTimeout(timer);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        if (active) {
          el.classList.remove('is-dragging');
          root.classList.remove('is-dragging-thought');
        }
        if (dragging === el) dragging = null;
      };

      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);

      if (isTouch) timer = window.setTimeout(begin, HOLD_MS);
    });

    // While a touch drag is active, stop the page from scrolling underneath it.
    el.addEventListener(
      'touchmove',
      (e) => {
        if (dragging === el && e.cancelable) e.preventDefault();
      },
      { passive: false },
    );

    // Long-press shouldn't open the context menu / callout on touch devices.
    el.addEventListener('contextmenu', (e) => {
      if (dragging === el || (e as PointerEvent).pointerType === 'touch') e.preventDefault();
    });

    el.addEventListener('focus', () => raise(el));

    el.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? BIG_STEP : STEP;
      let dx = 0;
      let dy = 0;
      if (e.key === 'ArrowLeft') dx = -step;
      else if (e.key === 'ArrowRight') dx = step;
      else if (e.key === 'ArrowUp') dy = -step;
      else if (e.key === 'ArrowDown') dy = step;
      else return;
      e.preventDefault();
      const p = pos.get(el)!;
      moveTo(el, p.x + dx, p.y + dy);
    });
  });

  resetBtn?.addEventListener('click', resetAll);

  // Layout switches between compact and wide: start fresh.
  wide.addEventListener('change', resetAll);

  // Other resizes: keep moved elements inside their area.
  let raf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      items.forEach((el) => {
        const p = pos.get(el)!;
        if ((p.x || p.y) && el.offsetParent !== null) moveTo(el, p.x, p.y);
      });
    });
  });
}
