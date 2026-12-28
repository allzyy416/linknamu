"use client";

import type { LinkItem } from "@/data/profile";
import { trackClick } from "@/lib/track-click";
import ClickCount from "./ClickCount";

type LinkCardProps = LinkItem & { clicks: number };

export default function LinkCard({
  id,
  title,
  description,
  url,
  clicks,
}: LinkCardProps) {
  return (
    <a
      href={url}
      // 메일 주소는 새 탭으로 열면 빈 탭이 남으므로 제외합니다.
      target={url.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      {...trackClick(id)}
      className="glass glass-interactive relative flex min-h-[4.5rem] flex-col justify-center rounded-3xl px-[4.5rem] py-4 text-center"
    >
      <span className="font-semibold">{title}</span>
      {description && (
        <span className="mt-0.5 text-sm text-muted">
          {description}
        </span>
      )}
      <ClickCount
        clicks={clicks}
        className="absolute right-3.5 top-1/2 -translate-y-1/2"
      />
    </a>
  );
}
