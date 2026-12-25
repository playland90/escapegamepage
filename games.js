window.SITE_CONFIG = {
  siteTitle: 'PlayLand 초등 학습 게임',
  siteSubtitle: '2022 개정 · 설치 X · 실명 수집 X · 광고 X',
  creator: '초등교사 놀이대장',
  blogHome: 'https://playland.kr',
  email: 'pabr2002@fe.jne.kr',
  /* 문의 우체통(구글 앱스 스크립트 웹 앱) 주소. 비워 두면 [문의] 버튼이 보이지 않습니다. */
  contactUrl: 'https://script.google.com/macros/s/AKfycbzMQRqEAe-ArF3TEPBMwamYpwj86J-xPPYHd0AwSxTsOq4pV-Z3ybEUZfTGeHoSW6Na/exec',
  /* 통계 수집 주소(구글 폼). 비워 두면 방문자 수와 모험 시작 횟수를 세지 않습니다. */
  statsUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdV6WRUwR_5PrDi3_EHWDOLaEQOSAlVkjTKSHY3Yl7SX7H2HQ/formResponse?entry.990610130',
  logoImg: './playlandlogo.png',
  imageBase: './'
};

/* 방탈출이 아닌 게임(kind: 'rpg' 등)은 아래 값을 더 씁니다.
     label    : 'O학년 O학기 과목 방탈출' 대신 보일 이름
     grades   : 여러 학년에 해당할 때 학년 목록 (학기는 전체로 봅니다)
     access   : 접속할 때 필요한 것
     guideUrl : 선생님용 사용방법 그림 주소 */
