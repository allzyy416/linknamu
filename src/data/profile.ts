export type LinkItem = {
  /** 클릭 수 저장에 쓰이는 고유 키. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export type Download = {
  /** public 폴더 안의 파일. 새 버전은 파일 이름도 바꿔야 옛 파일이 내려가지 않습니다. */
  file: string;
  info: string;
  /** 내려받기 전에 보여 주는 이용 안내. */
  terms: string[];
};

/** 카드를 누르면 뜨는 소개 창의 내용. */
export type Intro = {
  summary: string;
  features: string[];
  stack: string[];
  database: string;
};

export type ServiceItem = Omit<LinkItem, "url"> & {
  description: string;
  /** 1440x900 화면 캡처. 실제 데이터가 보이지 않는 예시 화면만 넣으세요. */
  image: string;
  intro: Intro;
} & (
    /** demo: 로그인 없이 둘러보는 데모로 연결할 때. 주소는 이 사이트 안의 /demo/… 입니다. */
    | { url: string; demo?: true; download?: undefined }
    /** 내려받는 프로그램. 소개 창에 이용 안내를 함께 보여 줍니다. */
    | { url?: undefined; demo?: undefined; download: Download }
  );

export const profile = {
  name: "gyeseong",
  bio: "Second Brain",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "🐙 깃허브",
    url: "https://github.com/allzyy416",
  },
  {
    id: "email",
    title: "📧 이메일",
    url: "mailto:cb3134@gmail.com",
  },
];

