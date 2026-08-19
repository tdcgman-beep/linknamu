export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  avatarUrl: "", // 프로필 사진 URL. 비워두면 이니셜 아바타로 대체됩니다.
};

export const links: LinkItem[] = [
  { id: "blog", title: "블로그", url: "https://example.com/blog" },
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
];
