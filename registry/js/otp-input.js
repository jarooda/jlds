/* JLDS behavior — OTP input. Requires core.js (or all.js).
 * Contract: .jl-otp holding one .jl-otp__cell per digit and a .jl-otp__input. Accepts digits, or
 * what data-mask on .jl-otp allows: # digit, @ letter, * either; other characters are separators.
 * Emits jl-otp:complete, with the code in detail.value, when the last cell is filled. */
(function () {
  function register(name, fn) {
    var J = (window.JLDS = window.JLDS || {});
    if (J.register) J.register(name, fn);
    else (J._pending = J._pending || []).push([name, fn]);
  }

  var SYMBOLS = { "#": /[0-9]/, "@": /[a-zA-Z]/, "*": /[a-zA-Z0-9]/ };

  // Keeps the characters that fit, in order, and drops the rest.
  function fit(text, cells) {
    var out = "";
    text.split("").forEach(function (c) {
      var accepts = cells[out.length];
      if (accepts && accepts.test(c)) out += c;
    });
    return out;
  }

  function initOtp(el) {
    if (el.__jlOtp) return;
    var input = el.querySelector(".jl-otp__input");
    if (!input) return;
    el.__jlOtp = true;

    var count = el.querySelectorAll(".jl-otp__cell").length;
    var cells = (el.dataset.mask || "#".repeat(count))
      .split("")
      .map(function (c) { return SYMBOLS[c]; })
      .filter(Boolean);
    var last = input.value;

    input.addEventListener("input", function () {
      var next = fit(input.value, cells);
      if (input.value !== next) {
        var caret = fit(input.value.slice(0, input.selectionStart), cells).length;
        input.value = next;
        input.setSelectionRange(caret, caret);
      }
      if (next !== last && next.length === cells.length) {
        el.dispatchEvent(new CustomEvent("jl-otp:complete", { detail: { value: next }, bubbles: true }));
      }
      last = next;
    });

    input.addEventListener("paste", function (e) {
      var code = fit(e.clipboardData.getData("text"), cells);
      if (input.readOnly || code.length < cells.length) return;
      // A whole code replaces what is there, wherever the caret is.
      e.preventDefault();
      input.value = code;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  }

  register("otp", function (root) {
    root.querySelectorAll(".jl-otp").forEach(initOtp);
  });
})();
