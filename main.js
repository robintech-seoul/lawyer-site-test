(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('gnb');
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', false); }
  });

  var track = document.querySelector('.cases__track');
  function step() { var c = track.querySelector('.case'); return c.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 0); }
  document.querySelector('.arrow--prev').addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
  document.querySelector('.arrow--next').addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });

  var form = document.getElementById('consult-form');
  var notice = form.querySelector('.form__notice');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { notice.textContent = '이름, 연락처, 내용을 모두 입력해주세요.'; return; }
    notice.textContent = '테스트 페이지입니다. 실제로 접수되지 않습니다.';
    form.reset();
  });
})();
