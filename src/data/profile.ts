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

export type ServiceItem = Omit<LinkItem, "url"> & {
  description: string;
  /** 1440x900 화면 캡처. 실제 데이터가 보이지 않는 예시 화면만 넣으세요. */
  image: string;
} & (
    /** demo: 로그인 없이 둘러보는 데모로 연결할 때. 주소는 이 사이트 안의 /demo/… 입니다. */
    | { url: string; demo?: true; download?: undefined }
    /** 내려받는 프로그램. 누르면 이용 안내를 먼저 보여 줍니다. */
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
    title: "taevis-ToDo",
    description:
      "1년 목표와 주간 계획, 오늘 할 일을 하나로 잇고 진행률까지 보여 주는 할 일 관리 서비스",
    url: "/demo/todo/day",
    demo: true,
    image: "/services/todo.png",
  },
  {
    id: "netmap",
    title: "NetMap Studio",
    description:
      "네트워크 구성도를 끌어다 놓아 그리고, IP와 포트를 한 번에 찾는 구성도 관리 서비스",
    url: "/demo/nm/",
    demo: true,
    image: "/services/netmap.png",
  },
  {
    id: "eng",
    title: "계은유태 외국인과 대화하기",
    description:
      "대화를 듣고 모르는 단어는 눌러서 뜻을 보고, 퀴즈와 복습으로 익히는 온 가족 영어 학습 서비스",
    url: "/demo/eng",
    demo: true,
    image: "/services/eng.png",
  },
  {
    id: "serverpulse",
    title: "ServerPulse",
    description:
      "서버와 서비스의 상태, 응답 시간, 오류, 공격 시도를 한 화면에서 살피는 서버 모니터링 서비스",
    url: "/demo/scan",
    demo: true,
    image: "/services/serverpulse.png",
  },
  {
    id: "bestsearch",
    title: "Best Search",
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
  },
  {
    id: "board",
    title: "ALLZYY Stock",
    description:
      "국내외 주식 시세와 주요 지수, 업종 지도, 최신 뉴스를 한 화면에서 보는 주식 정보 서비스",
    url: "https://board.allzyy.com",
    image: "/services/board-2.png",
  },
  {
    id: "lotto",
    title: "ALLZYY Lotto",
    description:
      "로또 6/45와 연금복권의 지난 회차 통계를 살펴보고, 기준을 골라 번호를 만드는 서비스",
    url: "https://lotto.allzyy.com",
    image: "/services/lotto-2.png",
  },
  {
    id: "trading",
    title: "ALLZYY Coin",
    description:
      "코인 실시간 시세와 매매 기록, 자산 흐름을 한눈에 보여 주는 자동매매 대시보드",
    url: "/demo/trading/",
    demo: true,
    image: "/services/trading-2.png",
  },
  {
    id: "future",
    title: "ALLZYY Futures",
    description:
      "비트코인·이더리움 선물의 지표를 분석하고 모의투자로 전략을 시험하는 서비스",
    url: "/demo/future/dashboard",
    demo: true,
    image: "/services/future-2.png",
  },
];

/** 클릭 수를 세는 모든 항목의 id. */
export const clickIds = [...links, ...services].map((item) => item.id);