/* 카드는 아래 적힌 순서대로 나옵니다. 시작 학년 순서로 놓고, 같은 학년 안에서는 수학, 사회, 과학, 영어 순서입니다. */
window.ESCAPE_GAMES = [
  {
    id: 'mathrpg', kind: 'rpg', label: '1~6학년 수학 RPG', grades: [1, 2, 3, 4, 5, 6], status: 'open',
    title: '수학 RPG 어드벤처 2.0',
    subtitle: '문제를 풀어 몬스터를 물리쳐라!',
    summary: '수학 문제를 맞혀 몬스터를 물리치고 캐릭터를 키우는 수학 RPG입니다. 2022 개정 교육과정 1~6학년 수학 전 단원을 75개 단원으로 담아, 계산뿐 아니라 도형, 측정, 규칙, 그래프 문제도 나옵니다. 퀘스트와 오답 복습이 있어 꾸준히 연습할 수 있고, 선생님은 과제를 내고 학생별 정답률과 오답을 볼 수 있습니다.',
    units: ['덧셈과 뺄셈', '곱셈구구', '곱셈과 나눗셈', '약수와 배수', '분수와 소수', '비와 비율', '비례식과 비례배분', '큰 수와 어림', '시각과 시간', '길이·들이·무게', '각도', '평면도형', '입체도형', '둘레와 넓이', '겉넓이와 부피', '규칙 찾기', '표와 그래프', '평균과 가능성'],
    unitCount: 75,
    time: '10분부터',
    access: '별명·PIN 가입',
    teacherTip: '교사 회원가입을 하면 학급 코드가 나옵니다. 학생이 [우리 반]에 코드를 넣으면 과제 진행과 단원별 정답률을 볼 수 있습니다. 수업 마무리 10분이나 아침 활동에 쓰기 좋습니다.',
    playUrl: 'https://초등수학rpg.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-%ec%88%98%ed%95%99%ea%b2%8c%ec%9e%84-%ec%88%98%ed%95%99-rpg-%ec%96%b4%eb%93%9c%eb%b2%a4%ec%b2%98-2-0%eb%ac%b4%eb%a3%8c-%ea%b4%91%ea%b3%a0x/',
    guideUrl: 'https://raw.githubusercontent.com/playland90/mathrpg/main/assets/guide/teacher_guide.webp?v=2'
  },
  {
    id: 'geomgaek', kind: 'action', label: '1~6학년 맞춤법', grades: [1, 2, 3, 4, 5, 6], subject: 'korean', status: 'open',
    title: '띄어쓰기 검객',
    subtitle: '붙어 있는 문장을 베어라!',
    summary: '도깨비가 몽땅 붙여 놓은 문장을 손가락으로 베어 띄우고, 틀린 말을 찾아 베는 맞춤법·띄어쓰기 게임입니다. 낱말, 문장, 띄어쓰기, 도깨비 대장의 네 고개를 넘으며 14문제를 풉니다. 1~2학년, 3~4학년, 5~6학년 난이도로 나뉘고, 점수에 따라 다섯 등급의 훈장을 받습니다.',
    units: ['받침과 겹받침', '헷갈리는 낱말', '문장 부호', '높임 표현', '문장 호응', '띄어쓰기'],
    time: '5분부터',
    teacherTip: '시작 전 연습에서 색 표시 읽는 법을 함께 확인해 주세요. 초록은 바른 것, 빨강은 틀린 것, 노랑은 띄어 쓸 곳을 베라는 뜻입니다. 첫 화면의 [문제 모아 보기]에서 모든 문제와 정답을 미리 볼 수 있습니다. 훈장은 사용한 기기에만 저장됩니다.',
    playUrl: 'https://띄어쓰기검객.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-%eb%a7%9e%ec%b6%a4%eb%b2%95%ea%b2%8c%ec%9e%84-%eb%9d%84%ec%96%b4%ec%93%b0%ea%b8%b0-%ea%b2%80%ea%b0%9d-%eb%b6%99%ec%96%b4-%ec%9e%88%eb%8a%94-%eb%ac%b8%ec%9e%a5%ec%9d%84/'
  },
  {
    id: 'math11', grade: 1, semester: 1, status: 'open',
    title: '장난감 마을 대모험',
    subtitle: '잠든 오르골을 깨워라!',
    summary: '1학년 1학기 핵심 수학 개념을 이야기와 그림 단서로 풀어내는 방탈출 게임입니다.',
    units: ['9까지의 수', '여러 가지 모양', '덧셈과 뺄셈', '비교하기', '50까지의 수'],
    time: '40분',
    teacherTip: '1학년 학생은 전체화면(F)으로 실행하고, 글 읽기가 어려운 경우 교사가 도입 일지를 함께 읽어 주면 원활합니다.',
    playUrl: 'https://1학년1학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-1%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%9e%a5%eb%82%9c%ea%b0%90-%eb%a7%88%ec%9d%84-%eb%8c%80%eb%aa%a8/'
  },
  {
    id: 'math12', grade: 1, semester: 2, status: 'open',
    title: '숲속 친구들의 비밀 생일 파티',
    subtitle: '도토리 초대장을 찾아라!',
    summary: '1학년 2학기 수 세기, 덧셈과 뺄셈, 시계 보기와 규칙 찾기를 놀이로 복습하는 방탈출입니다.',
    units: ['100까지의 수', '덧셈과 뺄셈(1)', '모양과 시각', '덧셈과 뺄셈(2)', '규칙 찾기', '덧셈과 뺄셈(3)'],
    time: '40분',
    teacherTip: '학기말 총정리 차시에 모둠 또는 개별 태블릿 활동으로 활용하기 좋습니다.',
    playUrl: 'https://1학년2학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-1%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%eb%8f%84%ed%86%a0%eb%a6%ac-%ec%b4%88%eb%8c%80%ec%9e%a5%ec%9d%84/'
  },
  {
    id: 'math21', grade: 2, semester: 1, status: 'open',
    title: '마법 장난감 공방',
    subtitle: '잠든 인형 친구들을 깨워라!',
    summary: '세 자리 수와 여러 가지 도형, 길이 재기와 곱셈 기초를 단서 조합으로 풀어내는 방탈출입니다.',
    units: ['세 자리 수', '여러 가지 도형', '덧셈과 뺄셈', '길이 재기', '분류하기', '곱셈'],
    time: '40분',
    teacherTip: '게임 내 계산 연습장 기능을 활용해 받아올림·받아내림을 직접 써 보도록 안내하세요.',
    playUrl: 'https://2학년1학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-2%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%eb%a7%88%eb%b2%95-%ec%9e%a5%eb%82%9c%ea%b0%90-%ea%b3%b5/'
  },
  {
    id: 'math22', grade: 2, semester: 2, status: 'open',
    title: '별빛 특급 열차',
    subtitle: '시계탑 역으로 출발하라!',
    summary: '네 자리 수, 곱셈구구, 시각과 시간, 표와 그래프를 체험형 기믹으로 복습하는 방탈출입니다.',
    units: ['네 자리 수', '곱셈구구', '길이 재기', '시각과 시간', '표와 그래프', '규칙 찾기'],
    time: '40분',
    teacherTip: '통과한 구역 자유 이동 바를 활용해 빠뜨린 수학 비법 카드를 찾도록 지도하면 복습 효과가 커집니다.',
    playUrl: 'https://2학년2학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-2%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%eb%b3%84%eb%b9%9b-%ed%8a%b9%ea%b8%89-%ec%97%b4%ec%b0%a8/'
  },
  {
    id: 'math31', grade: 3, semester: 1, status: 'open',
    title: '아르카나 마법학교',
    subtitle: '사라진 6개의 마법 인장',
    summary: '평면도형, 나눗셈과 곱셈, 길이와 시간, 분수와 소수까지 3-1 전 단원을 아우르는 방탈출입니다.',
    units: ['덧셈과 뺄셈', '평면도형', '나눗셈', '곱셈', '길이와 시간', '분수와 소수'],
    time: '40분',
    teacherTip: '각 방의 3개 단서를 모두 모아야 봉인이 해제되는 구조이므로 원정대 수첩 활용법을 먼저 안내하세요.',
    playUrl: 'https://3학년1학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-3%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%95%84%eb%a5%b4%ec%b9%b4%eb%82%98-%eb%a7%88%eb%b2%95%ed%95%99/'
  },
  {
    id: 'math32', grade: 3, semester: 2, status: 'open',
    title: '아르카나 마법학교 2',
    subtitle: '비밀의 연금술 탑',
    summary: '곱셈과 나눗셈, 원의 성질, 분수, 들이와 무게, 그림그래프를 풀어내는 3-2 수학 방탈출입니다.',
    units: ['곱셈', '나눗셈', '원', '분수', '들이와 무게', '그림그래프'],
    time: '40분',
    teacherTip: '연산 단원에서는 미니 연습장의 가로줄 배경을 켜면 자릿수를 맞춰 세로셈하기 편합니다.',
    playUrl: 'https://3학년2학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-3%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%95%84%eb%a5%b4%ec%b9%b4%eb%82%98-%eb%a7%88%eb%b2%95%ed%95%99/'
  },
  {
    id: 'sci31', grade: 3, semester: 1, subject: 'science', status: 'open',
    title: '호기심 탐사대',
    subtitle: '까먹 안개와 네 개의 수호석',
    summary: '3학년 1학기 과학 네 단원을 성취기준 하나에 방 하나씩, 직접 밀고 재고 관찰하며 복습하는 도트 탐험 방탈출입니다.',
    units: ['힘과 우리 생활', '동물의 생활', '식물의 생활', '생물의 한살이'],
    time: '40분',
    teacherTip: '태블릿을 가로로 들고 게임보이처럼 조작합니다. 지역을 마칠 때마다 바뀌는 모험 코드를 공책에 적게 하면 다음 차시에 이어서 할 수 있습니다.',
    playUrl: 'https://3학년1학기과학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-3%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ea%b3%bc%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ed%98%b8%ea%b8%b0%ec%8b%ac-%ed%83%90%ec%82%ac%eb%8c%80-%ea%b9%8c/'
  },
  {
    id: 'sci32', grade: 3, semester: 2, subject: 'science', status: 'open',
    title: '호기심 탐사대',
    subtitle: '꺼진 등대섬',
    summary: '3학년 2학기 과학 네 단원을 성취기준 하나에 방 하나씩 복습하는 도트 탐험 방탈출입니다. 고체·액체·기체로 변신하고, 물때를 읽어 갯벌을 건너고, 진짜 소리로 실로폰 자물쇠를 풀고, 감기 퍼짐 모의실험을 하며 꺼진 등대에 다시 불을 켭니다.',
    units: ['물체와 물질', '지구와 바다', '소리의 성질', '감염병과 건강한 생활'],
    time: '40분',
    teacherTip: '울림 동굴은 실제 소리를 들으며 푸는 방이라 이어폰이나 스피커를 켜 두면 좋습니다. 소리를 듣기 어려운 학생도 화면의 물결 그림으로 높낮이와 크기를 비교할 수 있습니다. 1학기 모험 코드를 넣으면 이름과 캐릭터를 이어받습니다.',
    playUrl: 'https://3학년2학기과학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-3%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ea%b3%bc%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ed%98%b8%ea%b8%b0%ec%8b%ac-%ed%83%90%ec%82%ac%eb%8c%80-%ea%ba%bc/'
  },
  {
    id: 'wordtower', kind: 'defense', label: '3~6학년 영어 단어', grades: [3, 4, 5, 6], subject: 'english', status: 'open',
    title: '영단어 타워 디펜스',
    subtitle: '단어를 맞혀 성을 지켜라!',
    summary: '영어 단어 문제를 맞혀 탑에 힘을 실어 주고, 몰려오는 해골에게서 성을 지키는 게임입니다. 교육부가 정한 초등 권장 영단어 가운데 400개를 학년마다 100개씩 나누어 담았습니다. 뜻 고르기, 듣고 쓰기, 철자 배열, 문장 만들기 등 열아홉 가지 방식으로 문제가 나옵니다. 경험치와 골드로 영웅을 키우고, 틀린 단어와 배운 지 오래된 단어는 복습 전투에서 다시 만납니다.',
    units: ['3학년 단어 100개', '4학년 단어 100개', '5학년 단어 100개', '6학년 단어 100개'],
    time: '5분부터',
    access: '별명·숫자 가입',
    teacherTip: '별명과 숫자 네 자리만 정하면 기록이 쌓이고, 다른 기기에서도 이어서 할 수 있습니다. 실명은 쓰지 않도록 안내해 주세요. 듣기 문제가 있으니 이어폰을 준비하면 좋고, 소리를 끄면 듣기 문제는 다른 문제로 바뀝니다. 아침 활동이나 수업 마무리에 하루 한두 판씩 꾸준히 하기 좋습니다.',
    playUrl: 'https://영타디.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-%ec%98%81%ec%96%b4-%eb%8b%a8%ec%96%b4%ea%b2%8c%ec%9e%84-%ec%98%81%eb%8b%a8%ec%96%b4-%ed%83%80%ec%9b%8c-%eb%94%94%ed%8e%9c%ec%8a%a4-%eb%8b%a8%ec%96%b4%eb%a5%bc-%eb%a7%9e/'
  },
  {
    id: 'math41', grade: 4, semester: 1, status: 'open',
    title: '루미몬 원정대: 잠든 5개의 별빛 배지',
    subtitle: '다섯 친구와 파트너 루미몬의 유적 모험',
    summary: '불·물·바람·땅·풀 5개의 별빛 배지를 깨우고 6구역 오각별 제단을 공명시키는 4학년 1학기 수학 방탈출입니다. 비법 도감 18장 완주와 마스터 시험 6점 만점 달성 시 환상의 루미몬 진엔딩이 열립니다.',
    units: ['큰 수', '각도', '곱셈과 나눗셈', '평면도형의 이동', '막대그래프', '규칙 찾기'],
    time: '40분',
    teacherTip: '6구역 완료 후 하단 [1~6구역 이동 바]로 돌아가 남은 비법 도감 18장을 모은 뒤 오픈북 마스터 시험에 도전하도록 안내하세요.',
    playUrl: 'https://4학년1학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-4%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%eb%a3%a8%eb%af%b8%eb%aa%ac-%ec%9b%90%ec%a0%95%eb%8c%80-%ec%9e%a0/'
  },
  {
    id: 'math42', grade: 4, semester: 2, status: 'open',
    title: '루미몬 구출 대작전',
    subtitle: '두 명의 박사와 얼음 마법',
    summary: '분수·소수의 덧셈과 뺄셈, 삼각형과 사각형, 꺾은선그래프와 다각형을 탐험하는 방탈출입니다.',
    units: ['분수의 덧셈과 뺄셈', '삼각형', '소수의 덧셈과 뺄셈', '사각형', '꺾은선그래프', '다각형'],
    time: '40분',
    teacherTip: '도형 단원에서는 각도·도형 점판 연습장 배경을 활용해 성질을 정리해 볼 수 있습니다.',
    playUrl: 'https://4학년2학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-4%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%eb%a3%a8%eb%af%b8%eb%aa%ac-%ea%b5%ac%ec%b6%9c-%eb%8c%80%ec%9e%91/'
  },
  {
    id: 'boss', kind: 'sim', label: '4·6학년 사회 경제', grades: [4, 6], subject: 'social', status: 'open',
    title: '꼬마 사장님의 일주일',
    subtitle: '무엇을 얼마에 팔까?',
    summary: '무릎이 아픈 할머니 대신 학교 앞 간식 수레를 일주일 동안 맡아 운영하는 경제 게임입니다. 날씨와 소식을 살펴 무엇을 몇 개 만들어 얼마에 팔지 정하고, 손님 주문을 직접 만들어 건넵니다. 하루 장사가 끝나면 장부에서 이익을 확인하고 그 까닭을 찾아봅니다. 새 가게가 생기고 재료값이 오르는 일을 겪으며 합리적 선택과 가격, 이익을 배웁니다.',
    units: ['4-1 경제활동과 지역 간 교류', '6-2 시장경제와 국가 간 거래'],
    time: '25분',
    teacherTip: '1일째는 칠판에서 함께 해 보고, 모두 같은 교실 번호 네 자리를 넣게 해 주세요. 날씨와 손님이 똑같아져서 선택에 따라 결과가 어떻게 달라졌는지 견줄 수 있습니다. 첫 화면의 [선생님용]에서 우리 반 방을 만들면 학생들의 장부가 한 화면에 모입니다. 순위는 매기지 않으며, 토의 질문도 함께 볼 수 있습니다.',
    playUrl: 'https://사장님의일주일.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-%ec%82%ac%ed%9a%8c-%ea%b2%bd%ec%a0%9c%ea%b2%8c%ec%9e%84-%ea%bc%ac%eb%a7%88-%ec%82%ac%ec%9e%a5%eb%8b%98%ec%9d%98-%ec%9d%bc%ec%a3%bc%ec%9d%bc-%eb%ac%b4%ec%97%87%ec%9d%84/'
  },
  {
    id: 'rescue', kind: 'coop', label: '4학년 사회 지도', grades: [4], subject: 'social', status: 'open',
    title: '말로 이끄는 구조대',
    subtitle: '짝에게 말로 길을 알려 줘라!',
    summary: '둘이 짝이 되어 두 기기로 하는 지도 게임입니다. 본부는 섬 지도만 보고, 대원은 눈앞의 마을 풍경만 봅니다. 대원이 보이는 건물을 말하면 본부가 지도에서 위치를 찾아 동서남북과 칸 수로 길을 알려 줍니다. 말로만 서로를 이끌어 길 잃은 할머니와 어부 아저씨, 강아지 보리를 구합니다. 섬 번호를 바꾸면 새로운 섬이 나옵니다.',
    units: ['4-1 지도로 만나는 우리 지역'],
    time: '한 섬 15분부터',
    teacherTip: '짝끼리 두 기기에 같은 섬 번호 네 자리를 넣고, 서로 화면이 보이지 않게 마주 앉게 해 주세요. 한 섬을 마치면 역할을 바꿔 다음 섬으로 갑니다. TV에 본부를 띄우고 반 전체가 대원 한 명을 이끌어도 됩니다. 지도의 요소 가운데 방위를 다루며, 섬과 인물은 지어낸 것이고 건물 그림은 실제 지도 기호가 아닙니다. 가입이나 이름 입력은 없습니다.',
    playUrl: 'https://사회구조대.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-%ec%82%ac%ed%9a%8c%ea%b2%8c%ec%9e%84-%eb%a7%90%eb%a1%9c-%ec%9d%b4%eb%81%84%eb%8a%94-%ea%b5%ac%ec%a1%b0%eb%8c%80-%ec%a7%9d%ec%97%90%ea%b2%8c-%eb%a7%90%eb%a1%9c-%ea%b8%b8/'
  },
  {
    id: 'sci41', grade: 4, semester: 1, subject: 'science', status: 'open',
    title: '하늘섬 탐험대',
    subtitle: '가라앉는 하늘섬',
    summary: '4학년 1학기 과학 네 단원을 성취기준 하나에 방 하나씩 복습하는 도트 탐험 방탈출입니다. 자석 장갑으로 극을 바꿔 발판을 건너고, 온도 다이얼로 호수를 얼리고, 지질 망치로 암석을 가려내고, 축소 광선으로 작아져 미생물을 만나며 멈춘 하늘 엔진을 다시 돌립니다.',
    units: ['자석의 이용', '물의 상태 변화', '땅의 변화', '다양한 생물과 우리 생활'],
    time: '40분',
    teacherTip: '흔들리는 마을과 최종 엔진실에서는 실제 시간이 흐르는 지진 대피 훈련이 나옵니다. 흔들릴 때 책상 아래로, 멈추면 계단으로, 넓은 곳으로 대피하는 순서를 미리 함께 이야기해 두면 좋습니다. 3학년 「호기심 탐사대」 모험 코드를 넣으면 탐험가 이름을 이어받습니다.',
    playUrl: 'https://4학년1학기과학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-4%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ea%b3%bc%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ed%95%98%eb%8a%98%ec%84%ac-%ed%83%90%ed%97%98%eb%8c%80-%ea%b0%80/'
  },
  {
    id: 'sci42', grade: 4, semester: 2, subject: 'science', status: 'open',
    title: '하늘섬 탐험대',
    subtitle: '니코의 고향을 찾아서',
    summary: '4학년 2학기 과학 네 단원을 성취기준 하나에 방 하나씩 복습하는 도트 탐험 방탈출입니다. 매일 밤 달 모양을 기록하고, 별자리로 북극성을 찾고, 기체의 성질로 비행선을 띄워 구름 아래 땅으로 내려가 먹이그물을 잇고 기후 변화에 맞서는 실천을 하며 니코의 고향을 찾습니다.',
    units: ['밤하늘 관찰', '생물과 환경', '여러 가지 기체', '기후 변화와 우리 생활'],
    time: '40분',
    teacherTip: '하늘의 천문대와 비행선 공방을 모두 마쳐야 땅의 생태숲과 기후 관측소가 열립니다. 기후 변화 단원은 겁을 주기보다 우리가 할 수 있는 실천에 초점을 맞췄으니, 끝난 뒤 반에서 지킬 약속을 함께 정해 보면 좋습니다. 4학년 1학기 「하늘섬 탐험대」 모험 코드를 넣으면 이름과 캐릭터를 그대로 이어받습니다.',
    playUrl: 'https://4학년2학기과학.enn.kr'
  },
  {
    id: 'math51', grade: 5, semester: 1, status: 'open',
    title: '코스모 501',
    subtitle: '표류하는 우주 정거장',
    summary: '자연수의 혼합 계산, 약수와 배수, 약분과 통분, 다각형의 둘레와 넓이를 해결하는 5-1 수학 방탈출입니다.',
    units: ['자연수의 혼합 계산', '약수와 배수', '규칙과 대응', '약분과 통분', '분수의 덧셈과 뺄셈', '다각형의 둘레와 넓이'],
    time: '40분',
    teacherTip: '혼합 계산 순서와 통분 과정을 화면 속 검산 메모장에 적어 가며 풀면 오답이 줄어듭니다.',
    playUrl: 'https://5학년1학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-5%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%bd%94%ec%8a%a4%eb%aa%a8-501-%ed%91%9c%eb%a5%98%ed%95%98/'
  },
  {
    id: 'math52', grade: 5, semester: 2, status: 'open',
    title: '코스모 502',
    subtitle: '침묵의 달 궤도 기지',
    summary: '수의 범위와 어림하기, 분수·소수의 곱셈, 합동과 대칭, 직육면체와 평균을 다루는 방탈출입니다.',
    units: ['수의 범위와 어림하기', '분수의 곱셈', '합동과 대칭', '소수의 곱셈', '직육면체', '평균과 가능성'],
    time: '40분',
    teacherTip: '오픈북 마스터 시험 직전 개념 도감을 서로 비교하며 복습 시간을 가지면 효과적입니다.',
    playUrl: 'https://52수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-5%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%bd%94%ec%8a%a4%eb%aa%a8-502-%ec%b9%a8%eb%ac%b5%ec%9d%98/'
  },
  {
    id: 'imjin', kind: 'story', label: '5~6학년 사회 역사', grades: [5, 6], subject: 'social', status: 'open',
    title: '임진왜란, 네 사람의 7년',
    subtitle: '누구의 눈으로 볼까?',
    summary: '선조, 이순신, 곽재우, 순이 가운데 한 사람이 되어 임진왜란을 겪는 역사 이야기 게임입니다. 도성을 떠나는 임금, 바다의 장수, 의병장, 피란길의 아이로서 결정을 내리고, 인물마다 다른 놀이를 풀어 갑니다. 끝에서 내 선택을 실제 기록과 견주어 보고, 그 뒤 7년을 지도에서 따라갑니다. 중요한 사건마다 조선왕조실록과 한국민족문화대백과사전 등의 출처를 볼 수 있습니다.',
    units: ['5-2 달라지는 시대, 변화하는 생활 모습'],
    time: '한 편 40분부터',
    teacherTip: '네 명이 한 모둠이 되어 역할을 하나씩 맡으면 좋습니다. 마친 뒤 [모둠 연표]의 빈칸을 서로 물어보며 채웁니다. 교육과정 성취기준에 임진왜란이 따로 적혀 있지는 않으니 조선 시대 단원의 심화 활동으로 써 보세요. 첫 화면의 [선생님께]에 꾸민 부분과 출처 안내가 있습니다. 기록은 사용한 기기에만 저장됩니다.',
    playUrl: 'https://임진왜란.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-%ec%97%ad%ec%82%ac%ea%b2%8c%ec%9e%84-%ec%9e%84%ec%a7%84%ec%99%9c%eb%9e%80-%eb%84%a4-%ec%82%ac%eb%9e%8c%ec%9d%98-7%eb%85%84-%eb%88%84%ea%b5%ac%ec%9d%98-%eb%88%88%ec%9c%bc/'
  },
  {
    id: 'sci51', grade: 5, semester: 1, subject: 'science', status: 'open',
    title: '시간 협곡 원정대',
    subtitle: '해솔 박사의 빈 수첩',
    summary: '5학년 1학기 과학 네 단원을 성취기준 하나에 방 하나씩 탐사하는 도트 원정 방탈출입니다. 절벽의 지층과 화석으로 옛 환경을 추리하고, 거울과 물로 빛의 길을 꺾고, 진하기를 맞춰 소금물 운하를 건너고, 우리 몸속 배달 지도를 완성하며 해솔 박사의 빈 수첩을 증거 열두 장으로 채웁니다.',
    units: ['지층과 화석', '빛의 성질', '용해와 용액', '우리 몸의 구조와 기능'],
    time: '80분(2차시)',
    teacherTip: '네 구역은 어느 순서로 열어도 됩니다. 학생들에게 어느 구역부터 갈지 선생님께 물어보라는 안내가 나오니, 수업 진도에 맞춰 정해 주세요. 두 구역을 마치면 쉬어 가기 화면에서 모험 코드를 공책에 적도록 안내하고, 다음 시간에 그 코드로 이어서 합니다. 4학년 「하늘섬 탐험대」 모험 코드를 넣으면 이름과 캐릭터를 그대로 이어받습니다.',
    playUrl: 'https://5학년1학기과학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-5%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ea%b3%bc%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%8b%9c%ea%b0%84-%ed%98%91%ea%b3%a1-%ec%9b%90%ec%a0%95%eb%8c%80/'
  },
  {
    id: 'sci52', grade: 5, semester: 2, subject: 'science', status: 'open',
    title: '시간 협곡 원정대',
    subtitle: '꺼져 가는 내일의 등불',
    summary: '5학년 2학기 과학 네 단원을 성취기준 하나에 방 하나씩 탐사하는 도트 원정 방탈출입니다. 섞인 것을 체와 깔때기와 증발로 나눠 맑은 물을 만들고, 이슬과 구름과 바람의 원리로 날씨를 읽고, 열이 이동하는 길을 막아 집을 데우고, 자원과 에너지를 아껴 꺼져 가는 내일의 등불을 다시 밝히며 해솔 박사의 수첩을 열세 장으로 채웁니다.',
    units: ['혼합물의 분리', '날씨와 우리 생활', '열과 우리 생활', '자원과 에너지'],
    time: '80분(2차시)',
    teacherTip: '네 구역은 어느 순서로 열어도 됩니다. 학생들에게 어느 구역부터 갈지 선생님께 물어보라는 안내가 나오니, 수업 진도에 맞춰 정해 주세요. 두 구역을 마치면 쉬어 가기 화면에서 모험 코드를 공책에 적도록 안내하고, 다음 시간에 그 코드로 이어서 합니다. 1학기 「시간 협곡 원정대」 모험 코드를 넣으면 이름과 캐릭터를 이어받고, 1학기를 끝까지 마친 학생은 탐험가 카드에 \'1학기 원정 완료\' 표시가 붙습니다.',
    playUrl: 'https://5학년2학기과학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-5%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ea%b3%bc%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%8b%9c%ea%b0%84-%ed%98%91%ea%b3%a1-%ec%9b%90%ec%a0%95%eb%8c%80/'
  },
  {
    id: 'light', kind: 'puzzle', label: '5학년 과학 빛', grades: [5], subject: 'science', status: 'open',
    title: '깜깜섬의 빛길',
    subtitle: '빛의 길을 이어 섬을 밝혀라!',
    summary: '등대 불이 꺼져 깜깜해진 섬 열 곳을 빛으로 밝히는 과학 퍼즐 게임입니다. 거울과 물, 볼록 렌즈로 빛의 길을 만드는데, 빛이 갈 길을 먼저 예상해 보고 불을 켜서 확인한 뒤 직진, 반사, 굴절 이름표를 붙입니다. 네 단원을 두루 도는 방탈출 「시간 협곡 원정대」와 달리 빛의 성질 한 단원을 다섯 차시에 걸쳐 깊이 다룹니다. 날마다 새로 나오는 [오늘의 빛길]과 [끝없는 밤]으로 더 연습할 수 있습니다.',
    units: ['5-1 빛의 성질'],
    time: '5차시(나누어 하기)',
    teacherTip: '열 곳이 다섯 차시로 나뉘어 있습니다. [설정]의 선생님용에서 모든 밤을 열면 수업 차시에 맞춰 바로 들어갈 수 있고, [함께 보기]를 켜면 3번째와 6번째 밤의 예상을 반 전체가 손을 들어 고를 수 있습니다. 기록은 사용한 기기에만 저장되니, 다른 기기에서 이어서 하려면 이어하기 번호를 공책에 적게 해 주세요. 가입이나 이름 입력은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/light/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/light/teacher_guide.webp'
  },
  {
    id: 'math61', grade: 6, semester: 1, status: 'open',
    title: '아카이브 601: 마지막 기록',
    subtitle: '사라진 관장과 진범을 밝혀라',
    summary: '분수·소수의 나눗셈, 각기둥과 각뿔, 비와 비율, 여러 가지 그래프와 직육면체의 부피·겉넓이를 복원하는 방탈출입니다.',
    units: ['분수의 나눗셈', '각기둥과 각뿔', '소수의 나눗셈', '비와 비율', '여러 가지 그래프', '직육면체의 부피와 겉넓이'],
    time: '40분',
    teacherTip: '비율·백분율과 겉넓이 계산은 단계별 힌트와 계산 연습장을 함께 쓰도록 지도하세요.',
    playUrl: 'https://6학년1학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-6%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%95%84%ec%b9%b4%ec%9d%b4%eb%b8%8c-601-%eb%a7%88%ec%a7%80/'
  },
  {
    id: 'math62', grade: 6, semester: 2, status: 'open',
    title: '아카이브 602: 자정의 특급 열차',
    subtitle: '사라진 보석, 진범은?',
    summary: '공간과 입체, 비례식과 비례배분, 원의 넓이, 원기둥·원뿔·구까지 초등 수학을 마무리하는 방탈출입니다.',
    units: ['분수의 나눗셈', '소수의 나눗셈', '공간과 입체', '비례식과 비례배분', '원의 둘레와 넓이', '원기둥, 원뿔, 구'],
    time: '40분',
    teacherTip: '졸업 전 초등 수학 총정리 활동으로 활용해 보세요.',
    playUrl: 'https://6학년2학기수학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-6%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ec%88%98%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ec%95%84%ec%b9%b4%ec%9d%b4%eb%b8%8c-602-%ec%9e%90%ec%a0%95/'
  },
  {
    id: 'sci61', grade: 6, semester: 1, subject: 'science', status: 'open',
    title: '하루섬 관측대',
    subtitle: '멈춰 버린 하루',
    summary: '6학년 1학기 과학 네 단원을 성취기준 하나에 방 하나씩 관측하는 도트 방탈출입니다. 지시약 분무기로 용액을 산성과 염기성으로 나누고, 시간 멈춤 시계로 수레의 잔상을 찍어 속력을 구하고, 현미경 루페로 세포와 물관과 기공을 들여다보고, 시간 다이얼과 지구본으로 자전과 공전을 확인하며 6시 12분에 멈춘 하루섬의 시계탑을 다시 움직입니다.',
    units: ['산과 염기', '물체의 운동', '식물의 구조와 기능', '지구의 운동'],
    time: '80분(2차시)',
    teacherTip: '네 구역은 어느 순서로 열어도 됩니다. 학생들에게 어느 구역부터 갈지 선생님께 물어보라는 안내가 나오니, 수업 진도에 맞춰 정해 주세요. 두 구역을 마치면 쉬어 가기 화면에서 모험 코드를 공책에 적도록 안내하고, 다음 시간에 그 코드로 이어서 합니다. 5학년 「시간 협곡 원정대」 모험 코드를 넣으면 이름과 캐릭터를 이어받고, 5학년 2학기를 끝까지 마친 학생은 탐험가 카드에 \'5학년 원정 완료\' 표시가 붙습니다.',
    playUrl: 'https://6학년1학기과학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-6%ed%95%99%eb%85%84-1%ed%95%99%ea%b8%b0-%ea%b3%bc%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ed%95%98%eb%a3%a8%ec%84%ac-%ea%b4%80%ec%b8%a1%eb%8c%80-%eb%a9%88/'
  },
  {
    id: 'sci62', grade: 6, semester: 2, subject: 'science', status: 'open',
    title: '하루섬 관측대',
    subtitle: '기울어진 계절',
    summary: '6학년 2학기 과학 네 단원을 성취기준 하나에 방 하나씩 관측하는 도트 방탈출이자 3학년부터 이어 온 초등 과학 시리즈의 마지막 편입니다. 계절 다이얼로 태양 고도와 그림자, 계절별 남중 고도를 재고, 풀무로 연소의 세 조건을 채워 화로를 살리고, 스위치 장갑으로 바닥 회로와 전자석 크레인을 움직이고, 진로 나침반으로 일과 과학을 이어 석 달째 같은 날에 멈춘 하루섬에 사계절을 되찾습니다. 마지막에는 졸업식과 초등 과학 졸업장이 기다립니다.',
    units: ['계절의 변화', '물질의 연소', '전기의 이용', '과학과 나의 진로'],
    time: '80분(2차시)',
    teacherTip: '네 구역은 어느 순서로 열어도 됩니다. 학생들에게 어느 구역부터 갈지 선생님께 물어보라는 안내가 나오니, 수업 진도에 맞춰 정해 주세요. 두 구역을 마치면 쉬어 가기 화면에서 모험 코드를 공책에 적도록 안내하고, 다음 시간에 그 코드로 이어서 합니다. 6학년 1학기 「멈춰 버린 하루」 모험 코드를 넣으면 이름과 캐릭터, 완료 표시를 이어받고, 졸업장에 학년별 도장이 찍힙니다. 정리 시간에는 졸업장 화면과 진로 관측 카드를 함께 나눠 보세요.',
    playUrl: 'https://6학년2학기과학.enn.kr',
    blogUrl: 'https://playland.kr/%ec%b4%88%eb%93%b1-6%ed%95%99%eb%85%84-2%ed%95%99%ea%b8%b0-%ea%b3%bc%ed%95%99-%eb%b0%a9%ed%83%88%ec%b6%9c%ea%b2%8c%ec%9e%84-%ed%95%98%eb%a3%a8%ec%84%ac-%ea%b4%80%ec%b8%a1%eb%8c%80-%ea%b8%b0/'
  }
];
