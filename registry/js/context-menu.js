/* JLDS behavior — ContextMenu. Opens the .jl-menu__pop[hidden] inside a .jl-context-menu at the
 * pointer, on right-click, long press, Shift+F10 and the Menu key. Requires core.js and
 * util.js (or the all.js bundle). */
(function () {
  function register(name, fn) {
    var J = (window.JLDS = window.JLDS || {});
    if (J.register) J.register(name, fn);
    else (J._pending = J._pending || []).push([name, fn]);
  }

  /* Text fields keep the browser's own menu, for paste and spelling. */
  function isEditable(target) {
    return !!target.closest("input, textarea, [contenteditable]");
  }

  /* Turn a long press (iOS sends no contextmenu event) and Shift+F10 (macOS sends none) into a
   * contextmenu event, so there is one way in. */
  function listenForMenuRequests(region) {
    var timer;
    var x = 0;
    var y = 0;
    var held = false;

    // True when the event was handled, so a menu opened.
    function ask(target, clientX, clientY) {
      return !target.dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: clientX, clientY: clientY })
      );
    }
    function stop() {
      clearTimeout(timer);
    }

    region.addEventListener("pointerdown", function (e) {
      stop(); // a second finger cancels too
      held = false;
      if (e.pointerType !== "touch" || !e.isPrimary || isEditable(e.target)) return;
      x = e.clientX;
      y = e.clientY;
      timer = setTimeout(function () {
        held = ask(e.target, x, y);
      }, 500);
    });
    region.addEventListener("pointermove", function (e) {
      if (Math.hypot(e.clientX - x, e.clientY - y) > 10) stop();
    });
    region.addEventListener("pointerup", stop);
    region.addEventListener("pointercancel", stop);
    region.addEventListener("contextmenu", stop); // Android sends its own
    // Lifting the finger must not also click what is under it.
    region.addEventListener(
      "touchend",
      function (e) {
        if (held) e.preventDefault();
        held = false;
      },
      { passive: false }
    );
    region.addEventListener("keydown", function (e) {
      if (e.key !== "F10" || !e.shiftKey || e.defaultPrevented || isEditable(e.target)) return;
      e.preventDefault();
      var r = e.target.getBoundingClientRect();
      ask(e.target, r.left, r.bottom);
    });
  }

  function initContextMenu(region) {
    if (region.__jlContextMenu) return;
    region.__jlContextMenu = true;
    var pop = region.querySelector(":scope > .jl-menu__pop");
    if (!pop) return;
    pop.hidden = true;

    // Placed where the pointer was; the menu is anchored to it, and it scrolls with the region.
    var point = document.createElement("span");
    point.className = "jl-context-menu__point";
    point.setAttribute("aria-hidden", "true");
    region.appendChild(point);

    var anchored = null;
    var cleanup = null;
    var returnTo = null;

    function close() {
      if (pop.hidden) return;
      // Not when an item already moved focus somewhere, such as to a rename field.
      if (pop.contains(document.activeElement) && returnTo) returnTo.focus({ preventScroll: true });
      pop.hidden = true;
      anchored.release();
      cleanup();
    }

    region.addEventListener("contextmenu", function (e) {
      if (e.defaultPrevented || isEditable(e.target)) return;
      e.preventDefault();
      var r = region.getBoundingClientRect();
      point.style.left = e.clientX - r.left - region.clientLeft + region.scrollLeft + "px";
      point.style.top = e.clientY - r.top - region.clientTop + region.scrollTop + "px";
      if (!pop.hidden) {
        anchored.update();
        return;
      }
      var u = window.JLDS.util;
      returnTo = document.activeElement;
      pop.hidden = false;
      anchored = u.anchorPopup(point, pop, { gap: 0 });
      var a = u.onClickOutside([point, pop], close);
      var b = u.onEscape(close);
      cleanup = function () {
        a();
        b();
      };
      var first = pop.querySelector('[role^="menuitem"]:not([aria-disabled="true"])');
      if (first) first.focus({ preventScroll: true });
    });

    pop.addEventListener("contextmenu", function (e) {
      e.preventDefault();
    });
    pop.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      e.preventDefault();
      close();
    });
    window.JLDS.util.menuPanel(pop, close);
    listenForMenuRequests(region);
  }

  register("context-menu", function (root) {
    root.querySelectorAll(".jl-context-menu").forEach(initContextMenu);
  });
})();
