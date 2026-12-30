/* JLDS behavior — Input. A .jl-input-reveal button shows and hides the password in its
 * .jl-input-wrap. Requires core.js (or the all.js bundle). */
(function () {
  function register(name, fn) {
    var J = (window.JLDS = window.JLDS || {});
    if (J.register) J.register(name, fn);
    else (J._pending = J._pending || []).push([name, fn]);
  }

  function initReveal(btn) {
    if (btn.__jlReveal) return;
    btn.__jlReveal = true;
    var wrap = btn.closest(".jl-input-wrap");
    var input = wrap && wrap.querySelector(".jl-input");
    if (!input) return;

    function show(shown) {
      input.type = shown ? "text" : "password";
      btn.setAttribute("aria-pressed", String(shown));
    }
    show(false);
    btn.addEventListener("mousedown", function (e) {
      e.preventDefault(); // keep focus, and the phone keyboard, in the field
    });
    btn.addEventListener("click", function () {
      show(input.type === "password");
    });
    // Hide it again on submit, so the browser doesn't remember the password as plain text.
    if (btn.form) {
      btn.form.addEventListener("submit", function () {
        show(false);
      });
    }
  }

  register("input", function (root) {
    root.querySelectorAll(".jl-input-reveal").forEach(initReveal);
  });
})();
