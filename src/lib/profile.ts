export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김정배",
  bio: "GIS 전자지도 편집자 | 요즘에는 AI에 관심 많아요",
  avatarUrl: "/IMG_0426.JPG", // 프로필 사진 URL. 비워두면 이니셜 아바타로 대체됩니다.
};

export const links: LinkItem[] = [
  { id: "blog", title: "나의 블로그", url: "https://blog.naver.com/tdcgman" },
  { id: "github", title: "깃허브", url: "https://github.com/tdcgman-beep" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
];
