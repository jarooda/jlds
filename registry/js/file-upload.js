/* JLDS behavior — FileUpload. Enhances a .jl-upload: click/keyboard opens the
 * hidden file input, drag-over highlights the zone (data-dragging), and dropped
 * or picked files render as rows in .jl-upload__list (created if absent) with a
 * working × remove button. Files that don't match the input's `accept` get an
 * error row. Emits jl-upload:change { files } with the accepted ones. Requires core.js (or the all.js bundle). */
(function () {
  function register(name, fn) {
    var J = (window.JLDS = window.JLDS || {});
    if (J.register) J.register(name, fn);
    else (J._pending = J._pending || []).push([name, fn]);
  }

  var FILE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M14 3v5h5" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/></svg>';
  var CHECK_ICON =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6 9 17l-5-5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ALERT_ICON =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><path d="M12 8v5M12 16.5v.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var X_ICON =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';

  function formatBytes(n) {
    if (n == null) return "";
    if (n < 1024) return n + " B";
    var u = ["KB", "MB", "GB"];
    var i = -1;
    do {
      n /= 1024;
      i++;
    } while (n >= 1024 && i < u.length - 1);
    return n.toFixed(n < 10 ? 1 : 0) + " " + u[i];
  }

  /* The browser applies `accept` in its file picker only, not to dropped files. */
  function matchesAccept(f, accept) {
    if (!accept) return true;
    return accept.split(",").some(function (rule) {
      var r = rule.trim().toLowerCase();
      if (r[0] === ".") return f.name.toLowerCase().slice(-r.length) === r;
      // An empty type means the browser doesn't know it, so there is nothing to compare.
      if (!f.type || r === "*" || r === "*/*") return true;
      return r.slice(-2) === "/*" ? f.type.indexOf(r.slice(0, -1)) === 0 : f.type === r;
    });
  }

  function initUpload(el) {
    if (el.__jlUpload) return;
    el.__jlUpload = true;

    var zone = el.querySelector(".jl-upload__zone");
    var input = el.querySelector('input[type="file"]');
    if (!zone || !input) return;
    var disabled = zone.getAttribute("data-disabled") === "true";

    function listEl() {
      var ul = el.querySelector(".jl-upload__list");
      if (!ul) {
        ul = document.createElement("ul");
        ul.className = "jl-upload__list";
        el.appendChild(ul);
      }
      return ul;
    }

    function row(file, error) {
      var status = error ? "error" : "done";
      var li = document.createElement("li");
      li.className = "jl-upload__item";
      li.setAttribute("data-status", status);
      li.innerHTML =
        '<span class="jl-upload__fileicon">' + FILE_ICON + "</span>" +
        '<div class="jl-upload__meta"><div class="jl-upload__name"></div><div class="jl-upload__size"></div></div>' +
        '<span class="jl-upload__status" data-status="' + status + '">' + (error ? ALERT_ICON : CHECK_ICON) + "</span>" +
        '<button type="button" class="jl-upload__remove"></button>';
      li.querySelector(".jl-upload__name").textContent = file.name;
      li.querySelector(".jl-upload__size").textContent = formatBytes(file.size) + (error ? " · " + error : "");
      var rm = li.querySelector(".jl-upload__remove");
      rm.setAttribute("aria-label", "Remove " + file.name);
      rm.innerHTML = X_ICON;
      rm.addEventListener("click", function () { li.remove(); });
      return li;
    }

    function accept(files) {
      if (!files || !files.length) return;
      var ok = function (f) { return matchesAccept(f, input.accept); };
      var arr = Array.prototype.slice.call(files);
      if (!input.multiple) arr = [arr.find(ok) || arr[0]];
      var accepted = arr.filter(ok);
      var ul = listEl();
      if (!input.multiple) {
        // A rejected file never replaces an accepted one.
        ul.querySelectorAll(accepted.length ? "li" : 'li[data-status="error"]').forEach(function (li) { li.remove(); });
      }
      arr.forEach(function (f) { ul.appendChild(row(f, ok(f) ? "" : "File type not allowed")); });
      if (accepted.length) {
        el.dispatchEvent(new CustomEvent("jl-upload:change", { detail: { files: accepted }, bubbles: true }));
      }
    }

    if (!disabled) {
      zone.addEventListener("click", function () { input.click(); });
      zone.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); }
      });
      zone.addEventListener("dragover", function (e) { e.preventDefault(); zone.setAttribute("data-dragging", "true"); });
      zone.addEventListener("dragleave", function () { zone.removeAttribute("data-dragging"); });
      zone.addEventListener("drop", function (e) {
        e.preventDefault();
        zone.removeAttribute("data-dragging");
        if (e.dataTransfer && e.dataTransfer.files) accept(e.dataTransfer.files);
      });
      input.addEventListener("change", function () {
        accept(input.files);
        input.value = "";
      });
    }
  }

  register("file-upload", function (root) {
    root.querySelectorAll(".jl-upload").forEach(initUpload);
  });
})();
