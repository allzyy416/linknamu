"use client";

import type { LinkItem } from "@/data/profile";
import { clickFormat } from "@/lib/click-format";
import { trackClick } from "@/lib/track-click";

type LinkCardProps = LinkItem & { clicks: number };

export default function LinkCard({ id, title, url, clicks }: LinkCardProps) {
  return (
    <a
      href={url}
      // 메일 주소는 새 탭으로 열면 빈 탭이 남으므로 제외합니다.
      target={url.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      {...trackClick(id)}
      className="glass glass-interactive flex min-h-11 items-center gap-2 rounded-full px-4 text-sm"
    >
      <span className="font-semibold">{title}</span>
      <span className="tabular-nums text-muted">
        <span className="sr-only">클릭 수 </span>
        {clickFormat.format(clicks)}
      </span>
    </a>
  );
}
