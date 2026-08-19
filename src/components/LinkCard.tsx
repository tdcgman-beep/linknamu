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
      className="flex w-full items-center justify-between rounded-xl border border-neutral-200 bg-white px-5 py-4 text-foreground shadow-sm transition-colors hover:bg-neutral-50 active:scale-[0.99] dark:border-neutral-700 dark:bg-neutral-800 dark:hover:bg-neutral-700"
    >
      <span className="font-medium">{link.title}</span>
      <span className="text-xs text-neutral-400 dark:text-neutral-500">
        클릭 {count}
      </span>
    </a>
  );
}
