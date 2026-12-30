/* JLDS behavior — DatePicker / Calendar. Builds the month grid for any .jl-cal
 * (nav between months, click to select; emits jl-cal:change) and wires
 * .jl-datepicker triggers to open that calendar in a popover, reflecting the
 * pick on .jl-datepicker__value + data-value (emits jl-datepicker:change).
 * On phones the popover shows day, month and year wheels instead of the calendar.
 * Native Date math, no deps beyond core.js + util.js (or the all.js bundle).
 * Read the selected date from data-value (YYYY-MM-DD); set data-week-start to
 * start weeks on Monday (1). With data-range the user picks two days and the value
 * is "start/end" (2026-06-10/2026-06-15); change events fire after the second. */
(function () {
  function register(name, fn) {
    var J = (window.JLDS = window.JLDS || {});
    if (J.register) J.register(name, fn);
    else (J._pending = J._pending || []).push([name, fn]);
  }

  // Set data-labels (JSON) on .jl-datepicker or a standalone .jl-cal to translate these.
  var LABELS = {
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], // from Sunday
    previousMonth: "Previous month",
    nextMonth: "Next month",
    dateToChange: "Date to change",
    start: "Start",
    end: "End",
    day: "Day",
    month: "Month",
    year: "Year",
    done: "Done",
  };
  var CHEV_L = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 6-6 6 6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV_R = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function sameDay(a, b) { return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function parseISO(s) {
    if (!s) return null;
    // `new Date("2024-01-15")` is midnight UTC, the 14th in the Americas; with a time it is local.
    var d = new Date(/^\d{4}-\d\d-\d\d$/.test(s) ? s + "T00:00" : s);
    return isNaN(d.getTime()) ? null : d;
  }
  function toISO(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function fmt(d) { return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); }

  /* The day a key moves to from `day`, or null. */
  function keyTarget(key, day, weekStart) {
    var y = day.getFullYear(), m = day.getMonth(), d = day.getDate();
    var step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[key];
    if (step) return new Date(y, m, d + step);
    var column = (day.getDay() - weekStart + 7) % 7;
    if (key === "Home") return new Date(y, m, d - column);
    if (key === "End") return new Date(y, m, d + 6 - column);
    var months = { PageUp: -1, PageDown: 1 }[key];
    // Jan 31 goes to the last day of February.
    return months ? new Date(y, m + months, Math.min(d, new Date(y, m + months + 1, 0).getDate())) : null;
  }

  /* Render the grid of a .jl-cal into `cal`, using internal state. onPick(value) fires on select.
   * Returns a function that goes back to data-value, dropping a half-picked range. */
  function mountCal(cal, onPick) {
    var words = JLDS.util.labels(cal.closest(".jl-datepicker") || cal, LABELS);
    var weekStart = parseInt(cal.getAttribute("data-week-start") || "0", 10) || 0;
    var draft = null; // the first day of a range, until the second is picked
    var view;
    var cursor = null; // the day the arrow keys moved to
    var today = startOfDay(new Date());

    function render() {
      var ends = (draft || cal.getAttribute("data-value") || "").split("/").map(function (s) {
        var d = parseISO(s);
        return d && toISO(d);
      });
      var start = ends[0], end = ends[1]; // ISO dates sort as text
      var spans = start && end && start < end;
      // The grid is rebuilt, so put focus back on the same button.
      var had = cal.contains(document.activeElement) && document.activeElement;
      var ordered = words.weekdays.slice(weekStart).concat(words.weekdays.slice(0, weekStart));
      var first = new Date(view.getFullYear(), view.getMonth(), 1);
      var lead = (first.getDay() - weekStart + 7) % 7;
      var cur = new Date(first);
      cur.setDate(1 - lead);

      // Tab stops at one day; the arrow keys move from there.
      var month = toISO(view).slice(0, 8);
      var stop = [cursor, start, toISO(today)].filter(function (iso) { return iso && iso.indexOf(month) === 0; })[0] || month + "01";
      var title = words.months[view.getMonth()] + " " + view.getFullYear();
      var html = '<div class="jl-cal__header">' +
        '<button type="button" class="jl-cal__nav" data-nav="-1" aria-label="' + words.previousMonth + '">' + CHEV_L + "</button>" +
        '<div class="jl-cal__title" aria-live="polite">' + title + "</div>" +
        '<button type="button" class="jl-cal__nav" data-nav="1" aria-label="' + words.nextMonth + '">' + CHEV_R + "</button>" +
        '</div><div class="jl-cal__grid" role="grid" aria-label="' + title + '">';
      ordered.forEach(function (w) { html += '<div class="jl-cal__weekday" role="columnheader">' + w + "</div>"; });
      for (var i = 0; i < 42; i++) {
        var d = new Date(cur);
        var iso = toISO(d);
        var selected = iso === start || iso === end;
        var inRange = spans && iso > start && iso < end;
        var outside = d.getMonth() !== view.getMonth();
        html += '<button type="button" class="jl-cal__day" role="gridcell" tabindex="' + (iso === stop ? 0 : -1) + '" data-iso="' + iso + '"' +
          ' aria-label="' + d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }) + '"' +
          (outside ? ' data-outside="true"' : "") +
          (sameDay(d, today) ? ' data-today="true"' : "") +
          (selected ? ' data-selected="true"' : "") +
          (inRange ? ' data-in-range="true"' : "") +
          (spans && iso === start ? ' data-range-start="true"' : "") +
          (spans && iso === end ? ' data-range-end="true"' : "") +
          (selected || inRange ? ' aria-selected="true"' : "") +
          ">" + d.getDate() + "</button>";
        cur.setDate(cur.getDate() + 1);
      }
      html += "</div>";
      cal.innerHTML = html;
      var again = had && ["data-iso", "data-nav"].map(function (a) {
        return had.hasAttribute(a) && cal.querySelector("[" + a + '="' + had.getAttribute(a) + '"]');
      }).filter(Boolean)[0];
      if (again) again.focus({ preventScroll: true });
    }

    cal.addEventListener("click", function (e) {
      var nav = e.target.closest(".jl-cal__nav");
      if (nav) {
        cursor = null;
        view = new Date(view.getFullYear(), view.getMonth() + parseInt(nav.getAttribute("data-nav"), 10), 1);
        render();
        return;
      }
      var day = e.target.closest(".jl-cal__day");
      if (day) {
        var value = day.getAttribute("data-iso");
        cursor = value;
        if (cal.hasAttribute("data-range")) {
          if (!draft) {
            draft = value;
            render();
            return;
          }
          value = [draft, value].sort().join("/");
          draft = null;
        }
        cal.setAttribute("data-value", value);
        render();
        cal.dispatchEvent(new CustomEvent("jl-cal:change", { detail: { value: value }, bubbles: true }));
        if (onPick) onPick(value);
      }
    });

    cal.addEventListener("keydown", function (e) {
      var day = e.target.closest(".jl-cal__day");
      var to = day && !e.ctrlKey && !e.metaKey && !e.altKey && keyTarget(e.key, parseISO(day.getAttribute("data-iso")), weekStart);
      if (!to) return;
      e.preventDefault();
      cursor = toISO(to);
      view = new Date(to.getFullYear(), to.getMonth(), 1);
      render();
      cal.querySelector('[data-iso="' + cursor + '"]').focus();
    });

    function reset() {
      var shown = parseISO((cal.getAttribute("data-value") || "").split("/")[0]) || new Date();
      view = new Date(shown.getFullYear(), shown.getMonth(), 1);
      draft = cursor = null;
      render();
    }
    reset();
    return reset;
  }

  /* Adds the wheels to a visible `pop`. onDone(value) fires on Done. Returns their element. */
  function mountWheels(pop, value, range, words, onDone) {
    var ends = (value || "").split("/").map(parseISO);
    var picks = [ends[0] || new Date(), ends[1] || ends[0] || new Date()].map(function (d) {
      return { y: d.getFullYear(), m: d.getMonth(), d: d.getDate() };
    });
    var active = 0;
    var thisYear = new Date().getFullYear();
    var firstYear = Math.min(thisYear - 100, picks[0].y, picks[1].y);
    var years = [];
    for (var y = firstYear; y <= Math.max(thisYear + 50, picks[0].y, picks[1].y); y++) years.push({ text: y });

    function daysIn(p) { return new Date(p.y, p.m + 1, 0).getDate(); }
    // `d` keeps the 31 while the month wheel rolls past shorter months.
    function dateOf(p) { return new Date(p.y, p.m, Math.min(p.d, daysIn(p))); }

    var box = document.createElement("div");
    box.className = "jl-wheels";
    box.innerHTML = (range
      ? '<div class="jl-wheels__ends" role="group" aria-label="' + words.dateToChange + '">' +
        [words.start, words.end].map(function (name) {
          return '<button type="button" class="jl-wheels__end"><span>' + name + "</span> <b></b></button>";
        }).join("") + "</div>"
      : '<div class="jl-wheels__title"></div>') +
      '<div class="jl-wheels__cols"></div><button type="button" class="jl-wheels__done">' + words.done + "</button>";
    var buttons = box.querySelectorAll(".jl-wheels__end");

    var day = JLDS.util.wheel(words.day, function (i) { picks[active].d = i + 1; update(); });
    var month = JLDS.util.wheel(words.month, function (i) { picks[active].m = i; update(); });
    var year = JLDS.util.wheel(words.year, function (i) { picks[active].y = firstYear + i; update(); });
    [day, month, year].forEach(function (w) { box.querySelector(".jl-wheels__cols").appendChild(w.el); });

    function update() {
      var p = picks[active];
      var days = [];
      for (var i = 1; i <= daysIn(p); i++) days.push({ text: i });
      day.show(days, dateOf(p).getDate() - 1);
      month.show(words.months.map(function (m) { return { text: m }; }), p.m);
      year.show(years, p.y - firstYear);
      if (!range) box.querySelector(".jl-wheels__title").textContent = fmt(dateOf(p));
      buttons.forEach(function (b, n) {
        b.setAttribute("aria-pressed", n === active ? "true" : "false");
        b.lastElementChild.textContent = fmt(dateOf(picks[n]));
      });
    }
    buttons.forEach(function (b, n) {
      b.addEventListener("click", function () { active = n; update(); });
    });
    box.querySelector(".jl-wheels__done").addEventListener("click", function () {
      onDone(picks.slice(0, range ? 2 : 1).map(function (p) { return toISO(dateOf(p)); }).sort().join("/"));
    });

    pop.appendChild(box);
    update();
    return box;
  }

  function initCal(cal) {
    if (cal.__jlCal) return;
    cal.__jlCal = true;
    mountCal(cal, null);
  }

  function initDatePicker(dp) {
    if (dp.__jlDatePicker) return;
    dp.__jlDatePicker = true;

    var trigger = dp.querySelector(".jl-datepicker__trigger");
    var valueEl = dp.querySelector(".jl-datepicker__value");
    if (!trigger) return;

    var pop = dp.querySelector(".jl-datepicker__pop");
    var cal = pop && pop.querySelector(".jl-cal");
    var cleanup = null;
    var anchored = null;
    var reset = null;
    var wheels = null;

    function commit(value) {
      dp.setAttribute("data-value", value);
      cal.setAttribute("data-value", value);
      if (valueEl) {
        valueEl.textContent = value.split("/").map(function (s) { return fmt(parseISO(s)); }).join(" – ");
        valueEl.removeAttribute("data-placeholder");
      }
      dp.dispatchEvent(new CustomEvent("jl-datepicker:change", { detail: { value: value }, bubbles: true }));
      close();
    }
    function mount() {
      if (dp.hasAttribute("data-range")) cal.setAttribute("data-range", "");
      reset = mountCal(cal, commit);
    }

    function close() {
      if (!pop || pop.hidden) return;
      if (pop.contains(document.activeElement)) trigger.focus();
      pop.hidden = true;
      reset();
      if (wheels) { wheels.remove(); wheels = null; }
      trigger.setAttribute("aria-expanded", "false");
      if (anchored) { anchored.release(); anchored = null; }
      if (cleanup) { cleanup(); cleanup = null; }
    }
    function open() {
      var name = trigger.textContent.trim();
      if (!pop) {
        pop = document.createElement("div");
        pop.className = "jl-datepicker__pop";
        pop.setAttribute("role", "dialog");
        pop.setAttribute("data-align", dp.getAttribute("data-align") || "start");
        cal = document.createElement("div");
        cal.className = "jl-cal";
        if (dp.getAttribute("data-value")) cal.setAttribute("data-value", dp.getAttribute("data-value"));
        pop.appendChild(cal);
        dp.appendChild(pop);
        mount();
      }
      if (!pop.hasAttribute("aria-label")) pop.setAttribute("aria-label", name);
      pop.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      var u = window.JLDS && window.JLDS.util;
      // The calendar is moved to <body> so a clipping ancestor (a Card, a scrolling
      // table wrapper) can't crop it — which also makes it "outside" dp, hence the
      // two-element click-outside test.
      if (u && u.anchorPopup) {
        anchored = u.anchorPopup(trigger, pop, {
          align: pop.getAttribute("data-align") === "end" ? "end" : "start",
          gap: 8,
        });
      }
      cal.hidden = !!(u && u.isMobile && u.isMobile());
      if (cal.hidden) wheels = mountWheels(pop, cal.getAttribute("data-value"), cal.hasAttribute("data-range"), u.labels(dp, LABELS), commit);
      // It is now at the end of <body>, out of reach of Tab, so focus moves into it.
      var first = pop.querySelector(cal.hidden ? ".jl-wheels__col" : '.jl-cal__day[tabindex="0"]');
      if (first) first.focus({ preventScroll: true });
      var offOutside = u && u.onClickOutside ? u.onClickOutside([dp, pop], close) : function () {};
      var offEsc = u && u.onEscape ? u.onEscape(close) : function () {};
      cleanup = function () { offOutside(); offEsc(); };
    }

    if (cal && pop) {
      // Calendar already in the DOM: wire selection back to the trigger.
      pop.hidden = true;
      mount();
    }

    trigger.addEventListener("click", function () {
      if (pop && !pop.hidden) close();
      else open();
    });
  }

  register("date-picker", function (root) {
    // Standalone calendars first, but skip ones inside a datepicker (handled there).
    root.querySelectorAll(".jl-cal").forEach(function (cal) {
      if (!cal.closest(".jl-datepicker")) initCal(cal);
    });
    root.querySelectorAll(".jl-datepicker").forEach(initDatePicker);
  });
})();
