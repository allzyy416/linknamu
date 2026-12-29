export type LinkItem = {
  /** 클릭 수 저장에 쓰이는 고유 키. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  url: string;
};

export type ServiceItem = Omit<LinkItem, "url"> & {
  description: string;
  /** 1440x900 화면 캡처. 실제 데이터가 보이지 않는 예시 화면만 넣으세요. */
  image: string;
} & (
    /** demo: 로그인 없이 둘러보는 데모로 연결할 때. 주소는 이 사이트 안의 /demo/… 입니다. */
    | { url: string; demo?: true; notice?: undefined }
    /** 아직 공개하지 않은 서비스. 누르면 이동하지 않고 이 문구를 알립니다. */
    | { url?: undefined; demo?: undefined; notice: string }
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
  {
    id: "bestsearch",
    title: "Best Search",
    description:
      "내 PC의 문서와 노트, 코드를 파일 이름과 본문으로 한 번에 찾는 윈도우용 검색 프로그램",
    notice: "설치파일은 공개 전입니다.",
    image: "/services/bestsearch.png",
  },
];

/** 클릭 수를 세는 모든 항목의 id. */
export const clickIds = [...links, ...services].map((item) => item.id);
