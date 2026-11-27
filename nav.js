// Opens and closes the section lists under Research and Teaching.
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.sub-toggle');
  document.querySelectorAll('.has-sub.open').forEach(function (el) {
    if (!btn || el !== btn.parentElement) {
      el.classList.remove('open');
      el.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false');
    }
  });
  if (btn) {
    var open = btn.parentElement.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
});
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  document.querySelectorAll('.has-sub.open').forEach(function (el) {
    el.classList.remove('open');
    el.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false');
  });
});
