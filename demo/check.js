/* Tiny assert for the three tests.html pages: check(name, got, want) prints a pass or fail
 * line; the page title ends as "PASS" or "FAIL n". */
(function () {
  var failed = 0;
  window.check = function (name, got, want) {
    var ok = JSON.stringify(got) === JSON.stringify(want);
    if (!ok) failed++;
    var line = document.createElement("div");
    line.textContent =
      (ok ? "PASS " : "FAIL ") +
      name +
      (ok ? "" : ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want));
    line.style.cssText = "font: 14px/1.6 monospace; color: " + (ok ? "green" : "crimson");
    document.getElementById("results").appendChild(line);
    document.title = failed ? "FAIL " + failed : "PASS";
  };
  /* Returns false when a handler called preventDefault. Keys sent from script never move focus natively. */
  window.key = function (el, name, shift) {
    return el.dispatchEvent(
      new KeyboardEvent("keydown", { key: name, shiftKey: !!shift, bubbles: true, cancelable: true })
    );
  };
  window.wait = function (ms) {
    return new Promise(function (r) {
      setTimeout(r, ms || 30);
    });
  };
})();
