"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, description, url }: LinkItem) {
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
      className="glass glass-interactive flex min-h-[4.5rem] flex-col justify-center rounded-3xl px-6 py-4 text-center"
    >
      <span className="font-semibold">{title}</span>
      {description && (
        <span className="mt-0.5 text-sm text-muted">
          {description}
        </span>
      )}
    </a>
  );
}
