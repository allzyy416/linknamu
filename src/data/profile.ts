export type LinkItem = {
  /** 클릭 수 저장에 쓰이는 고유 키. 한 번 정하면 바꾸지 마세요. */
  id: string;
  title: string;
  description?: string;
  url: string;
};

export const profile = {
  name: "gyeseong",
  bio: "요즘 AI 개발에 관심이 많아요.",
  image: "https://placehold.co/160x160/orange/white",
};

// 예시 링크입니다. 본인의 주소로 바꿔 주세요.
export const links: LinkItem[] = [
  {
    id: "blog",
    title: "블로그",
    description: "글과 기록",
    url: "https://example.com/blog",
  },
  {
    id: "instagram",
    title: "Instagram",
    description: "일상과 작업 사진",
    url: "https://www.instagram.com/",
  },
  {
    id: "github",
    title: "GitHub",
    description: "코드와 프로젝트",
    url: "https://github.com/",
  },
];
