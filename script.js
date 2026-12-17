// Back-to-top button
(function () {
  var btn = document.getElementById('move-top');
  if (btn) {
    window.addEventListener('scroll', function () { btn.classList.toggle('visible', window.scrollY > 300); });
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
  // Smooth scrolling for in-page anchors (ignores empty "#" links)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h.length < 2) return;
    a.addEventListener('click', function (e) {
      var t = document.querySelector(h);
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
  // Demo auth forms (no back end yet)
  var f = document.getElementById('auth-form');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('auth-msg');
      var p = document.getElementById('password'), c = document.getElementById('confirm-password');
      if (c && p.value !== c.value) { msg.className = 'alert alert-danger'; msg.textContent = 'The passwords do not match. Please re-enter them.'; return; }
      if (p.value.length < 6) { msg.className = 'alert alert-danger'; msg.textContent = 'Use a password of at least 6 characters.'; return; }
      msg.className = 'alert alert-success';
      msg.textContent = c ? 'Form checked. This is a front-end demo, so no account was created.' : 'Form checked. This is a front-end demo, so no one was signed in.';
    });
  }
})();
