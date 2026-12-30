/* JLDS behavior — TimePicker. A .jl-timepicker trigger opens hour and minute wheels;
 * Done writes the time to .jl-timepicker__value and data-value (24-hour HH:MM) and
 * emits jl-timepicker:change. Options on .jl-timepicker: data-min, data-max (HH:MM),
 * data-minute-step, data-hour12 ("true" / "false", default: the reader's locale),
 * data-labels (JSON, to translate; see LABELS), data-align. Requires core.js + util.js (or the all.js bundle). */
(function () {
  function register(name, fn) {
    var J = (window.JLDS = window.JLDS || {});
    if (J.register) J.register(name, fn);
    else (J._pending = J._pending || []).push([name, fn]);
  }

  function pad(n) { return String(n).padStart(2, "0"); }
  function at(h, m) { return pad(h) + ":" + pad(m); }

  var LABELS = { hour: "Hour", minute: "Minute", half: "AM or PM", am: "AM", pm: "PM", done: "Done", unavailable: "Not available" };

  function initTimePicker(tp) {
    if (tp.__jlTimePicker) return;
    tp.__jlTimePicker = true;
    var trigger = tp.querySelector(".jl-timepicker__trigger");
    var valueEl = tp.querySelector(".jl-timepicker__value");
    if (!trigger) return;
    var close = null; // set while open

    function open() {
      var u = window.JLDS.util;
      var words = u.labels(tp, LABELS);
      var value = tp.getAttribute("data-value");
      var min = tp.getAttribute("data-min") || "00:00";
      var max = tp.getAttribute("data-max") || "23:59";
      var step = parseInt(tp.getAttribute("data-minute-step"), 10) || 1;
      var set12 = tp.getAttribute("data-hour12");
      var hour12 = set12 ? set12 === "true" : !!new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hour12;
      var now = new Date();
      var start = value || at(now.getHours(), now.getMinutes());
      if (!value && start < min) start = min;
      if (!value && start > max) start = max;
      var h = +start.split(":")[0];
      var m = +start.split(":")[1];
      m -= m % step;

      var pop = document.createElement("div");
      pop.className = "jl-timepicker__pop";
      pop.setAttribute("role", "dialog");
      pop.setAttribute("aria-label", trigger.textContent.trim());
      pop.setAttribute("data-align", tp.getAttribute("data-align") || "start");
      pop.innerHTML = '<div class="jl-wheels"><div class="jl-wheels__cols"></div><button type="button" class="jl-wheels__done"></button></div>';
      var cols = pop.querySelector(".jl-wheels__cols");
      var done = pop.querySelector(".jl-wheels__done");

      function outside(t) { return t < min || t > max; }
      function pm() { return h >= 12 ? 12 : 0; }
      var hours = u.wheel(words.hour, function (i) { h = hour12 ? i + pm() : i; update(); });
      var minutes = u.wheel(words.minute, function (i) { m = i * step; update(); });
      var half = hour12 && u.wheel(words.half, function (i) { h = (h % 12) + i * 12; update(); });
      cols.appendChild(hours.el);
      cols.appendChild(minutes.el);
      if (half) cols.appendChild(half.el);

      function update() {
        var items = [];
        for (var i = 0; i < (hour12 ? 12 : 24); i++) {
          var hour = hour12 ? i + pm() : i;
          items.push({ text: hour12 ? i || 12 : pad(i), disabled: at(hour, 59) < min || at(hour, 0) > max });
        }
        hours.show(items, hour12 ? h - pm() : h);
        items = [];
        for (var j = 0; j < 60; j += step) items.push({ text: pad(j), disabled: outside(at(h, j)) });
        minutes.show(items, m / step);
        if (half) half.show([{ text: words.am }, { text: words.pm }], pm() / 12);
        done.disabled = outside(at(h, m));
        done.textContent = done.disabled ? words.unavailable : words.done;
      }

      tp.appendChild(pop);
      trigger.setAttribute("aria-expanded", "true");
      var anchored = u.anchorPopup(trigger, pop, { align: pop.getAttribute("data-align") === "end" ? "end" : "start", gap: 8 });
      update();
      hours.el.focus({ preventScroll: true });
      close = function () {
        if (pop.contains(document.activeElement)) trigger.focus();
        offOutside();
        offEscape();
        anchored.release();
        pop.remove();
        trigger.setAttribute("aria-expanded", "false");
        close = null;
      };
      var offOutside = u.onClickOutside([tp, pop], close);
      var offEscape = u.onEscape(close);

      done.addEventListener("click", function () {
        var time = at(h, m);
        tp.setAttribute("data-value", time);
        if (valueEl) {
          valueEl.textContent = new Date(2000, 0, 1, h, m).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", hourCycle: hour12 ? "h12" : "h23" });
          valueEl.removeAttribute("data-placeholder");
        }
        close();
        tp.dispatchEvent(new CustomEvent("jl-timepicker:change", { detail: { value: time }, bubbles: true }));
      });
    }

    trigger.addEventListener("click", function () {
      if (close) close();
      else open();
    });
  }

  register("time-picker", function (root) {
    root.querySelectorAll(".jl-timepicker").forEach(initTimePicker);
  });
})();
