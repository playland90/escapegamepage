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
     guideUrl : 선생님용 사용방법 그림 주소
     guideLabel : 설명서 버튼에 쓸 이름 (비우면 '선생님용 사용방법') */
/* 과목 이름과 순서: 교육과정의 교과 순서입니다. 과목 단추, 드롭다운, 카드, 검색용 목록이 모두 이 순서를 따릅니다. */
window.ESCAPE_SUBJECTS = {
  korean: '국어', social: '사회', moral: '도덕', math: '수학', science: '과학',
  practical: '실과', pe: '체육', music: '음악', art: '미술', english: '영어'
};

/* 카드 순서는 파일 맨 끝에서 자동으로 맞춥니다. 새 게임은 아무 자리에나 넣어도 됩니다.
   1~6학년 전체용 게임 → 시작 학년 → 교과 순서 → 학기 순서이고, 모두 같으면 아래 적힌 순서입니다. */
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
    guideUrl: 'https://playland90.github.io/mathrpg/guide/'
  },
  {
    id: 'tteok', kind: 'puzzle', label: '1~6학년 수학 퍼즐', grades: [1, 2, 3, 4, 5, 6], status: 'open',
    title: '달토끼 떡방아',
    subtitle: '떡을 이어 보름달을 띄워라!',
    summary: '수가 적힌 말랑한 떡을 손가락으로 이어 목표 수를 만들면, 토끼가 떡을 찧고 달이 차오르는 수학 퍼즐입니다. 학년마다 놀이가 두 가지씩 있어 10 만들기, 곱셈구구, 세 자리 수의 덧셈, 분수, 소수, 백분율까지 다룹니다. 밤이 지날 때마다 규칙을 바꾸는 요술 떡을 골라 판마다 다르게 즐길 수 있습니다. 하루 한 번 하는 오늘의 달, 찾은 조합을 모으는 조합 책, 떡 도감과 토끼 마을 꾸미기도 있습니다.',
    units: ['9까지 모으기', '10 만들기', '두 자리 수의 덧셈', '곱셈구구', '세 자리 수의 덧셈', '곱셈', '분모가 같은 분수의 덧셈', '소수의 덧셈', '분모가 다른 분수의 덧셈', '약분과 통분', '비율과 백분율'],
    time: '5분부터',
    access: '별명·숫자 가입',
    teacherTip: '시간 제한이 없어 계산이 느린 학생도 천천히 할 수 있습니다. 한 판이 끝나면 나오는 다시 볼 계산을 공책에 풀어 보게 해 주세요. 같은 목표 수를 서로 다르게 만드는 방법을 모둠별로 찾아 견주어 보는 활동으로도 좋습니다. 로그인 없이도 할 수 있고, 별명에는 실명을 쓰지 않도록 안내해 주세요.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/tteok/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/tteok/guide/'
  },
  {
    id: 'whale', kind: 'balance', label: '1~6학년 과학 수평 잡기', grades: [1, 2, 3, 4, 5, 6], subject: 'science', status: 'open',
    title: '기우뚱 고래섬',
    subtitle: '섬이 기울기 전에 손님을 태워라!',
    summary: '고래가 등에 진 섬에 동물 손님을 이쪽저쪽 태워 기울지 않게 바다를 건너는 균형 게임입니다. 무거운 손님은 나무 가까이, 가벼운 손님은 멀리 태우며 무게와 거리의 관계를 찾습니다. 항해는 세 바다에 열여덟 편이 있고, 뛰는 토끼와 미끄러지는 펭귄, 무게가 비밀인 너구리까지 손님마다 버릇이 다릅니다. 밧줄 퍼즐, 무게 알아내기, 둘이서 겨루기, 날마다 바뀌는 오늘의 도전, 고래섬 꾸미기도 있습니다.',
    units: ['힘과 우리 생활', '수평 잡기로 무게 비교하기', '무게와 거리'],
    time: '5분부터',
    teacherTip: '3학년 1학기 과학 「힘과 우리 생활」에서는 1편과 2편을 큰 화면으로 함께 해 본 뒤, 짝과 [무게 알아내기]를 하면 한 차시로 알맞습니다. 곱셈을 배운 학년은 저울 단추를 켜고 양쪽의 셈을 견주어 보게 해 주세요. 항해는 처음부터 모두 열려 있습니다. 기록은 사용한 기기에만 저장되고, 가입이나 이름 입력은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/whale/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/whale/guide/'
  },
  {
    id: 'giant', kind: 'chance', label: '1~6학년 수학 가능성', grades: [1, 2, 3, 4, 5, 6], subject: 'math', status: 'open',
    title: '에취! 거인의 주머니',
    subtitle: '재채기하기 전에 멈출 수 있을까?',
    summary: '잠든 거인의 주머니에서 마을 물건을 하나씩 꺼내는 게임입니다. 꺼낼수록 점수가 커지지만, 깃털이 나올 때마다 간지럼이 올라 7이 되면 재채기와 함께 모두 날아갑니다. 주머니 속에 무엇이 남았는지 다 보이므로, 남은 것을 세어 가능성을 따지고 언제 멈출지 정합니다. 능력이 다른 물건 열일곱 가지와 밤마다 달라지는 일이 있어 판마다 새롭습니다. 혼자 하는 일곱 밤, 날마다 바뀌는 오늘의 주머니, 넷까지 하는 겨루기, 큰 화면 하나로 하는 반 전체 놀이가 있습니다.',
    units: ['평균과 가능성', '가능성을 말과 수로 나타내기', '분수로 나타내기', '세기와 더하기'],
    time: '5분부터',
    teacherTip: '5·6학년 수학 「평균과 가능성」에서는 [반 전체 놀이]를 세 밤 해 본 뒤, [따져 보기]로 가능성을 말로 나타내고 [혼자 하는 일곱 밤]에서 예상과 실제를 견주면 한 차시로 알맞습니다. 반 전체 놀이는 큰 화면 하나면 되고 학생 기기가 필요 없습니다. 따져 보기 문제는 학년에 따라 세기, 분수, 말로 고를 수 있습니다. 기록은 사용한 기기에만 저장되고, 가입이나 이름 입력은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/giant/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/giant/guide/'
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
    id: 'gommun', kind: 'puzzle', label: '1~6학년 한글 글자 퍼즐', grades: [1, 2, 3, 4, 5, 6], subject: 'korean', status: 'open',
    title: '곰을 뒤집으면 문',
    subtitle: '글자를 돌리고 뒤집어 길을 열어라!',
    summary: '길을 막은 곰을 뒤집으면 문이 되어 열립니다. 가운뎃소리를 돌리고, 획을 더하고, 받침을 옮겨 새 낱말을 만들면 그 낱말이 정말로 나타나 일을 합니다. 물은 불을 끄고, 곰은 밥을 먹고 떠나고, 말은 강을 뛰어넘습니다. 네 세계 40판을 풀며 낱말 75개를 모으고, 글자 공방에서는 마음대로 글자를 만들어 봅니다. 새로 만든 낱말과 문장은 소리로 읽어 줍니다.',
    units: ['글자의 짜임', '받침이 있는 글자', '자음자와 모음자', '낱말의 뜻'],
    time: '10분부터',
    teacherTip: '바꾸기 전에 “돌리면 무슨 글자가 될까?”를 먼저 말하게 해 보세요. 막히면 [도와줘]를 누르면 됩니다. 처음에는 바꿀 글자만, 한 번 더 누르면 방법까지 알려 줍니다. 고학년은 설정에서 [모든 판 열기]를 켜고 [글자들의 밤]부터 도전해도 좋습니다. 기록은 사용한 기기에만 저장되고, 가입은 없습니다. 설명서에 40판 풀이가 있습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/gommun/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/gommun/guide/'
  },
  {
    id: 'malkkot', kind: 'rpg', label: '1~6학년 낱말 RPG', grades: [1, 2, 3, 4, 5, 6], subject: 'korean', status: 'open',
    title: '말꽃의 나라',
    subtitle: '낱말을 익혀 영웅으로 자라라!',
    summary: '낱말을 익혀 주문을 배우고, 몬스터를 물리치며 나만의 영웅을 키우는 도트 모험 게임입니다. 낱말 뜻, 흉내 내는 말, 반대말, 한자어, 속담, 고사성어와 사자성어, 짧은 글 읽기 등 1,570문제가 넘는 문제가 학년에 맞춰 나오고, 틀린 문제는 며칠에 걸쳐 다시 만납니다. 네 가지 직업으로 레벨 50까지 자라며 승급 시험을 다섯 번 봅니다. 던전 네 곳과 우두머리가 기다리는 상급 사냥터 열다섯 곳에서 재료를 모아 장비를 만들고, 순위표에서 누적 경험치와 전투력을 견주어 볼 수 있습니다. 집에서 날마다 조금씩 하기 좋습니다.',
    units: ['낱말 뜻', '흉내 내는 말', '반대말', '문장 속 낱말', '한자어', '속담', '고사성어와 사자성어', '글자 맞추기', '짧은 글 읽기'],
    time: '10분부터',
    access: '별명·숫자 가입',
    teacherTip: '집에서 각자 하는 게임입니다. 별명과 숫자 네 자리만 정하면 기록이 쌓이고, 다른 기기에서도 이어서 할 수 있습니다. 별명은 순위표에 보이니 실명은 쓰지 않도록 안내해 주세요. 처음 하는 학생에게는 놀이 설명서를 먼저 보여 주면 좋습니다.',
    playUrl: 'https://말꽃의나라.enn.kr',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/malkkot/guide/',
    guideLabel: '놀이 설명서',
    blogUrl: 'https://playland.kr/%eb%a7%90%ea%bd%83%ec%9d%98%eb%82%98%eb%9d%bc-%eb%8c%80%ea%b7%9c%eb%aa%a8-%ec%97%85%eb%8d%b0%ec%9d%b4%ed%8a%b8-%eb%a0%88%eb%b2%a8-50%ea%b3%bc-%ec%83%81%ea%b8%89-%ec%82%ac%eb%83%a5%ed%84%b0-%ec%97%b4/'
  },
  {
    id: 'cutieblox', kind: 'village', label: '1~3학년 3D 놀이 마을', grades: [1, 2, 3], subject: 'math', status: 'open',
    title: '큐티블록스',
    subtitle: '우리 딸이 직접 상상해 만든 마을이에요!',
    summary: '이 게임은 놀이대장의 딸이 만든 게임입니다. 딸이 상상해서 만든 큐티블록스를 아빠가 걸어 다닐 수 있는 3D 마을로 키웠습니다. 펫을 돌보고 집과 옷을 꾸미며, 점프맵, 탈출맵, 케이크 가게, 아이스크림 가게, 무지개 길 달리기 같은 놀이를 합니다. 더하기와 빼기, 구구단, 시계 보기 문제가 놀이 곳곳에 들어 있습니다.',
    units: ['덧셈과 뺄셈', '곱셈구구', '시각과 시간'],
    time: '10분부터',
    access: '가입은 선택',
    teacherTip: '놀이대장의 딸이 만든 게임이라 학습보다 놀이가 중심입니다. 쉬는 시간이나 집에서 자유롭게 하기 좋습니다. 구구단을 연습하려면 달빛 동화 도서관 탈출과 부엉이 사서님의 문제를 권해 주세요. 별명에는 실명을 쓰지 않도록 안내해 주세요. 같은 마을 암호를 쓰는 친구끼리는 광장에서 만나 채팅할 수 있으니, 암호는 아는 친구에게만 알려 주게 해 주세요.',
    playUrl: 'https://큐티블록스.enn.kr'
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
    id: 'chameleon', kind: 'color', label: '3~6학년 미술 색', grades: [3, 4, 5, 6], subject: 'art', status: 'open',
    title: '숨어라, 카멜레온',
    subtitle: '배경과 똑같은 색을 만들 수 있을까?',
    summary: '물감을 방울방울 섞어 카멜레온 리온을 배경과 같은 색으로 칠하고 부엉이 관장님을 피해 숨는 색 게임입니다. 파랑과 노랑을 섞으면 초록이 되는 물감 섞기 방식이고, 들키는지는 두 색이 얼마나 다른지 계산해서 정합니다. 두 색 섞기에서 밝기와 맑기, 무늬, 눈에 띄는 색, 같은 색이 달라 보이는 눈속임까지 그림 일곱 점을 다닙니다. 리온을 숨기고 번호를 친구에게 주어 찾게 하는 대결도 있습니다.',
    units: ['물감 섞기와 색상', '명도와 채도', '무늬와 색의 대비'],
    time: '80분(2차시)',
    teacherTip: '첫 자리는 큰 화면으로 함께 하며 “무엇을 몇 방울 넣을까?”를 먼저 말하게 해 보세요. 첫 화면의 [설정]에서 [모든 그림 열기]를 켜면 원하는 그림부터 할 수 있고, 색을 구별하기 어려운 학생에게는 [색을 말로 알려 주기]를 켜 주세요. 숨바꼭질 대결 번호를 칠판에 적으면 반 전체가 함께 찾을 수 있습니다. 기록은 사용한 기기에만 저장되고, 가입이나 이름 입력은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/chameleon/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/chameleon/guide/'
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
    id: 'station', kind: 'listen', label: '3~6학년 영어 듣기', grades: [3, 4, 5, 6], subject: 'english', status: 'open',
    title: '밤기차역 분실물 보관소',
    subtitle: '손님 말을 듣고 물건을 찾아 줘요!',
    summary: '밤기차역의 직원이 되어 동물 손님들이 잃어버린 물건을 찾아 주는 영어 듣기 게임입니다. 손님이 영어로 하는 말을 듣고, 색과 크기, 무늬, 개수, 잃어버린 곳과 요일 가운데 무엇을 물을지 골라 비슷한 물건 열두 개에서 하나를 가려냅니다. 3·4학년용 마을 노선과 5·6학년용 바다 노선에 여섯 밤씩 모두 열두 밤이 있고, 밤마다 새로운 표현이 나옵니다. 도와준 손님에게서는 영어 엽서가 옵니다.',
    units: ['색·크기·무늬 묻고 답하기', '개수와 위치', '요일과 크기 비교', '짧은 쪽지 읽기'],
    time: '한 밤 5분쯤',
    teacherTip: '열두 밤이 처음부터 모두 열려 있으니 배우는 표현에 맞는 밤을 골라 주세요. 첫 밤은 큰 화면으로 함께 하며 “이 선반에서는 무엇을 먼저 물어야 할까?”를 이야기해 보면 좋습니다. 이어폰이 있으면 듣기에 집중하기 좋고, 어려워하는 학생은 [설정]에서 기다리는 시간을 없앨 수 있습니다. 기록은 사용한 기기에만 저장되고, 가입이나 이름 입력은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/station/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/station/guide/'
  },
  {
    id: 'sharedearth', kind: 'card', label: '4~6학년 환경 카드 게임', grades: [4, 5, 6], subject: 'science', status: 'open',
    title: '쉐어드 어스',
    subtitle: '카드 한 장이 지구의 온도를 바꾼다!',
    summary: '환경 카드로 덱을 꾸려 오염원 보스 열을 물리치고, 지구 온도를 2.0도 아래로 지키는 기후위기 카드 게임입니다. 위기 카드는 세지만 온도를 올리고, 실천 카드와 자연 카드는 지구를 식힙니다. 같은 갈래를 이어 낼수록 강해지고, 이기면 망가진 곳이 되살아납니다. 카드 60장마다 환경 지식과 문제가 있고, 순서를 추리하는 시나리오 12개와 날마다 모두가 같은 조건으로 겨루는 [오늘의 위기]가 있습니다.',
    units: ['4-2 기후변화와 우리 생활', '환경 오염과 실천', '재생에너지', '생물다양성'],
    time: '40분(1차시)부터',
    access: '별명·아이디 가입',
    teacherTip: '첫 시간에는 큰 화면으로 훈련을 함께 해 보고 각자 1구역에 도전하게 하세요. 턴을 마치기 전에 “보스가 다음에 무엇을 할까?”를 묻는 것이 요령입니다. 막히는 학생은 [도와줘]를 누르면 손에 든 카드를 보고 알려 줍니다. 이름은 별명으로, 비밀번호는 평소에 쓰지 않는 것으로 정하게 해 주세요.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/sharedearth/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/sharedearth/guide/'
  },
  {
    id: 'orgel', kind: 'moral', label: '5~6학년 도덕 규칙 만들기', grades: [5, 6], subject: 'moral', status: 'open',
    title: '누가 될지 몰라!',
    subtitle: '내가 누가 되어도 괜찮은 규칙은 무엇일까?',
    summary: '나무 인형 여섯이 사는 오르골 마을의 규칙을 정하는 게임입니다. 태엽을 감기 전까지는 내가 누가 될지 몰라서, 누가 되어도 괜찮은 규칙을 찾아야 합니다. 케이크 자르기, 놀이터 고치기, 소음, 소문 같은 일 여덟 가지와 사정이 바뀐 둘째 막 여덟 가지가 있습니다. 내가 정한 규칙이 무대에서 그대로 벌어지고, 억울한 사람의 악기는 오르골에서 빠집니다.',
    units: ['공정한 규칙 만들기', '인권과 다양성 존중', '서로의 사정 듣기'],
    time: '40분(1차시)부터',
    teacherTip: '태엽을 감기 전에 “누가 되면 가장 힘들까?”를 먼저 이야기하게 해 보세요. 모둠이라면 한 사람이 두건을 하나씩 벗기고 그 주민의 말을 읽습니다. 결과 화면의 규칙 번호를 다른 모둠과 바꾸면 서로의 규칙으로 살아 볼 수 있습니다. 설정에서 [모든 일 열기]를 켜면 필요한 일만 골라 할 수 있습니다. 기록은 사용한 기기에만 저장되고, 가입은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/orgel/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/orgel/guide/'
  },
  {
    id: 'tactics', kind: 'pe', label: '5~6학년 체육 작전', grades: [5, 6], subject: 'pe', status: 'open',
    title: '빈 곳으로 뛰어!',
    subtitle: '지금 말고, 곧 비게 될 곳은 어디일까?',
    summary: '책을 펼치면 솟아오르는 종이 경기장에서 선수가 뛸 길과 공 보낼 곳을 손가락으로 긋는 영역형 작전 게임입니다. 시작을 누르면 상대까지 모두 한꺼번에 움직여서, 지금 빈 곳이 아니라 곧 비게 될 곳을 읽어야 합니다. 공격과 막기 훈련 18문제, 습관이 다른 다섯 팀과 겨루는 종이컵 대회, 둘이 하는 대결이 있습니다. 주고 달리기나 미끼 되기를 실제로 해내면 게임이 알아보고 작전 수첩에 붙여 줍니다.',
    units: ['빈 곳으로 움직이기', '패스와 공간 만들기', '수비와 상대 읽기'],
    time: '40분(1차시)부터',
    teacherTip: '체육관에 가기 전 교실에서 먼저 하면 좋습니다. 시작을 누르기 전에 “상대는 어디로 움직일까?”를 가리키게 해 보세요. [작전판]에서 모둠 작전을 짜서 큰 화면으로 보여 준 다음, 같은 규칙으로 몸으로 해 볼 수 있습니다. 설정에서 [모두 열기]를 켜면 원하는 문제부터 할 수 있습니다. 기록은 사용한 기기에만 저장되고, 가입은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/tactics/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/tactics/guide/'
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
    id: 'village', kind: 'care', label: '3~4학년 사회 마을 돌보기', grades: [3, 4], subject: 'social', status: 'open',
    title: '쉿, 마을을 돌보는 중',
    subtitle: '움집 마을이 오늘날의 마을이 될 때까지',
    summary: '당산나무에 사는 지킴이가 되어, 스스로 살아가는 주민들의 마을을 한 학기 동안 틈틈이 돌보는 게임입니다. 주민에게 시킬 수는 없고 샘을 솟게 하거나 비를 내리고 지을 자리를 골라 줍니다. 돌볼 때마다 어떻게 될지 먼저 예상하고 다음 날 소식에서 확인합니다. 마을은 움집 마을에서 농사 마을, 장터 마을, 길이 뚫린 마을을 거쳐 오늘날의 마을로 자라고, 시대가 바뀔 때마다 둘레로 새 땅이 열립니다. 같은 반 친구 마을을 구경하고 봇짐도 보낼 수 있습니다.',
    units: ['옛날과 오늘날의 생활 모습', '교통과 통신수단의 변화', '환경의 이용과 개발', '지역 간 교류와 주민 자치'],
    time: '하루 5분씩 한 학기',
    teacherTip: '반 코드를 하나 정해 알려 주면 같은 반 코드끼리 이웃 마을이 됩니다. 학생은 닉네임과 숫자 네 자리 비밀번호로 들어오며 진짜 이름은 받지 않습니다. 실제 하루가 마을의 한 계절이고 기운은 두 시간에 하나씩 찹니다. 반 코드를 알려 주시면 그 반만 한 계절은 몇 시간, 기운 하나는 몇 분으로 할지 따로 정해 드립니다. 시대가 바뀔 때 역사책의 「새로 생긴 일」에서 좋아진 점과 아쉬운 점을 함께 읽어 보세요. 순위는 매기지 않습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/village/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/village/guide/'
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
    id: 'forest', kind: 'eco', label: '4학년 과학 생물과 환경', grades: [4], subject: 'science', status: 'open',
    title: '톡, 하나를 놓으면',
    subtitle: '여우 한 마리가 숲을 어떻게 바꿀까?',
    summary: '유리 덮개 속 양털 숲에 생물을 놓거나 데려가며 먹이 그물을 알아보는 실험 게임입니다. 수가 어떻게 변할지 손가락으로 곡선을 그려 짐작하고, 숲이 2년 동안 스스로 바뀌는 모습과 견줍니다. 실험 열두 가지, 망가진 숲 되살리기 여섯 가지, 마음껏 꾸미는 내 숲이 있고, 먹는 모습을 찾아 누르면 먹이 그물 수첩에 실이 이어집니다.',
    units: ['먹이 사슬과 먹이 그물', '생물 요소와 비생물 요소', '생태계 보전'],
    time: '40분(1차시)부터',
    teacherTip: '놓기 전에 공책에 저마다 곡선을 그리고 까닭을 말하게 해 보세요. ‘토끼가 사라진 숲’ 하나와 둘을 이어서 하면 먹이 그물이 왜 튼튼한지 견줄 수 있습니다. 설정에서 [모두 열기]를 켜면 필요한 실험만 골라 할 수 있습니다. 숲은 실제를 아주 줄인 모형입니다. 기록은 사용한 기기에만 저장되고, 가입은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/forest/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/forest/guide/'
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
    id: 'jeopgi', kind: 'fold', label: '5~6학년 수학 합동과 대칭', grades: [5, 6], status: 'open',
    title: '접으면 깨어난다',
    subtitle: '반쪽만 남은 그림을 접고 돌려 깨우자!',
    summary: '비에 젖어 반쪽만 남은 먹그림의 나머지를 대칭으로 그려 깨우는 게임입니다. 대응점을 찍고 종이를 접거나 180° 돌려 꼭 겹치면 나비와 용이 깨어나고, 어긋나면 그 자리가 붉게 남아 까닭을 알려 줍니다. 찢어진 조각을 포개며 합동을 배우고, 문살과 글자에서 생활 속 대칭도 찾습니다. 날마다 새 도형이 나오는 「오늘의 반쪽」은 우리 반이 모두 같은 문제를 풀고, 내가 그린 대칭 그림은 우리 반 두루마리에서 함께 움직입니다.',
    units: ['합동', '선대칭도형', '점대칭도형', '5-2 합동과 대칭'],
    time: '120분(3차시)',
    teacherTip: '처음 화면의 [수업하기]에 40분씩 세 차시 순서가 들어 있고, 여기서 연 먹구름 걷기에는 시간 제한이 없습니다. [우리 반 두루마리]에서 [선생님으로 펴기]를 누르면 네 자리 번호가 나오고, 학생이 보낸 그림은 선생님이 보고 나서 띄울 수 있습니다. 자주 헷갈린 까닭은 [나의 기록]에서 살펴보세요. 가입이나 이름 입력은 없고, 기록은 사용한 기기에만 남습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/jeopgi/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/jeopgi/guide/'
  },
  {
    id: 'news', kind: 'news', label: '5학년 국어 매체', grades: [5], subject: 'korean', status: 'open',
    title: '깐깐 신문사',
    subtitle: '이 소식, 믿어도 될까?',
    summary: '새내기 병아리 기자가 되어 마을에 들어온 제보를 신문에 실을지 정하는 매체 읽기 게임입니다. 구겨진 종이, 전달된 쪽지, 영상, 광고 전단, 포스터까지 열여섯 제보를 누가, 언제, 왜, 무엇을 보고 만들었는지 확인하고 싣는다, 고쳐 싣는다, 싣지 않는다 가운데 하나를 고릅니다. 판단에 따라 마을에 벌어지는 일이 만화로 나옵니다. 마지막 호에서는 까닭을 들어 내 의견을 쓰고 특별호로 인쇄합니다.',
    units: ['5-2 국어 매체 단원'],
    time: '5차시(한 차시에 한 호)',
    teacherTip: '둘이 한 기기를 쓰며 한 명은 누르고 한 명은 무엇을 왜 확인할지 말하게 해 보세요. [설정]의 선생님용에서 모든 호를 열면 수업 차시에 맞춰 바로 들어갈 수 있습니다. 차시 끝에 나오는 취재 기록에서 처음 판단과 까닭을 살펴볼 수 있습니다. 기록은 사용한 기기에만 저장되니, 다른 기기에서 이어서 하려면 이어하기 번호를 공책에 적게 해 주세요. 쓴 글은 번호로 옮겨지지 않습니다. 가입이나 이름 입력은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/news/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/news/guide/'
  },
  {
    id: 'geurimja', kind: 'play', label: '5~6학년 국어 이야기와 극', grades: [5, 6], subject: 'korean', status: 'open',
    title: '그림자 극단',
    subtitle: '대본을 읽고, 막을 올려라!',
    summary: '옛이야기 대본에서 근거가 되는 말을 찾아 무대를 차리고, 색 한지로 만든 그림자 인형으로 공연하는 읽기 게임입니다. 때를 잘못 읽으면 한밤 이야기에 해가 쨍쨍하고, 바르게 읽으면 객석에 등불이 켜집니다. 〈호랑이와 곶감〉에서 배경을, 〈토끼의 재판〉에서 인물을, 〈의좋은 형제〉에서 사건을 읽습니다. 마지막에는 내가 겪은 일을 극본으로 써서 무대에 올립니다. 날마다 새 대본이 나오는 「오늘의 한 장면」과 친구들의 극본을 함께 보는 「우리 반 극장」도 있습니다.',
    units: ['5-2 국어 6단원 「작품을 감상해요」', '6-2 국어 6단원 「시와 이야기로 표현해요」'],
    time: '200분(5차시)',
    teacherTip: '둘이 한 기기를 쓰며 한 사람은 대본을 읽고 한 사람은 공연하게 한 뒤 장마다 바꿔 주세요. 처음 화면의 「수업하기」에 다섯 차시 순서가 있고, 장면마다 바로 열 수 있습니다. 평가에는 등불의 수가 아니라 「기록장」의 근거와 까닭, 처음 쓴 극본과 고친 극본을 보세요. 「우리 반 극장」에서 번호를 열면 학생이 쓴 극본을 모아 볼 수 있고, 선생님이 읽은 글만 막을 올립니다. 가입이나 이름 입력은 없고 기록은 사용한 기기에만 남습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/geurimja/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/geurimja/guide/'
  },
  {
    id: 'dig', kind: 'dig', label: '5학년 사회 유적과 유물', grades: [5], subject: 'social', status: 'open',
    title: '살살 파면 옛날이 나온다',
    subtitle: '이 돌은 누가, 왜 깨뜨렸을까?',
    summary: '꽃삽과 붓으로 땅을 파서 유물을 꺼내고, 흙을 털고, 깨진 조각을 맞추는 유적 발굴 게임입니다. 단서를 찾아 쓰임새를 짐작하고 어떤 단서가 그 짐작을 받쳐 주는지도 고릅니다. 유물을 제 주인에게 건네면 흙빛 마을이 되살아납니다. 구석기 시대 전곡리부터 조선 시대 한양까지 유적 아홉 곳과 유물 스물일곱 점이 있고, 유물마다 참고한 자료를 볼 수 있습니다.',
    units: ['유적과 유물로 살펴본 옛사람들의 생활'],
    time: '유적 한 곳 10~15분',
    teacherTip: '유물 이름을 알려 주기 전에 무엇에 쓴 것인지 먼저 말하게 해 보세요. 모둠마다 다른 유적을 맡아 짐작과 근거를 소개하면 좋습니다. 유적은 처음부터 모두 열려 있어 배우는 시대만 골라 할 수 있습니다. 마을과 사람들의 모습은 상상을 보탠 것입니다. 기록은 사용한 기기에만 저장되고, 가입은 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/dig/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/dig/guide/'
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
    guideUrl: 'https://playland90.github.io/escapegamepage/play/light/guide/'
  },
  {
    id: 'robot', kind: 'lab', label: '5~6학년 실과 인공지능', grades: [5, 6], subject: 'practical', status: 'open',
    title: '엉뚱 로봇 뭉치',
    subtitle: '뭉치는 왜 까만 고양이를 틀렸을까?',
    summary: '보여 준 카드로만 배우는 로봇 뭉치의 선생님이 되어 엿새 동안 가르치는 인공지능 게임입니다. 사진에 이름표를 붙이고, 치우친 카드를 바꾸고, 뒤바뀐 이름표를 추리로 찾고, 배경에 속는 까닭을 실험으로 알아냅니다. 뭉치가 모를 때 울릴 종을 맞추고, 어떤 일을 뭉치에게 맡길지도 정합니다. 끝나면 내 뭉치를 만들어 친구와 번호로 바꾸고 서로의 약한 곳을 찾아봅니다.',
    units: ['인공지능과 데이터', '인공지능이 만들어지는 과정', '인공지능과 우리 사회'],
    time: '80분(2차시)',
    teacherTip: '2일째에서 잠시 멈추고 “뭉치는 왜 틀렸을까?”를 먼저 이야기한 뒤 카드를 바꾸게 해 보세요. 첫 화면의 [선생님용]에서 [모든 날 열기]를 누르면 원하는 날부터 할 수 있습니다. 기록은 사용한 기기에만 저장되니, 다른 기기에서 이어서 하려면 [이어 하기]의 네 자리 번호를 적게 해 주세요. 바깥 AI 서비스를 쓰지 않고, 가입이나 이름 입력도 없습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/robot/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/robot/guide/'
  },
  {
    id: 'baton', kind: 'baton', label: '5~6학년 음악 지휘', grades: [5, 6], subject: 'music', status: 'open',
    title: '지휘봉을 주웠다',
    subtitle: '내 손짓대로 악단이 연주한다!',
    summary: '손을 휘두르면 동물 악단이 실제 악기 소리로 따라 연주하는 지휘 게임입니다. 크게 그으면 세게, 자주 그으면 빠르게, 멈추면 숨을 참고 기다립니다. 「놀람」에서 조는 손님을 깨우고, 「산속 마왕의 궁전에서」를 점점 빠르게 몰아가고, 강강술래와 아리랑은 장구 장단으로 이끕니다. 다르게 연주하는 악기를 귀로 찾아 고치고, 악보의 음을 옮겨 내 가락을 만들고, 모둠마다 악기를 맡아 합주할 수도 있습니다.',
    units: ['셈여림', '빠르기', '음색', '가락과 악보', '장단'],
    time: '40분',
    teacherTip: '처음 화면의 [수업하기]에 함께 듣기부터 확인 문제까지 40분 순서가 들어 있습니다. 이어폰이 모자라면 같은 곳에서 [짝과 한 대]를, 기기가 한 대면 [큰 화면 하나]를 골라 주세요. 무선 이어폰은 소리가 늦게 들리니 줄 이어폰이나 기기 소리가 좋습니다. 합주는 수업에 쓸 기기 몇 대로 미리 맞춰 보세요. 가입이나 이름 입력은 없고, 기록은 사용한 기기에만 남습니다.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/baton/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/baton/guide/'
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
    id: 'world', kind: 'world', label: '6학년 사회 세계 지리', grades: [6], subject: 'social', status: 'open',
    title: '눈 떠 보니 어딘가',
    subtitle: '여기는 지구 어디쯤일까?',
    summary: '낯선 곳에서 눈을 떠, 둘레를 살펴 어디인지 알아내는 세계 지리 게임입니다. 사방이 이어진 3D 풍경에서 막대 그림자로 위도를, 서울 시계로 경도를 좁히고 땅 모양과 집, 동식물을 단서로 모읍니다. 지구본에서 아닌 곳을 지우고 핀을 꽂으면, 그곳이 왜 그런 모습인지와 나라의 모양, 크기가 나옵니다. 일곱 대륙 스물네 곳을 다니며, 장소를 숨겨 친구에게 문제로 낼 수도 있습니다.',
    units: ['6-1 지구, 대륙 그리고 국가들', '6-2 세계의 자연환경'],
    time: '40분(두세 곳)',
    teacherTip: '첫 시간은 제주 한 곳을 큰 화면으로 함께 풀며 그림자와 서울 시계 읽는 법을 익히고, 그다음 [여행 고르기]에서 같은 묶음을 열어 둘이 함께 풀게 해 주세요. [우리 반 함께]로 방을 열면 모두 같은 곳에서 눈을 뜨고, 꽂은 핀을 큰 화면에서 한꺼번에 공개할 수 있습니다. 3D로 그리는 게임이라 오래된 기기에서는 열리지 않을 수 있으니 수업에 쓸 기기로 먼저 확인해 주세요. 가입은 없고, 별명에는 실명을 쓰지 않게 해 주세요.',
    playUrl: 'https://playland90.github.io/escapegamepage/play/world/',
    guideUrl: 'https://playland90.github.io/escapegamepage/play/world/guide/'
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

(function () {
  const order = Object.keys(window.ESCAPE_SUBJECTS);
  const rank = g => {
    const s = order.indexOf(g.subject || 'math');
    const first = g.grades ? (g.grades.length === 6 ? 0 : Math.min(...g.grades)) : g.grade;
    return [first, s < 0 ? order.length : s, g.semester || 9];
  };
  window.ESCAPE_GAMES = window.ESCAPE_GAMES
    .map((g, i) => ({ g, k: [...rank(g), i] }))
    .sort((a, b) => { const n = a.k.findIndex((v, i) => v !== b.k[i]); return n < 0 ? 0 : a.k[n] - b.k[n]; })
    .map(x => x.g);
})();
