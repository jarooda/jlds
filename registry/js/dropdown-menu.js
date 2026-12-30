/* JLDS behavior — DropdownMenu. Click the trigger to open the .jl-menu__pop
 * (initially `hidden`); closes on plain-item click, outside-click, or Esc (via
 * JLDS.util). Requires core.js + util.js (or the all.js bundle).
 * Contract: .jl-menu holds a trigger (first <button> / [data-menu-trigger]) and
 * a .jl-menu__pop[hidden] with .jl-menu__item buttons. Roving ↑↓/Home/End
 * navigation; menuitemcheckbox toggles aria-checked and keeps the menu open;
 * menuitemradio selects within its parent group (single-select) and keeps it
 * open. Add [data-close-on-select] to a checkable item to close after select. */
(function () {
  function register(name, fn) {
    var J = (window.JLDS = window.JLDS || {});
    if (J.register) J.register(name, fn);
    else (J._pending = J._pending || []).push([name, fn]);
  }

  function initMenu(menu) {
    if (menu.__jlMenu) return;
    menu.__jlMenu = true;
    var trigger = menu.querySelector("[data-menu-trigger]") || menu.querySelector("button");
    var pop = menu.querySelector(".jl-menu__pop");
    if (!trigger || !pop) return;

    var cleanup = null;
    var anchored = null;
    function close() {
      if (pop.hidden) return;
      pop.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (anchored) {
        anchored.release();
        anchored = null;
      }
      if (cleanup) {
        cleanup();
        cleanup = null;
      }
    }
    function open() {
      pop.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      var u = window.JLDS && window.JLDS.util;
      // The menu is moved to <body> so a clipping ancestor (a Card, a scrolling table
      // wrapper) can't crop it — which also makes it "outside" menu, hence the
      // two-element click-outside test.
      if (u && u.anchorPopup) {
        anchored = u.anchorPopup(trigger, pop, {
          side: pop.getAttribute("data-side") === "top" ? "top" : "bottom",
          align: pop.getAttribute("data-align") === "end" ? "end" : "start",
          gap: 8,
        });
      }
      var a = u && u.onClickOutside ? u.onClickOutside([menu, pop], close) : function () {};
      var b = u && u.onEscape ? u.onEscape(close) : function () {};
      cleanup = function () {
        a();
        b();
      };
      var first = pop.querySelector('[role^="menuitem"]:not([aria-disabled="true"])');
      if (first) first.focus();
    }

    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    if (!pop.hasAttribute("hidden")) pop.hidden = true;

    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      if (pop.hidden) open();
      else close();
    });

    window.JLDS.util.menuPanel(pop, close);
  }

  register("menu", function (root) {
    root.querySelectorAll(".jl-menu").forEach(initMenu);
  });
})();
