(function () {
  var KEY = "08190499-0af6-497c-bbc5-48b301d5fd3a", MAIL = "ayushmishra901999@gmail.com";
  var d = document, r = d.documentElement, tb = d.getElementById("theme");
  function lab() { tb.setAttribute("aria-label", r.getAttribute("data-theme") === "dark" ? "Switch to light mode" : "Switch to dark mode"); }
  if (tb) {
    lab(); tb.addEventListener("click", function () {
      var t = r.getAttribute("data-theme") === "dark" ? "light" : "dark"; r.setAttribute("data-theme", t);
      try { localStorage.setItem("theme", t); } catch (e) { } lab();
    });
  }
  var y = d.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
  var dlg = d.getElementById("contact"), op = d.getElementById("open-contact"), f = d.getElementById("cf"), s = d.getElementById("status");
  if (!dlg || !op) return;
  function msg(t, c) { s.textContent = t; s.className = c || ""; }
  function openDlg() { msg("Or email me directly at " + MAIL); dlg.showModal(); }
  op.addEventListener("click", function () { if (dlg.showModal) openDlg(); else location.href = "mailto:" + MAIL; });
  var em = d.querySelector('.social a[href^="mailto:"]');
  if (em && dlg.showModal) em.addEventListener("click", function (e) { e.preventDefault(); openDlg(); });
  d.getElementById("close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(f), n = String(fd.get("name")).trim(), m = String(fd.get("email")).trim(), g = String(fd.get("message")).trim();
    if (!n || !/^\S+@\S+\.\S+$/.test(m) || !g) { msg("Enter your name, a valid email and a message.", "err"); return; }
    if (fd.get("botcheck")) return;
    var b = f.querySelector("[type=submit]"); b.disabled = true; msg("Sending...");
    fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: KEY, subject: "Portfolio message from " + n, from_name: "Portfolio website", name: n, email: m, message: g })
    })
      .then(function (x) { return x.json(); })
      .then(function (j) { if (!j.success) throw 0; f.reset(); msg("Message sent. Thank you!", "ok"); })
      .catch(function () { msg("Could not send. Please email " + MAIL + " instead.", "err"); })
      .then(function () { b.disabled = false; });
  });
})();