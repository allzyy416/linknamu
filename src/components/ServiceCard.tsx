"use client";

import Image from "next/image";
import type { ServiceItem } from "@/data/profile";
import { trackClick } from "@/lib/track-click";
import ClickCount from "./ClickCount";
import type { DownloadItem } from "./DownloadDialog";

type ServiceCardProps = ServiceItem & {
  clicks: number;
  onDownload: (item: DownloadItem) => void;
};

const cardClass =
  "glass glass-interactive flex h-full w-full flex-col rounded-3xl p-3 text-left";

export default function ServiceCard({
  id,
  title,
  description,
  url,
  demo,
  download,
  image,
  clicks,
  onDownload,
}: ServiceCardProps) {
  const track = trackClick(id);
  const address = demo
    ? "로그인 없이 데모 보기"
    : url
      ? new URL(url).host
      : "윈도우용 다운로드";
  const content = (
    <>
      <Image
        src={image}
        alt={`${title} 화면`}
        width={1440}
        height={900}
        sizes="(min-width: 768px) 352px, 100vw"
        className="aspect-[16/10] w-full rounded-2xl object-cover object-top"
      />
      <span className="flex w-full items-center gap-3 px-2 pt-4">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{title}</span>
          <span className="block text-sm font-medium text-accent">
            {address}
          </span>
        </span>
        <ClickCount clicks={clicks} className="shrink-0" />
      </span>
      <span className="block px-2 pb-2 pt-3 text-sm leading-relaxed text-muted">
        {description}
      </span>
    </>
  );

  if (download) {
    return (
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          track.onClick();
          onDownload({ title, ...download });
        }}
        className={cardClass}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      {...track}
      className={cardClass}
    >
      {content}
    </a>
  );
}
