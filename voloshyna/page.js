// плавна поява блоків і підсвітка активного розділу; без JS усе видно одразу
(function () {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove('wait'); io.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -40px' });
  [].forEach.call(document.querySelectorAll('.reveal'), function (el) {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el); }
  });
  var links = [].slice.call(document.querySelectorAll('.cats a')), nav = document.querySelector('.cats');
  var spy = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      if (!x.isIntersecting) return;
      links.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + x.target.id;
        a.classList.toggle('on', on);
        if (on) nav.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      });
    });
  }, { rootMargin: '-25% 0px -65%' });
  [].forEach.call(document.querySelectorAll('.sec'), function (s) { spy.observe(s); });
})();
