export type LinkItem = {
  /** 클릭 수 저장에 쓰이는 고유 키. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  description?: string;
  url: string;
};

export type ServiceItem = LinkItem & {
  description: string;
  /** 1440x900 화면 캡처. 실제 데이터가 보이지 않는 예시 화면만 넣으세요. */
  image: string;
};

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
    url: "https://todo.3134.kr",
    image: "/services/todo.png",
  },
  {
    id: "netmap",
    title: "NetMap Studio",
    description:
      "네트워크 구성도를 끌어다 놓아 그리고, IP와 포트를 한 번에 찾는 구성도 관리 서비스",
    url: "https://nm.3134.kr",
    image: "/services/netmap.png",
  },
];

/** 클릭 수를 세는 모든 항목의 id. */
export const clickIds = [...links, ...services].map((item) => item.id);
