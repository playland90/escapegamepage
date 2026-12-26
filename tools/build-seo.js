/*
 * 검색엔진용 정보 자동 생성기
 *   사용법: 저장소 폴더에서  node tools/build-seo.js
 *   games.js를 읽어서
 *     1) index.html의 SEO-LIST 자리에 게임 목록(HTML 글)을 넣고
 *     2) index.html의 SEO-JSONLD 자리에 구조화 데이터(JSON-LD)를 넣고
 *     3) sitemap.xml을 새로 만듭니다.
 *   새 게임을 games.js에 추가한 뒤 한 번 실행하면 됩니다.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://playland90.github.io/escapegamepage/';
const SHORT = '초등학습게임.enn.kr'; // 이 페이지로 연결되는 단축 주소
const SUBJ = { korean: '국어', math: '수학', social: '사회', science: '과학', practical: '실과', music: '음악', art: '미술', english: '영어' };

global.window = {};
require(path.join(ROOT, 'games.js'));
const CFG = window.SITE_CONFIG || {};
const GAMES = (window.ESCAPE_GAMES || []).filter(g => g.status === 'open');

const esc = s => String(s || '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const subj = g => SUBJ[g.subject || 'math'] || '수학';
const label = g => g.label ? `초등 ${g.label}` : `초등 ${g.grade}학년 ${g.semester}학기 ${subj(g)} 방탈출`;
const ESCAPES = GAMES.filter(g => !g.kind), OTHERS = GAMES.filter(g => g.kind); // 방탈출이 아닌 게임은 따로 셉니다
const name = g => `${g.title}${g.subtitle ? ' – ' + g.subtitle : ''}`;

/* 1) 게임 목록 HTML */
// 마지막 게임 이름의 받침에 맞춰 이/가를 고른다. 괄호 설명이 붙으면 그 끝 글자를 본다
const josa = l => { const g = l[l.length - 1]; if (!g) return '가'; const c = (g.access || g.title).replace(/[^가-힣]+$/, '').slice(-1).charCodeAt(0) - 0xAC00; return c % 28 ? '이' : '가'; };
const list = [
  '      <h2>초등 학습 게임 전체 목록</h2>',
  `      <p>${esc(CFG.creator || '초등교사 놀이대장')}이 만든 2022 개정 교육과정 초등 학습 게임 ${GAMES.length}개입니다. 모두 설치 없이 태블릿, 크롬북, PC에서 바로 실행할 수 있습니다.</p>`,
  `      <p>방탈출 게임 ${ESCAPES.length}개${OTHERS.length ? ', ' + OTHERS.map(g => `${esc(label(g))} 게임 「${esc(g.title)}」${g.access ? `(${esc(g.access)})` : ''}`).join(', ') : ''}${josa(OTHERS)} 있습니다.</p>`,
  `      <p>짧은 주소: ${SHORT}</p>`,
  '      <ul>',
  ...GAMES.map(g => [
    '        <li>',
    `          <h3>${esc(label(g))}: ${esc(name(g))}</h3>`,
    `          <p>${esc(g.summary)}</p>`,
    `          <p>단원: ${esc((g.units || []).join(', '))} · 수업 시간: ${esc(g.time)}</p>`,
    `          <img src="./${esc(g.id)}.png" alt="${esc(label(g))} ${esc(g.title)} 대표 이미지" width="1200" height="600" loading="lazy">`,
    `          <a href="${esc(new URL(g.playUrl).href)}">${esc(g.title)} 게임 바로 하기</a>`,
    g.blogUrl ? `          <a href="${esc(g.blogUrl)}">${esc(g.title)} 소개글·수업 안내 보기</a>` : '',
    '        </li>'
  ].filter(Boolean).join('\n')),
  '      </ul>'
].join('\n');

/* 2) JSON-LD 구조화 데이터 */
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': SITE + '#website',
      url: SITE,
      name: CFG.siteTitle || 'PlayLand 초등 학습 게임',
      inLanguage: 'ko-KR',
      author: { '@type': 'Person', name: CFG.creator || '초등교사 놀이대장', url: CFG.blogHome || 'https://playland.kr' }
    },
    {
      '@type': 'ItemList',
      name: '초등 학습 게임 목록',
      numberOfItems: GAMES.length,
      itemListElement: GAMES.map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'LearningResource',
          name: `${label(g)}: ${name(g)}`,
          description: g.summary,
          url: g.blogUrl || new URL(g.playUrl).href,
          image: SITE + g.id + '.png',
          inLanguage: 'ko-KR',
          learningResourceType: g.kind ? '학습 게임' : '방탈출 게임',
          educationalLevel: g.grades ? `초등학교 ${g.grades[g.grades.length - 1] - g.grades[0] === g.grades.length - 1 ? `${g.grades[0]}~${g.grades[g.grades.length - 1]}` : g.grades.join('·')}학년` : `초등학교 ${g.grade}학년`,
          teaches: (g.units || []).join(', '),
          timeRequired: g.time,
          isAccessibleForFree: true
        }
      }))
    }
  ]
};
const ldTag = '<script type="application/ld+json">' +
  JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>';

/* index.html 갱신 */
const idxPath = path.join(ROOT, 'index.html');
let html = fs.readFileSync(idxPath, 'utf8');
const put = (key, body) => {
  const re = new RegExp(`<!--${key}:START-->[\\s\\S]*?<!--${key}:END-->`);
  if (!re.test(html)) throw new Error(`index.html에 ${key} 표시가 없습니다.`);
  html = html.replace(re, () => `<!--${key}:START-->\n${body}\n<!--${key}:END-->`);
};
put('SEO-LIST', list);
put('SEO-JSONLD', '  ' + ldTag);
fs.writeFileSync(idxPath, html);

/* 3) sitemap.xml */
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${GAMES.map(g => `    <image:image><image:loc>${SITE}${g.id}.png</image:loc></image:image>`).join('\n')}
  </url>
</urlset>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap);

console.log(`완료: 게임 ${GAMES.length}개, sitemap.xml (${today})`);