export const services: ServiceItem[] = [
  {
    id: "todo",
    title: "ToDo 업무-일상 관리",
    description:
      "목표와 할 일을 하나로 잇고, 독서·영화·게임·단어장·여행까지 기록하는 개인 관리 서비스",
    url: "/demo/todo/day",
    demo: true,
    image: "/services/todo-4.png",
    intro: {
      summary:
        "1년 목표, 주간 계획, 오늘 할 일이 따로 놀지 않도록 하나로 이은 개인 관리 서비스입니다. 할 일의 상태만 바꾸면 주간 계획과 1년 목표의 진행률이 저절로 따라 바뀝니다. 일상 메뉴에서는 읽은 책과 본 영화, 여행 일정도 함께 기록합니다.",
      features: [
        "1년 목표 → 주간 계획 → 할 일을 연결해 일·주·년 화면으로 보기",
        "할 일 카드를 끌어 옮겨 상태를 바꾸는 보드",
        "주간 진행률 자동 계산, 프로젝트별 D-day",
        "지식을 적어 지도에서 찾고, AI가 정리와 연결, 답변을 돕는 브레인",
        "구글 캘린더·Gmail·Tasks 연동, 오늘 날씨, 다크모드",
        "책·영화·게임을 검색해 더하고 별점과 감상 기록, 단어장 카드로 외우기",
        "조건에 맞는 여행지와 일정을 AI가 추천하고, 고쳐서 저장",
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "TanStack Query",
        "dnd-kit",
        "Zod",
        "Gemini API",
      ],
      database: "MongoDB",
    },
  },
  {
    id: "netmap",
    title: "NetMap 네트워크 구성도 관리",
    description:
      "네트워크 구성도를 끌어다 놓아 그리고, IP와 포트를 한 번에 찾는 구성도 관리 서비스",
    url: "/demo/nm/",
    demo: true,
    image: "/services/netmap.png",
    intro: {
      summary:
        "네트워크 구성도를 여러 명이 함께 그리고, 지금 상태와 맞는지 확인하며 관리하는 서비스입니다. 그림에 그친 구성도가 아니라 자산과 포트를 찾을 수 있는 대장으로 쓸 수 있습니다.",
      features: [
        "장비를 끌어다 놓아 구성도 작성, 버전 기록",
        "IP·자산·포트 통합 검색",
        "검토 요청과 확인, 유효기간으로 최신 상태 관리",
        "망별 권한, 감사 로그, 확인 증적 내려받기",
      ],
      stack: [
        "React 19",
        "TypeScript",
        "Vite",
        "React Flow",
        "Zustand",
        "Node.js",
        "Fastify",
      ],
      database: "SQLite",
    },
  },
  {
    id: "eng",
    title: "영어학습 서비스",
    description:
      "대화를 듣고 모르는 단어는 눌러서 뜻을 보고, 퀴즈와 복습으로 익히는 온 가족 영어 학습 서비스",
    url: "/demo/eng",
    demo: true,
    image: "/services/eng.png",
    intro: {
      summary:
        "상황별 영어 대화를 듣고, 모르는 단어를 눌러 뜻을 보고, 퀴즈와 복습으로 익히는 온 가족 영어 학습 서비스입니다. 틀린 문제와 저장한 단어는 잊을 때쯤 복습으로 다시 나옵니다.",
      features: [
        "상황별 대화 레슨과 영어 음성 듣기",
        "단어·숙어를 누르면 뜻, 발음기호, 예문 표시",
        "미니 퀴즈와 주간 시험, 단어장",
        "1·3·7·14·30일 간격 복습, 학습량 통계",
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "ElevenLabs 음성",
        "OpenAI API",
      ],
      database: "SQLite",
    },
  },
  {
    id: "jpn",
    title: "일본어학습 서비스",
    description:
      "히라가나를 듣고 획순대로 따라 쓰고, 단어와 퀴즈, 복습으로 익히는 온 가족 일본어 학습 서비스",
    url: "/demo/jpn",
    demo: true,
    image: "/services/jpn-2.png",
    intro: {
      summary:
        "일본어를 처음 배우는 사람이 히라가나부터 차근차근 익히는 온 가족 일본어 학습 서비스입니다. 한 행씩 보고, 듣고, 써 보고, 배운 글자로만 된 단어를 읽습니다. 배운 글자는 잊을 때쯤 복습으로 다시 나옵니다.",
      features: [
        "기본 46자부터 탁음, 요음, 작은 っ까지 20개 수업",
        "획순 애니메이션과 손가락·마우스로 따라 쓰기",
        "일본어 음성 듣기, 헷갈리는 글자 구별하기, 확인 퀴즈",
        "1·3·7·14·30일 간격 복습, 글자표, 학습량 통계",
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "ElevenLabs 음성",
      ],
      database: "SQLite",
    },
  },
  {
    id: "insure",
    title: "챙김 집안 대소사 관리",
    description:
      "보험과 건강, 관리비, 세금, 가계부, 대출, 가족 일정까지 집안일을 한곳에서 챙기는 가족 관리 서비스",
    url: "/demo/insure",
    demo: true,
    image: "/services/insure-2.png",
    intro: {
      summary:
        "흩어져 있는 집안의 보험, 건강, 돈, 일정을 가족이 함께 관리하는 서비스입니다. 증권이나 고지서를 찍어 올리면 내용을 읽어 채워 주고, 이번 달에 나갈 돈과 할 일을 첫 화면에 모아 보여 줍니다. 데모는 지어낸 가족의 예시 자료로 움직이며 입력한 내용을 저장하지 않습니다.",
      features: [
        "보험 증권·검진 결과지·관리비 명세서를 기기 안에서 글자 인식(OCR)",
        "가족별 보장 현황 비교, 보험금 청구 진행과 시효 관리",
        "건강검진·인바디·혈압·혈당 추이와 정상 범위 표시",
        "관리비, 세금, 가계부, 투자, 예금, 대출 현황과 가족 일정",
        "패스키 로그인, 자료 암호화, 가족별 메뉴 권한",
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "Recharts",
        "Tesseract.js",
        "WebAuthn",
      ],
      database: "SQLite",
    },
  },
  {
    id: "serverpulse",
    title: "서버 모니터링 시스템",
    description:
      "서버와 서비스의 상태, 응답 시간, 오류, 공격 시도를 한 화면에서 살피는 서버 모니터링 서비스",
    url: "/demo/scan",
    demo: true,
    image: "/services/serverpulse-2.png",
    intro: {
      summary:
        "서버와 여러 서비스가 지금 괜찮은지 한 화면에서 살피는 모니터링 시스템입니다. 느려지거나 오류가 늘어난 때를 누르면 그 시점의 배포, 오류, 공격 시도를 함께 보며 원인을 찾을 수 있습니다.",
      features: [
        "TPS, 응답 시간, 동시 사용자, 서버 자원 실시간 대시보드",
        "오류 모아 보기와 이상 징후 알림",
        "사이트별 방문자 통계",
        "SSH·웹 공격 의심 탐지, 통합 타임라인",
      ],
      stack: [
        "Python",
        "FastAPI",
        "React 19",
        "TypeScript",
        "Vite",
        "Tailwind CSS 4",
        "ECharts",
        "SSE",
      ],
      database: "PostgreSQL",
    },
  },
  {
    id: "bestsearch",
    title: "Best Search 내 PC 파일탐색기",
    description:
      "내 PC의 문서와 노트, 코드를 파일 이름과 본문으로 한 번에 찾는 윈도우용 검색 프로그램",
    download: {
      file: "/downloads/BestSearch-Setup-1.0.1.zip",
      info: "버전 1.0.1 · 윈도우 10·11(64비트) · ZIP 20MB · 설치 안내 PDF 포함",
      terms: [
        "개인이 만들어 있는 그대로 제공하는 프로그램입니다. 오류가 없다거나 검색 결과가 정확하고 빠짐없다고 보증하지 않습니다.",
        "설치와 사용에 따른 판단과 책임은 사용자에게 있습니다. 자료 손실이나 PC 오류 등으로 생긴 손해에 대해 제작자는 법이 허용하는 범위에서 책임을 지지 않습니다.",
        "중요한 자료는 미리 백업하고, 회사나 기관의 PC에서는 보안 담당자의 확인을 받은 뒤 설치하세요.",
        "검색용 색인에는 문서 본문이 암호화되지 않은 채 내 PC에 저장됩니다. 여러 사람이 함께 쓰는 PC에는 설치하지 마세요.",
        "코드 서명을 하지 않아 윈도우 경고창이 나올 수 있습니다. ZIP 안의 설치 안내를 먼저 읽어 주세요.",
      ],
    },
    image: "/services/bestsearch.png",
    intro: {
      summary:
        "내 PC에 흩어진 문서와 노트, 코드를 파일 이름과 본문으로 한 번에 찾는 윈도우용 프로그램입니다. 색인과 검색을 모두 내 PC 안에서 처리하고, 원본 파일은 읽기만 합니다.",
      features: [
        "한글, 워드, 엑셀, 파워포인트, PDF 본문 검색",
        "스캔한 PDF도 글자 인식(OCR)으로 검색",
        "파일이 바뀌면 몇 초 안에 자동으로 다시 색인",
        "Ctrl+Alt+F로 검색창 열기, 폴더별 제외 조건",
      ],
      stack: [
        "Python",
        "NumPy",
        "watchdog",
        "Windows OCR",
        "PyInstaller",
        "NSIS",
      ],
      database: "SQLite (내 PC에 저장)",
    },
  },
  {
    id: "board",
    title: "Stock 주식시장정보",
    description:
      "국내외 주식 시세와 주요 지수, 업종 지도, 최신 뉴스를 한 화면에서 보는 주식 정보 서비스",
    url: "https://board.allzyy.com",
    image: "/services/board-4.png",
    intro: {
      summary:
        "국내외 주식시장의 흐름을 한 화면에서 보는 주식 정보 서비스입니다. 주요 지수부터 업종 지도, 종목 차트, 뉴스와 증권사 리포트까지 이어서 살펴볼 수 있습니다.",
      features: [
        "국내외 주요 지수와 종목 시세",
        "시가총액 크기로 보는 업종 지도",
        "캔들·이동평균 차트와 종목 비교",
        "DART 공시로 보는 분기 실적과 AI 실적 브리핑",
        "최신 뉴스, 증권사 리포트, 관심 종목",
      ],
      stack: [
        "Java",
        "Servlet · JSP",
        "Tomcat 9",
        "ECharts",
        "SortableJS",
        "Maven",
      ],
      database: "사용하지 않음 (외부 시세를 실시간으로 조회)",
    },
  },
  {
    id: "lotto",
    title: "Lotto 로또 및 연금복권 통계 및 번호추천",
    description:
      "로또 6/45와 연금복권의 지난 회차 통계를 살펴보고, 기준을 골라 번호를 만드는 서비스",
    url: "https://lotto.allzyy.com",
    image: "/services/lotto-3.png",
    intro: {
      summary:
        "로또 6/45와 연금복권의 지난 당첨 번호를 통계로 살펴보고, 고른 기준에 맞춰 번호를 만드는 서비스입니다. 통계는 참고용이며 당첨을 보장하지 않습니다.",
      features: [
        "번호별 출현 빈도와 최근 추세",
        "연금복권 조·자리별 출현 통계",
        "기준을 골라 번호 조합 만들기",
        "저장한 번호와 실제 당첨 결과 비교",
      ],
      stack: [
        "React 19",
        "TypeScript",
        "Vite",
      ],
      database: "사용하지 않음 (저장한 번호는 브라우저에 보관)",
    },
  },
  {
    id: "trading",
    title: "Coin 코인 현물 자동매매",
    description:
      "코인 실시간 시세와 매매 기록, 자산 흐름을 한눈에 보여 주는 자동매매 대시보드",
    url: "/demo/trading/",
    demo: true,
    image: "/services/trading-3.png",
    intro: {
      summary:
        "시세와 지표를 AI가 분석해 코인 현물을 사고파는 자동매매 프로그램과, 그 결과를 살펴보는 대시보드입니다. 데모는 예시 데이터로 움직이며 실제 주문을 내지 않습니다.",
      features: [
        "실시간 시세 차트와 매매 시점 표시",
        "AI 매매 판단과 텔레그램 승인",
        "단계별 손절·익절 관리",
        "거래 내역, 자산 흐름, 매매 일지",
      ],
      stack: [
        "Python",
        "Streamlit",
        "Plotly",
        "pandas",
        "OpenAI API",
        "빗썸 API",
      ],
      database: "SQLite",
    },
  },
  {
    id: "future",
    title: "Futures 코인 선물 자동매매",
    description:
      "비트코인·이더리움 선물의 지표를 분석하고 모의투자로 전략을 시험하는 서비스",
    url: "/demo/future/dashboard",
    demo: true,
    image: "/services/future-2.png",
    intro: {
      summary:
        "비트코인·이더리움 선물의 지표를 분석해 매매 신호를 만들고, 신호에 따라 자동으로 진입하고 청산하는 서비스입니다. 모의투자로 전략을 먼저 시험할 수 있고, 데모는 예시 데이터로만 움직입니다.",
      features: [
        "이동평균·MACD·볼린저 밴드로 매매 신호 생성",
        "지표 규칙과 AI 판단 중 선택",
        "모의투자, 손절·익절, 하루 최대 손실 한도",
        "안정·균형·공격 매매 성향, 긴급 정지",
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS",
        "Lightweight Charts",
        "Python",
        "FastAPI",
        "바이낸스 API",
      ],
      database: "SQLite",
    },
  },
];

/** 클릭 수를 세는 모든 항목의 id. */
export const clickIds = [...links, ...services].map((item) => item.id);
