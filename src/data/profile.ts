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
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "github",
    title: "🐙 깃허브",
    url: "https://github.com/allzyy416",
  },
  {
    id: "blog",
    title: "📝 블로그",
    url: "https://b3134.tistory.com/",
  },
  {
    id: "email",
    title: "📧 이메일",
    url: "mailto:cb3134@gmail.com",
  },
];
