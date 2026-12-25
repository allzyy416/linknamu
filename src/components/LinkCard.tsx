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
      className="flex min-h-16 flex-col justify-center rounded-xl border border-stone-200 bg-white px-5 py-3 text-center transition-colors hover:border-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-stone-700 dark:bg-stone-900 dark:hover:border-emerald-400 dark:focus-visible:outline-emerald-400"
    >
      <span className="font-semibold">{title}</span>
      {description && (
        <span className="mt-0.5 text-sm text-stone-600 dark:text-stone-400">
          {description}
        </span>
      )}
    </a>
  );
}
