/** Text fields keep the browser's own menu, for paste and spelling. */
export const isEditable = (target: EventTarget | null) =>
  !!(target as Element | null)?.closest?.("input, textarea, [contenteditable]");

/** Turns a long press (iOS sends no contextmenu event) and Shift+F10 (macOS sends none) into a
 *  contextmenu event, so there is one way in. Returns a cleanup function. */
export function listenForMenuRequests(region: HTMLElement) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let start = { x: 0, y: 0 };
  let held = false;

  // True when the event was handled, so a menu opened.
  const ask = (target: Element, clientX: number, clientY: number) =>
    !target.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX, clientY }));
  const stop = () => clearTimeout(timer);

  const onDown = (e: PointerEvent) => {
    stop(); // a second finger cancels too
    held = false;
    if (e.pointerType !== "touch" || !e.isPrimary || isEditable(e.target)) return;
    start = { x: e.clientX, y: e.clientY };
    timer = setTimeout(() => (held = ask(e.target as Element, start.x, start.y)), 500);
  };
  const onMove = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) stop();
  };
  // Lifting the finger must not also click what is under it.
  const onTouchEnd = (e: TouchEvent) => {
    if (held) e.preventDefault();
    held = false;
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "F10" || !e.shiftKey || e.defaultPrevented || isEditable(e.target)) return;
    e.preventDefault();
    const target = e.target as Element;
    const r = target.getBoundingClientRect();
    ask(target, r.left, r.bottom);
  };

  region.addEventListener("pointerdown", onDown);
  region.addEventListener("pointermove", onMove);
  region.addEventListener("pointerup", stop);
  region.addEventListener("pointercancel", stop);
  region.addEventListener("contextmenu", stop); // Android sends its own
  region.addEventListener("touchend", onTouchEnd, { passive: false });
  region.addEventListener("keydown", onKey);
  return () => {
    stop();
    region.removeEventListener("pointerdown", onDown);
    region.removeEventListener("pointermove", onMove);
    region.removeEventListener("pointerup", stop);
    region.removeEventListener("pointercancel", stop);
    region.removeEventListener("contextmenu", stop);
    region.removeEventListener("touchend", onTouchEnd);
    region.removeEventListener("keydown", onKey);
  };
}

/** Moves the marker the menu is anchored to. It sits inside the region, so it scrolls with it. */
export function placePoint(point: HTMLElement, region: HTMLElement, x: number, y: number) {
  const r = region.getBoundingClientRect();
  point.style.left = `${x - r.left - region.clientLeft + region.scrollLeft}px`;
  point.style.top = `${y - r.top - region.clientTop + region.scrollTop}px`;
}
