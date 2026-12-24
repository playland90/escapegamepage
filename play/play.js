(function () {
  var f = document.getElementById('game'), w = document.getElementById('wait');
  var t = setTimeout(function () { w.className = 'slow'; }, 25000);
  function focus() { try { f.focus(); } catch (e) {} }
  f.addEventListener('load', function () { clearTimeout(t); f.className = 'on'; w.style.display = 'none'; focus();
    // 막 열린 직후에는 키보드가 넘어가지 않을 때가 있어 조금 뒤에 한 번 더 넘긴다
    setTimeout(function () { f.blur(); focus(); }, 400);
  });
  // 주소 뒤에 붙은 값(교실 번호 등)은 게임에 그대로 넘긴다
  f.src = GAME + location.search;
  // 다른 곳을 눌렀다 돌아와도 키보드가 게임으로 가게 한다
  window.addEventListener('focus', function () { setTimeout(focus, 0); });
})();
