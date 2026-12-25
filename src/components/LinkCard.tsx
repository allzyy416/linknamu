"use client";

import type { LinkItem } from "@/data/profile";

// 큰 수는 "1.2만"처럼 줄여 카드 안에 들어가게 합니다.
const clickFormat = new Intl.NumberFormat("ko-KR", { notation: "compact" });

type LinkCardProps = LinkItem & { clicks: number };

export default function LinkCard({
  id,
  title,
  description,
  url,
  clicks,
}: LinkCardProps) {
  // sendBeacon은 페이지를 떠나도 전송되므로 링크 이동을 막지 않습니다.
  const recordClick = () => {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
  };

  return (
    <a
      href={url}
      // 메일 주소는 새 탭으로 열면 빈 탭이 남으므로 제외합니다.
      target={url.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(event) => {
        if (event.button === 1) recordClick();
      }}
      className="glass glass-interactive relative flex min-h-[4.5rem] flex-col justify-center rounded-3xl px-[4.5rem] py-4 text-center"
    >
      <span className="font-semibold">{title}</span>
      {description && (
        <span className="mt-0.5 text-sm text-muted">
          {description}
        </span>
      )}
      <span className="glass absolute right-3.5 top-1/2 flex h-11 min-w-11 -translate-y-1/2 items-center justify-center rounded-full px-2 text-sm font-semibold tabular-nums">
        <span className="sr-only">클릭 수 </span>
        {clickFormat.format(clicks)}
      </span>
    </a>
  );
}
