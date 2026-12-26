// картка позиції: відкривається по натисканню, закривається хрестиком, тлом, Esc або кнопкою «Назад»
(function () {
  var view = document.querySelector('.view'), x = view.querySelector('.x'), img = view.querySelector('img'), last, timer;
  function open(item) {
    var pic = item.querySelector('img'), tag = item.querySelector('.tag');
    last = item; clearTimeout(timer);
    img.hidden = !pic; if (pic) img.src = pic.src;
    view.querySelector('h3').textContent = item.querySelector('h3').textContent;
    var small = item.querySelector('small').textContent;
    view.querySelector('small').textContent = tag ? (small ? small + ' · ' : '') + 'приклад позиції' : small;
    view.querySelector('b').textContent = item.querySelector('b').textContent;
    view.hidden = false; view.offsetWidth; view.classList.add('open');
    document.body.classList.add('viewing');
    history.pushState({ view: 1 }, ''); x.focus({ preventScroll: true });
  }
  function hide() {
    if (view.hidden) return;
    view.classList.remove('open'); document.body.classList.remove('viewing');
    timer = setTimeout(function () { view.hidden = true; }, 250);
    if (last) last.focus({ preventScroll: true });
  }
  function close() { if (history.state && history.state.view) history.back(); else hide(); }
  [].forEach.call(document.querySelectorAll('.item'), function (item) {
    item.addEventListener('click', function () { open(item); });
    item.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(item); } });
  });
  view.addEventListener('click', function (e) { if (e.target === view || e.target === x) close(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !view.hidden) close(); });
  addEventListener('popstate', hide);
})();
