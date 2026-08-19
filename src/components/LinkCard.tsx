"use client";

import { useState } from "react";
import type { LinkItem } from "@/lib/profile";

type LinkCardProps = {
  link: LinkItem;
  initialCount: number;
};

export default function LinkCard({ link, initialCount }: LinkCardProps) {
  const [count, setCount] = useState(initialCount);

  function handleClick() {
    setCount((prev) => prev + 1);
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId: link.id }),
      keepalive: true,
    }).catch(() => {
      // 클릭 집계 실패는 사용자 경험을 막지 않음
    });
  }

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="group flex w-full items-center justify-between rounded-2xl border border-white/60 bg-white/40 px-6 py-4 text-foreground shadow-[0_8px_24px_-12px_rgba(120,80,40,0.35)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/55 active:translate-y-0 active:scale-[0.99] dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <span className="font-medium">{link.title}</span>
      <span className="rounded-full bg-black/5 px-2.5 py-1 text-xs text-neutral-500 transition-colors group-hover:bg-black/10 dark:bg-white/10 dark:text-neutral-400 dark:group-hover:bg-white/15">
        클릭 {count}
      </span>
    </a>
  );
}
