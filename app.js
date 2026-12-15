(function () {
  const $ = id => document.getElementById(id);
  const CFG = window.SITE_CONFIG || {};
  const GAMES = Array.isArray(window.ESCAPE_GAMES) ? window.ESCAPE_GAMES : [];
  const IMAGE_BASE = CFG.imageBase || './';
  const CREATOR_EMAIL = CFG.email || 'pabr2002@fe.jne.kr';

  const STAMP_KEY = 'playland_escape_stamps_v1';
  const TEACHER_KEY = 'playland_escape_teacher_v1';

  /* 과목: subject가 없는 게임은 수학으로 봅니다. */
  const SUBJECT_NAMES = { math: '수학', science: '과학' };
  const subjOf = g => (g && g.subject) || 'math';
  const subjName = g => SUBJECT_NAMES[subjOf(g)] || '수학';

  const state = {
    subject: 'all',
    grade: 'all',
    sem: 'all',
    openOnly: false,
    query: '',
    teacherMode: false,
    stamps: {}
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

  /* ---------- 저장소 (스탬프북 & 교사용 보기) ---------- */
  function loadStorage() {
    try {
      const rawStamps = localStorage.getItem(STAMP_KEY);
      if (rawStamps) state.stamps = JSON.parse(rawStamps) || {};
      state.teacherMode = localStorage.getItem(TEACHER_KEY) === '1';
    } catch (e) {}
  }

  function saveStamps() {
    try { localStorage.setItem(STAMP_KEY, JSON.stringify(state.stamps)); } catch (e) {}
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
    updateStampCounter();
  }

  function updateStampCounter() {
    const doneCnt = GAMES.filter(g => state.stamps[g.id]).length;
    $('stampCount').textContent = `${doneCnt}/${GAMES.length}`;
  }

  /* ---------- 필터링 및 게임 카드 렌더링 ---------- */
  function getFilteredGames() {
    const q = state.query.trim().toLowerCase();
    return GAMES.filter(g => {
      if (state.subject !== 'all' && subjOf(g) !== state.subject) return false;
      if (state.grade !== 'all' && String(g.grade) !== String(state.grade)) return false;
      if (state.sem !== 'all' && String(g.semester) !== String(state.sem)) return false;
      if (state.openOnly && !isPlayable(g)) return false;
      if (q) {
        const hay = [
          g.title,
          g.subtitle,
          g.summary,
          subjName(g),
          `${g.grade}학년`,
          `${g.semester}학기`,
          `${g.grade}-${g.semester}`,
          ...(g.units || [])
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function buildFallbackHtml(g) {
    return `<div class="thumb-fallback">
      <span>🧭</span>
      <b>${g.grade}학년 ${g.semester}학기 ${subjName(g)} 방탈출</b>
      <small>${escHtml(g.id)}.png 준비 중</small>
    </div>`;
  }

  function renderGrid() {
    const list = getFilteredGames();
    const openTotal = GAMES.filter(isPlayable).length;
    $('resultCount').textContent = `표시 ${list.length}개 · 전체 ${GAMES.length}개 중 ${openTotal}개 플레이 가능`;

    const grid = $('gameGrid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="empty-state">조건에 맞는 방탈출 게임이 없습니다. 필터나 검색어를 초기화해 보세요.</div>`;
      return;
    }

    grid.innerHTML = list.map(g => {
      const playable = isPlayable(g);
      const stamped = !!state.stamps[g.id];
      const unitsHtml = (g.units || []).map(u => `<span class="unit-tag">${escHtml(u)}</span>`).join('');
      const hasBlog = g.blogUrl && /^https?:\/\//i.test(g.blogUrl);

      return `<article class="card ${playable ? 'is-open' : 'is-soon'}" data-id="${escHtml(g.id)}">
        <div class="card-thumb-wrap js-open-detail" data-id="${escHtml(g.id)}">
          <img class="card-thumb" src="${escHtml(getThumbSrc(g))}" alt="${escHtml(g.title)}" loading="lazy">
          <div class="card-badges">
            <span class="grade-pill g${g.grade}">${g.grade}학년 ${g.semester}학기 ${subjName(g)}</span>
            <span class="status-pill ${playable ? 'open' : 'soon'}">${playable ? '플레이 가능' : '출시 예정'}</span>
          </div>
          ${stamped ? '<span class="stamp-ribbon">🏆 클리어 완료</span>' : ''}
        </div>

        <div class="card-body">
          <h2 class="card-title">${escHtml(g.title)}</h2>
          <p class="card-sub">${escHtml(g.subtitle)}</p>
          <div class="card-meta">
            <span>⏱ 권장 ${escHtml(g.time || '40분')}</span>
            <span>·</span>
            <span>📚 ${(g.units || []).length}개 단원</span>
          </div>

          <div class="teacher-box">
            <div class="teacher-units">${unitsHtml}</div>
            <p class="teacher-tip">💡 ${escHtml(g.teacherTip || '수업 정리용 개별·모둠 활동으로 활용할 수 있습니다.')}</p>
            ${hasBlog ? `<a class="teacher-blog-link" href="${escHtml(g.blogUrl)}" target="_blank" rel="noopener">📝 수업 안내글 보기 (playland.kr) →</a>` : ''}
          </div>

          <div class="card-actions">
            ${playable
              ? `<a class="btn gold grow" href="${escHtml(toAsciiUrl(g.playUrl))}" target="_blank" rel="noopener">🚀 모험 시작</a>`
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
    const stamped = !!state.stamps[g.id];
    const unitsHtml = (g.units || []).map(u => `<span class="unit-tag">${escHtml(u)}</span>`).join('');
    const hasBlog = g.blogUrl && /^https?:\/\//i.test(g.blogUrl);

    $('detailBody').innerHTML = `
      <div class="detail-thumb-wrap" id="detailThumbWrap">
        <img src="${escHtml(getThumbSrc(g))}" alt="${escHtml(g.title)}" id="detailThumbImg">
      </div>
      <span class="badge-tag">${g.grade}학년 ${g.semester}학기 ${subjName(g)} · 권장 ${escHtml(g.time || '40분')} · ${playable ? '공개 중' : '출시 예정'}</span>
      <h2 class="detail-title">${escHtml(g.title)}</h2>
      <p class="detail-sub">${escHtml(g.subtitle)}</p>
      <p class="detail-summary">${escHtml(g.summary)}</p>
      <div class="detail-section-title">📚 포함 학습 단원</div>
      <div class="detail-units">${unitsHtml}</div>
      <div class="detail-tip"><b>👩‍🏫 수업 활용 팁:</b> ${escHtml(g.teacherTip || '개별 태블릿 또는 크롬북으로 1차시 안에 완주할 수 있습니다.')}</div>
      <div class="modal-actions detail-actions">
        ${playable
          ? `<a class="btn gold" href="${escHtml(toAsciiUrl(g.playUrl))}" target="_blank" rel="noopener">🚀 새 탭에서 모험 시작</a>
             <button type="button" class="btn sky" id="btnDetailQr">📱 교실용 QR 띄우기</button>`
          : `<button type="button" class="btn ghost" disabled>🔒 공개 준비 중입니다</button>`}
        ${hasBlog ? `<a class="btn mint" href="${escHtml(g.blogUrl)}" target="_blank" rel="noopener">📝 수업 안내글</a>` : ''}
        ${(playable || stamped)
          ? `<button type="button" class="btn ghost" id="btnDetailStamp">${stamped ? '🏆 클리어 도장 취소' : '🏅 클리어 도장 찍기'}</button>`
          : ''}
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

    if ($('btnDetailStamp')) {
      $('btnDetailStamp').onclick = () => {
        toggleStamp(g.id);
        openDetailModal(g.id);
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
    img.alt = '방탈출 접속 QR코드';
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

    $('qrGradeTag').textContent = `${g.grade}학년 ${g.semester}학기 ${subjName(g)} 방탈출`;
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

  /* ---------- 스탬프북 모달 ---------- */
  function toggleStamp(id) {
    const g = GAMES.find(x => x.id === id);
    if (!g) return;
    if (state.stamps[id]) {
      delete state.stamps[id];
      toast(`${g.grade}학년 ${g.semester}학기 ${subjName(g)} 클리어 도장을 해제했습니다.`);
    } else if (!isPlayable(g)) {
      /* 출시 전 게임은 도장을 찍을 수 없음 (기존에 찍힌 도장 해제만 허용) */
      toast(`🔒 ${g.grade}학년 ${g.semester}학기 ${subjName(g)} 방탈출은 아직 공개 준비 중입니다.`);
      return;
    } else {
      state.stamps[id] = true;
      toast(`🏆 ${g.grade}학년 ${g.semester}학기 ${subjName(g)} 방탈출 클리어 도장을 찍었습니다!`);
    }
    saveStamps();
    updateStampCounter();
    renderGrid();
    if ($('stampModal').classList.contains('show')) renderStampBook();
  }

  function renderStampBook() {
    const total = GAMES.length;
    const doneCnt = GAMES.filter(g => state.stamps[g.id]).length;
    const pct = total ? Math.round((doneCnt / total) * 100) : 0;
    $('stampProgressText').textContent = `${doneCnt} / ${total} 완료 (${pct}%)`;
    $('stampProgressBar').style.width = `${pct}%`;

    $('stampGrid').innerHTML = GAMES.map(g => {
      const done = !!state.stamps[g.id];
      const locked = !isPlayable(g) && !done;
      return `<button type="button" class="stamp-item ${done ? 'done' : ''} ${locked ? 'locked' : ''}" data-id="${escHtml(g.id)}" ${locked ? 'disabled title="공개 준비 중인 방탈출입니다"' : ''}>
        <span class="stamp-mark">${done ? '🏆' : (locked ? '🔒' : '⬜')}</span>
        <b>${g.grade}학년 ${g.semester}학기 ${subjName(g)}</b>
        <small>${escHtml(g.title)}</small>
        ${locked ? '<em class="stamp-soon">출시 예정</em>' : ''}
      </button>`;
    }).join('');

    $('stampGrid').querySelectorAll('.stamp-item').forEach(btn => {
      btn.onclick = () => toggleStamp(btn.dataset.id);
    });
  }

  /* ---------- 과목 필터 자동 생성 ----------
     games.js에 실제로 들어 있는 과목만 SUBJECT_NAMES 순서대로 칩·드롭다운에 넣습니다.
     새 과목을 추가할 때는 SUBJECT_NAMES에 이름만 넣으면 됩니다. */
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

    $('btnStampBook').onclick = () => {
      renderStampBook();
      openModal('stampModal');
    };

    $('btnResetStamps').onclick = () => {
      if (!confirm('저장된 스탬프 기록을 모두 초기화할까요?')) return;
      state.stamps = {};
      saveStamps();
      updateStampCounter();
      renderStampBook();
      renderGrid();
      toast('스탬프북을 초기화했습니다.');
    };

    $('btnCredit').onclick = () => openModal('creditModal');

    $('btnCopyQrUrl').onclick = () => {
      const val = $('qrUrlInput').value;
      if (val) copyText(val, '방탈출 접속 주소가 복사되었습니다!');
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
     [스탬프북 · 교사용 보기 · ©] 버튼 줄만 상단에 고정됩니다.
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

  /* ---------- 실행 ---------- */
  loadStorage();
  initMeta();
  buildSubjectFilters();
  bindEvents();
  renderGrid();
  initCompactHeader();
  initFilterExtras();
  initPhoneNotice();
})();
