(function () {
  const $ = id => document.getElementById(id);
  const CFG = window.SITE_CONFIG || {};
  const GAMES = Array.isArray(window.ESCAPE_GAMES) ? window.ESCAPE_GAMES : [];
  const IMAGE_BASE = CFG.imageBase || './';
  const CREATOR_EMAIL = CFG.email || 'pabr2002@fe.jne.kr';

  const TEACHER_KEY = 'playland_escape_teacher_v1';

  /* 과목: 이름과 순서는 games.js의 ESCAPE_SUBJECTS에 있습니다. subject가 없는 게임은 수학으로 봅니다. */
  const SUBJECT_NAMES = window.ESCAPE_SUBJECTS || {};
  const subjOf = g => (g && g.subject) || 'math';
  const subjName = g => SUBJECT_NAMES[subjOf(g)] || '수학';
  const subjRank = g => { const i = Object.keys(SUBJECT_NAMES).indexOf(subjOf(g)); return i < 0 ? 99 : i; };

  /* 방탈출이 아닌 게임(games.js의 kind)과 여러 학년용 게임(grades) */
  const isEscape = g => !g.kind;
  const tagOf = g => g.label || `${g.grade}학년 ${g.semester}학기 ${subjName(g)}`;
  const fullName = g => g.label || `${tagOf(g)} 방탈출`;
  const pillCls = g => (g.grades ? 'gall' : `g${g.grade}`);
  const unitCnt = g => g.unitCount || (g.units || []).length;
  const hasGuide = g => /^https?:\/\//i.test(g.guideUrl || '');

  const state = {
    subject: 'all',
    grade: 'all',
    sem: 'all',
    openOnly: false,
    query: '',
    teacherMode: false
  };

  /* ---------- 유틸리티 ---------- */
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isPlayable(game) {
    if (!game || game.status !== 'open') return false;
    const url = (game.playUrl || '').trim();
    return /^https?:\/\//i.test(url) && !url.includes('여기에_');
  }

  function getThumbSrc(game) {
    return `${IMAGE_BASE}${game.id}.png`;
  }

  /* 한글 도메인 ASCII(퓨니코드) 자동 변환 */
  function toAsciiUrl(url) {
    try {
      return new URL(url).href;
    } catch (e) {
      return url;
    }
  }

  let toastTimer = null;
  function toast(msg, ms = 3000) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms);
  }

  /* ---------- 3단계 안전 복사 (이메일 & QR URL 공용) ---------- */
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, successMsg) {
    const done = () => toast(successMsg);
    const fail = () => prompt('자동 복사가 지원되지 않는 환경입니다. 아래 내용을 직접 복사해 주세요.', text);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => (fallbackCopy(text) ? done() : fail()));
    } else if (fallbackCopy(text)) {
      done();
    } else {
      fail();
    }
  }

  /* ---------- 저장소 (교사용 보기) ---------- */
  function loadStorage() {
    try {
      state.teacherMode = localStorage.getItem(TEACHER_KEY) === '1';
    } catch (e) {}
  }

  function saveTeacherMode() {
    try { localStorage.setItem(TEACHER_KEY, state.teacherMode ? '1' : '0'); } catch (e) {}
  }

  /* ---------- 모달 제어 ---------- */
  function openModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add('show');
    el.setAttribute('aria-hidden', 'false');
  }

  function closeModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove('show');
    el.setAttribute('aria-hidden', 'true');
  }

  function closeAllModals() {
    document.querySelectorAll('.overlay.show').forEach(el => closeModal(el.id));
  }

  /* ---------- 초기 정보 바인딩 ---------- */
  function initMeta() {
    if (CFG.siteTitle) $('siteTitle').textContent = CFG.siteTitle;
    if (CFG.siteSubtitle) $('siteSubtitle').textContent = CFG.siteSubtitle;
    if (CFG.logoImg) $('brandLogo').src = CFG.logoImg;
    if (CFG.blogHome) {
      $('brandLogoLink').href = CFG.blogHome;
      $('footBlog').href = CFG.blogHome;
    }
    if (CFG.creator) $('footCreator').textContent = CFG.creator;

    $('chkTeacherMode').checked = state.teacherMode;
    document.body.classList.toggle('teacher-mode', state.teacherMode);
  }

  /* ---------- 필터링 및 게임 카드 렌더링 ---------- */
  function getFilteredGames() {
    const q = state.query.trim().toLowerCase();
    const list = GAMES.filter(g => {
      if (state.subject !== 'all' && subjOf(g) !== state.subject && !(g.alsoSubjects || []).includes(state.subject)) return false;
      if (state.grade !== 'all' && !(g.grades || [g.grade]).map(String).includes(String(state.grade))) return false;
      if (state.sem !== 'all' && !g.grades && String(g.semester) !== String(state.sem)) return false;
      if (state.openOnly && !isPlayable(g)) return false;
      if (q) {
        const hay = [
          g.title,
          g.subtitle,
          g.summary,
          subjName(g),
          fullName(g),
          ...(g.grades ? g.grades.map(n => `${n}학년`) : [`${g.grade}학년`, `${g.semester}학기`, `${g.grade}-${g.semester}`]),
          ...(g.units || [])
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    /* 학년을 고르면 시작 학년과 상관없이 교과 순서로만 늘어놓습니다. */
    return state.grade === 'all' ? list : list.sort((a, b) => subjRank(a) - subjRank(b));
  }

  function buildFallbackHtml(g) {
    return `<div class="thumb-fallback">
      <span>🧭</span>
      <b>${escHtml(fullName(g))}</b>
      <small>${escHtml(g.id)}.png 준비 중</small>
    </div>`;
  }

  function renderGrid() {
    const list = getFilteredGames();
    const openTotal = GAMES.filter(isPlayable).length;
    $('resultCount').textContent = `표시 ${list.length}개 · 전체 ${GAMES.length}개 중 ${openTotal}개 플레이 가능`;

    const grid = $('gameGrid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">조건에 맞는 게임이 없습니다. 필터나 검색어를 초기화해 보세요.</div>`;
      return;
    }

    grid.innerHTML = list.map(g => {
      const playable = isPlayable(g);
      const unitsHtml = (g.units || []).map(u => `<span class="unit-tag">${escHtml(u)}</span>`).join('');
      const hasBlog = g.blogUrl && /^https?:\/\//i.test(g.blogUrl);

      return `<article class="card ${playable ? 'is-open' : 'is-soon'}" data-id="${escHtml(g.id)}">
        <div class="card-thumb-wrap js-open-detail" data-id="${escHtml(g.id)}">
          <img class="card-thumb" src="${escHtml(getThumbSrc(g))}" alt="${escHtml(g.title)}" loading="lazy">
          <div class="card-badges">
            <span class="grade-pill ${pillCls(g)}">${escHtml(tagOf(g))}</span>
            <span class="status-pill ${playable ? 'open' : 'soon'}">${playable ? '플레이 가능' : '출시 예정'}</span>
          </div>
        </div>

        <div class="card-body">
          <h2 class="card-title">${escHtml(g.title)}</h2>
          <p class="card-sub">${escHtml(g.subtitle)}</p>
          <div class="card-meta">
            <span>⏱ ${isEscape(g) ? '권장 ' : ''}${escHtml(g.time || '40분')}</span>
            <span>·</span>
            <span>📚 ${unitCnt(g)}개 단원</span>
            ${g.access ? `<span>·</span><span>🔑 ${escHtml(g.access)}</span>` : ''}
          </div>

          <div class="teacher-box">
            <div class="teacher-units">${unitsHtml}</div>
            <p class="teacher-tip">💡 ${escHtml(g.teacherTip || '수업 정리용 개별·모둠 활동으로 활용할 수 있습니다.')}</p>
            ${hasBlog ? `<a class="teacher-blog-link" href="${escHtml(g.blogUrl)}" target="_blank" rel="noopener">📝 수업 안내글 보기 (playland.kr) →</a>` : ''}
            ${hasGuide(g) ? `<a class="teacher-blog-link" href="${escHtml(g.guideUrl)}" target="_blank" rel="noopener">📖 ${escHtml(g.guideLabel || '선생님용 사용방법')} 보기 →</a>` : ''}
          </div>

          <div class="card-actions">
            ${playable
              ? `<a class="btn gold grow" data-play="${escHtml(g.id)}" href="${escHtml(toAsciiUrl(g.playUrl))}" target="_blank" rel="noopener">🚀 모험 시작</a>`
              : `<button type="button" class="btn ghost grow js-open-detail" data-id="${escHtml(g.id)}">🔒 준비 중 보기</button>`}
            <button type="button" class="btn sky js-open-qr" data-id="${escHtml(g.id)}" ${playable ? '' : 'disabled'} title="교실 TV용 QR코드 띄우기">QR</button>
            <button type="button" class="btn ghost js-open-detail" data-id="${escHtml(g.id)}">정보</button>
          </div>
        </div>
      </article>`;
    }).join('');

    /* 이미지 로드 실패 시 깨진 아이콘 대신 깔끔한 준비 중 카드 표시 */
    grid.querySelectorAll('.card-thumb').forEach(img => {
      img.addEventListener('error', () => {
        const wrap = img.closest('.card-thumb-wrap');
        const g = GAMES.find(x => x.id === wrap.dataset.id);
        img.remove();
        if (g && !wrap.querySelector('.thumb-fallback')) {
          wrap.insertAdjacentHTML('afterbegin', buildFallbackHtml(g));
        }
      }, { once: true });
    });

    grid.querySelectorAll('.js-open-detail').forEach(el => {
      el.addEventListener('click', () => openDetailModal(el.dataset.id));
    });
    grid.querySelectorAll('.js-open-qr').forEach(el => {
      el.addEventListener('click', () => openQrModal(el.dataset.id));
    });
  }

  /* ---------- 상세 보기 모달 ---------- */
  function openDetailModal(id) {
    const g = GAMES.find(x => x.id === id);
    if (!g) return;
    const playable = isPlayable(g);
    const unitsHtml = (g.units || []).map(u => `<span class="unit-tag">${escHtml(u)}</span>`).join('');
    const hasBlog = g.blogUrl && /^https?:\/\//i.test(g.blogUrl);

    $('detailBody').innerHTML = `
      <div class="detail-thumb-wrap" id="detailThumbWrap">
        <img src="${escHtml(getThumbSrc(g))}" alt="${escHtml(g.title)}" id="detailThumbImg">
      </div>
      <span class="badge-tag">${escHtml(tagOf(g))} · ${isEscape(g) ? '권장 ' : ''}${escHtml(g.time || '40분')}${g.access ? ` · ${escHtml(g.access)}` : ''} · ${playable ? '공개 중' : '출시 예정'}</span>
      <h2 class="detail-title">${escHtml(g.title)}</h2>
      <p class="detail-sub">${escHtml(g.subtitle)}</p>
      <p class="detail-summary">${escHtml(g.summary)}</p>
      <div class="detail-section-title">📚 포함 학습 단원</div>
      <div class="detail-units">${unitsHtml}</div>
      <div class="detail-tip"><b>👩‍🏫 수업 활용 팁:</b> ${escHtml(g.teacherTip || '개별 태블릿 또는 크롬북으로 1차시 안에 완주할 수 있습니다.')}</div>
      <div class="modal-actions detail-actions">
        ${playable
          ? `<a class="btn gold" data-play="${escHtml(g.id)}" href="${escHtml(toAsciiUrl(g.playUrl))}" target="_blank" rel="noopener">🚀 새 탭에서 모험 시작</a>
             <button type="button" class="btn sky" id="btnDetailQr">📱 교실용 QR 띄우기</button>`
          : `<button type="button" class="btn ghost" disabled>🔒 공개 준비 중입니다</button>`}
        ${hasBlog ? `<a class="btn mint" href="${escHtml(g.blogUrl)}" target="_blank" rel="noopener">📝 수업 안내글</a>` : ''}
        ${hasGuide(g) ? `<a class="btn violet" href="${escHtml(g.guideUrl)}" target="_blank" rel="noopener">📖 ${escHtml(g.guideLabel || '선생님용 사용방법')}</a>` : ''}
      </div>
    `;

    const dImg = $('detailThumbImg');
    if (dImg) {
      dImg.addEventListener('error', () => {
        const wrap = $('detailThumbWrap');
        dImg.remove();
        if (wrap) wrap.insertAdjacentHTML('afterbegin', buildFallbackHtml(g));
      }, { once: true });
    }

    if ($('btnDetailQr')) {$('btnDetailQr').onclick = () => {
        closeModal('detailModal');
        openQrModal(g.id);
      };
    }

    openModal('detailModal');
    fitDetailThumb();
  }

  /* 정보 창이 화면보다 조금 길면 썸네일을 비율 그대로 줄여 스크롤 없이 한 화면에 담기.
     (썸네일을 최소 크기까지 줄여도 넘치는 좁은 화면에서는 원래 크기로 두고 스크롤) */
  const DETAIL_THUMB_MIN_H = 150;
  function fitDetailThumb() {
    const card = document.querySelector('#detailModal .modal-card');
    const wrap = $('detailThumbWrap');
    if (!card || !wrap || !$('detailModal').classList.contains('show')) return;
    wrap.style.width = '';
    const overflow = card.scrollHeight - card.clientHeight;
    if (overflow <= 0) return;
    const newH = wrap.getBoundingClientRect().height - overflow - 2;
    if (newH < DETAIL_THUMB_MIN_H) return;
    wrap.style.width = `${Math.floor(newH * 16 / 9)}px`;
  }

  /* ---------- 대형 QR코드 모달 ---------- */
  function renderQrImageFallback(qrBox, asciiUrl) {
    const img = document.createElement('img');
    img.width = 240;
    img.height = 240;
    img.alt = '게임 접속 QR코드';
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&data=${encodeURIComponent(asciiUrl)}`;
    img.onerror = () => {
      qrBox.innerHTML = `<div class="qr-fallback">QR 이미지를 불러오지 못했습니다.<br><br>아래 [주소 복사] 버튼으로 링크를 공유해 주세요.</div>`;
    };
    qrBox.innerHTML = '';
    qrBox.appendChild(img);
  }

  function openQrModal(id) {
    const g = GAMES.find(x => x.id === id);
    if (!g || !isPlayable(g)) {
      toast('배포 주소가 등록된 공개 게임만 QR코드를 띄울 수 있습니다. (games.js의 playUrl 확인)');
      return;
    }

    const rawUrl = g.playUrl.trim();
    const asciiUrl = toAsciiUrl(rawUrl);

    $('qrGradeTag').textContent = fullName(g);
    $('qrTitle').textContent = g.title;
    $('qrUrlInput').value = rawUrl;
    $('btnQrLaunch').href = asciiUrl;

    const qrBox = $('qrBox');
    qrBox.innerHTML = '';

    /* 모달을 먼저 열어 오류가 나도 화면이 멈추지 않게 처리 */
    openModal('qrModal');

    if (typeof window.QRCode === 'function') {
      try {
        new window.QRCode(qrBox, {
          text: asciiUrl,
          width: 240,
          height: 240,
          colorDark: '#0b1320',
          colorLight: '#ffffff',
          correctLevel: window.QRCode.CorrectLevel.L
        });
        return;
      } catch (e) {
        console.error('QRCode 생성 오류:', e);
      }
    }

    renderQrImageFallback(qrBox, asciiUrl);
  }

  /* ---------- 과목 필터 자동 생성 ----------
     games.js에 실제로 들어 있는 과목만 SUBJECT_NAMES 순서대로 칩·드롭다운에 넣습니다.
     새 과목을 추가할 때는 games.js의 ESCAPE_SUBJECTS에 넣으면 됩니다. */
  function buildSubjectFilters() {
    const present = new Set(GAMES.map(subjOf));
    const subjects = Object.keys(SUBJECT_NAMES).filter(k => present.has(k));
    present.forEach(k => { if (!subjects.includes(k)) subjects.push(k); });

    $('subjTabs').innerHTML =
      '<button type="button" class="chip active" data-subj="all">전체 과목</button>' +
      subjects.map(k => `<button type="button" class="chip" data-subj="${escHtml(k)}">${escHtml(SUBJECT_NAMES[k] || k)}</button>`).join('');
    $('subjSelect').innerHTML =
      '<option value="all">전체 과목</option>' +
      subjects.map(k => `<option value="${escHtml(k)}">${escHtml(SUBJECT_NAMES[k] || k)}</option>`).join('');
  }

  function syncFilterUI() {
    $('gradeTabs').querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x.dataset.grade === state.grade));
    $('subjTabs').querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x.dataset.subj === state.subject));
    $('semTabs').querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x.dataset.sem === state.sem));
    $('gradeSelect').value = state.grade;
    $('subjSelect').value = state.subject;
    $('semSelect').value = state.sem;
    ['gradeSelect', 'subjSelect', 'semSelect'].forEach(id => $(id).classList.toggle('is-set', $(id).value !== 'all'));
  }

  /* ---------- 이벤트 바인딩 ---------- */
  function bindEvents() {
/* 학년·과목·학기: PC의 탭/칩과 휴대폰의 드롭다운이 항상 같은 값을 보여 주도록 한곳에서 처리 */
    const setFilter = (key, value) => {
      state[key] = String(value);
      syncFilterUI();
      renderGrid();
    };
    $('gradeTabs').querySelectorAll('.tab').forEach(btn => {
      btn.onclick = () => setFilter('grade', btn.dataset.grade);
    });
    $('subjTabs').addEventListener('click', e => {
      const btn = e.target.closest('.chip');
      if (btn) setFilter('subject', btn.dataset.subj);
    });
    $('semTabs').querySelectorAll('.chip').forEach(btn => {
      btn.onclick = () => setFilter('sem', btn.dataset.sem);
    });
    $('gradeSelect').onchange = e => setFilter('grade', e.target.value);
    $('subjSelect').onchange = e => setFilter('subject', e.target.value);
    $('semSelect').onchange = e => setFilter('sem', e.target.value);

    $('chkOpenOnly').onchange = e => {
      state.openOnly = e.target.checked;
      renderGrid();
    };

    $('searchInput').oninput = e => {
      state.query = e.target.value;
      renderGrid();
    };

    $('chkTeacherMode').onchange = e => {
      state.teacherMode = e.target.checked;
      document.body.classList.toggle('teacher-mode', state.teacherMode);
      saveTeacherMode();
      toast(state.teacherMode ? '👩‍🏫 교사용 보기가 켜졌습니다. 단원 정보와 수업 팁이 표시됩니다.' : '학생용 기본 화면으로 전환했습니다.');
    };

    $('btnCredit').onclick = () => openModal('creditModal');

    $('btnCopyQrUrl').onclick = () => {
      const val = $('qrUrlInput').value;
      if (val) copyText(val, '게임 접속 주소가 복사되었습니다!');
    };

    document.querySelectorAll('.js-copy-email').forEach(btn => {
      btn.onclick = () => copyText(CREATOR_EMAIL, `이메일(${CREATOR_EMAIL})이 클립보드에 복사되었습니다!`);
    });

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.onclick = () => closeModal(btn.dataset.close);
    });

    document.querySelectorAll('.overlay').forEach(ov => {
      ov.addEventListener('click', e => {
        if (e.target === ov) closeModal(ov.id);
      });
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeAllModals();
    });

    window.addEventListener('resize', fitDetailThumb);
  }

  /* ---------- 모바일 헤더 축소 ----------
     모바일(640px 이하)에서는 스크롤을 내리면 로고·제목 줄은 위로 밀려 올라가고
     [교사용 보기 · 문의 · 제작자] 버튼 줄만 상단에 고정됩니다.
     sticky의 top 값을 "버튼 줄 위쪽 높이"만큼 음수로 주는 방식이라
     스크롤 이벤트 없이 동작하고, 화면이 튀는 현상도 없습니다. */
  function initCompactHeader() {
    const bar = document.querySelector('.topbar');
    const actions = document.querySelector('.top-actions');
    if (!bar || !actions) return;
    const update = () => {
      const hide = Math.max(0, actions.offsetTop - 8);
      bar.style.setProperty('--topbar-hide', `${hide}px`);
    };
    update();
    window.addEventListener('resize', update);
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(bar);
  }

  /* ---------- 휴대폰 접속 안내 ----------
     휴대폰(화면 폭 640px 이하, 또는 짧은 변이 600px 미만인 터치 기기)으로 접속하면
     큰 화면 권장 안내를 띄웁니다. 태블릿·크롬북·PC에서는 뜨지 않습니다.
     같은 탭에서는 한 번만, '다시 보지 않기'를 체크하면 그 기기에서는 더 이상 뜨지 않습니다. */
  const PHONE_SKIP_KEY = 'playland_escape_phone_notice_off_v1';
  const PHONE_SEEN_KEY = 'playland_escape_phone_notice_seen';

  function isPhone() {
    const narrow = window.matchMedia('(max-width: 640px)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const shortSide = Math.min(window.screen.width, window.screen.height);
    return narrow || (coarse && shortSide < 600);
  }

  function initPhoneNotice() {
    if (!$('phoneModal')) return;
    let skip = false, seen = false;
    try { skip = localStorage.getItem(PHONE_SKIP_KEY) === '1'; } catch (e) {}
    try { seen = sessionStorage.getItem(PHONE_SEEN_KEY) === '1'; } catch (e) {}

    const close = () => {
      try {
        if ($('chkPhoneSkip').checked) localStorage.setItem(PHONE_SKIP_KEY, '1');
        sessionStorage.setItem(PHONE_SEEN_KEY, '1');
      } catch (e) {}
      closeModal('phoneModal');
    };
    $('btnPhoneOk').onclick = close;
    /* 바깥 영역 클릭·ESC로 닫혀도 같은 탭에서는 다시 뜨지 않도록 기록 */
    $('phoneModal').addEventListener('click', e => { if (e.target === $('phoneModal')) close(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && $('phoneModal').classList.contains('show')) close();
    }, true);

    if (!skip && !seen && isPhone()) openModal('phoneModal');
  }

  /* ---------- 필터 보조 ----------
     - 휴대폰에서는 검색창 안내 문구를 짧게
     - PC에서 과목 칩이 넘칠 때 마우스 휠로 가로 스크롤 */
  function initFilterExtras() {
    const input = $('searchInput');
    const fullPh = input.getAttribute('placeholder');
    const mq = window.matchMedia('(max-width: 640px)');
    const applyPh = () => input.setAttribute('placeholder', mq.matches ? '제목·단원 검색' : fullPh);
    applyPh();
    if (mq.addEventListener) mq.addEventListener('change', applyPh); else mq.addListener(applyPh);

    const sc = document.querySelector('.subj-scroll');
    if (sc) {
      sc.addEventListener('wheel', e => {
        if (sc.scrollWidth <= sc.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        sc.scrollLeft += e.deltaY;
        e.preventDefault();
      }, { passive: false });
    }
  }

  /* ---------- 문의(메시지 보내기) ----------
     구글 앱스 스크립트 웹 앱(CFG.contactUrl)으로 글을 보내면 선생님 메일함으로 전달됩니다.
     창을 닫거나 전송에 실패해도 쓴 글은 지우지 않고, 보낸 뒤에만 비웁니다. */
  function initContact() {
    const url = CFG.contactUrl || '';
    if (!/^https?:\/\//i.test(url)) return;

    const WAIT_MS = 30000;
    const FAIL_TEXT = {
      busy: '지금 메시지가 많이 들어오고 있어요. 10분쯤 뒤에 다시 보내 주세요.',
      full: '오늘 받을 수 있는 메시지가 다 찼어요. 내일 다시 보내거나 메일로 보내 주세요.',
      blocked: '메시지를 보내지 못했어요. 잠시 뒤 다시 누르거나 메일로 보내 주세요.'
    };
    const FAIL_DEFAULT = '메시지를 보내지 못했어요. 쓴 글은 그대로 있으니 다시 누르거나 메일로 보내 주세요.';

    const form = $('contactForm'), msg = $('contactMessage'), mail = $('contactEmail'), send = $('contactSend');
    let openedAt = 0, sentAt = 0, sending = false, msgId = '';

    GAMES.forEach(g => {
      const name = `${g.title} (${g.label || tagOf(g)})`;
      $('contactGame').add(new Option(name, name));
    });

    const showError = (text, withCopy) => {
      $('contactErrorText').textContent = text;
      $('contactCopy').hidden = !withCopy;
      $('contactError').hidden = !text;
      if (text) $('contactError').scrollIntoView({ block: 'nearest' });
    };
    const count = () => { $('contactCount').textContent = `${msg.value.length} / ${msg.maxLength}`; };
    /* 글이 바뀌면 새 글로 봅니다. 같은 글을 다시 보내면 번호가 같아 메일이 두 번 가지 않습니다. */
    form.addEventListener('input', () => { msgId = ''; showError(''); count(); });

    document.querySelectorAll('.js-contact, .js-contact-part').forEach(el => { el.hidden = false; });
    document.querySelectorAll('.js-contact').forEach(btn => {
      btn.onclick = () => {
        closeAllModals();
        if (!openedAt) openedAt = Date.now();
        openModal('contactModal');
        if (!window.matchMedia('(pointer: coarse)').matches) msg.focus();
      };
    });

    form.onsubmit = async e => {
      e.preventDefault();
      if (sending) return;
      const message = msg.value.trim(), email = mail.value.trim();
      if (message.length < 2) { showError('내용을 적어 주세요.'); msg.focus(); return; }
      if (email && !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) {
        showError('메일 주소를 다시 확인해 주세요. 답장이 필요 없으면 비워 두세요.'); mail.focus(); return;
      }
      const left = Math.ceil((sentAt + WAIT_MS - Date.now()) / 1000);
      if (sentAt && left > 0) { showError(`방금 메시지를 보냈어요. ${left}초 뒤에 다시 보낼 수 있어요.`); return; }

      sending = true;
      showError('');
      send.disabled = true;
      send.textContent = '보내는 중…';
      msgId = msgId || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
      const locked = [...form.querySelectorAll('input, select, textarea')];
      const data = {
        id: msgId, message, email,
        kind: form.elements.kind.value,
        game: $('contactGame').value,
        trap: $('contactTrap').value,
        elapsed: Date.now() - openedAt
      };
      locked.forEach(el => { el.disabled = true; });

      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 30000);
      let res = {};
      try {
        /* 머리글을 따로 넣지 않아야(text/plain) 앱스 스크립트가 다른 사이트의 요청을 받아 줍니다. */
        const r = await fetch(url, { method: 'POST', body: JSON.stringify(data), signal: ctl.signal });
        res = await r.json();
      } catch (err) {}
      clearTimeout(timer);

      sending = false;
      send.disabled = false;
      send.textContent = '보내기';
      locked.forEach(el => { el.disabled = false; });
      if (res && res.ok) {
        sentAt = Date.now();
        msgId = '';
        form.reset();
        count();
        closeModal('contactModal');
        toast('✉️ 메시지를 보냈어요. 고맙습니다!');
      } else {
        showError(FAIL_TEXT[res && res.reason] || FAIL_DEFAULT, true);
        openModal('contactModal');
      }
    };
  }

  /* ---------- 통계 (방문자 수, 모험 시작 횟수) ----------
     구글 폼(CFG.statsUrl)에 "방문 dwm", "시작 게임이름" 한 줄만 보냅니다.
     d·w·m은 이 기기의 오늘·이번 주·이번 달 첫 방문 표시입니다. 기기를 구별하는 번호는 만들지도 보내지도 않습니다.
     주소 뒤에 ?stats=off 를 붙여 한 번 열면 그 기기는 통계에서 빠지고, ?stats=on 이면 다시 셉니다. */
  function initStats() {
    const LAST_KEY = 'playland_stats_last_v2';
    const OFF_KEY = 'playland_stats_off_v1';
    const [url, field] = (CFG.statsUrl || '').split('?');
    if (!/^https?:\/\//i.test(url) || !/^entry\.\d+$/.test(field || '')) return;

    const read = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
    const write = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
    const opt = new URLSearchParams(location.search).get('stats');
    if (opt === 'off') { write(OFF_KEY, '1'); toast('이 기기는 이제 통계에서 빠집니다.'); }
    if (opt === 'on') { write(OFF_KEY, ''); toast('이 기기를 다시 통계에 넣습니다.'); }
    if (read(OFF_KEY) === '1' || navigator.webdriver) return;

    const send = text => {
      try {
        fetch(url, { method: 'POST', mode: 'no-cors', credentials: 'omit', keepalive: true, body: new URLSearchParams({ [field]: text }) }).catch(() => {});
      } catch (e) {}
    };

    /* 한국 시각으로 오늘, 이번 주 월요일, 이번 달 */
    const now = new Date(Date.now() + 9 * 3600000);
    const day = now.toISOString().slice(0, 10);
    const week = new Date(now.getTime() - ((now.getUTCDay() + 6) % 7) * 86400000).toISOString().slice(0, 10);
    const cur = [day, week, day.slice(0, 7)];
    const last = read(LAST_KEY).split('|');
    write(LAST_KEY, cur.join('|'));
    send(`방문 ${['d', 'w', 'm'].filter((c, i) => last[i] !== cur[i]).join('') || '-'}`);

    let prev = '', prevAt = 0;
    const onPlay = e => {
      const a = e.target.closest && e.target.closest('a[data-play]');
      if (!a || (e.type === 'auxclick' && e.button !== 1)) return;
      const g = GAMES.find(x => x.id === a.dataset.play);
      /* 연달아 두 번 누른 것은 한 번으로 */
      if (!g || (prev === g.id && Date.now() - prevAt < 2000)) return;
      prev = g.id;
      prevAt = Date.now();
      send(`시작 ${`${g.title} (${g.label || tagOf(g)})`.slice(0, 80)}`);
    };
    document.addEventListener('click', onPlay);
    document.addEventListener('auxclick', onPlay);
  }

  /* ---------- 실행 ---------- */
  loadStorage();
  initMeta();
  buildSubjectFilters();
  bindEvents();
  initContact();
  initStats();
  renderGrid();
  initCompactHeader();
  initFilterExtras();
  initPhoneNotice();
})();
