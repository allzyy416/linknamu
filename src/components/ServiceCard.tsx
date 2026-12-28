"use client";

import Image from "next/image";
import type { ServiceItem } from "@/data/profile";
import { trackClick } from "@/lib/track-click";
import ClickCount from "./ClickCount";

type ServiceCardProps = ServiceItem & { clicks: number; tabIndex?: number };

export default function ServiceCard({
  id,
  title,
  description,
  url,
  image,
  clicks,
  tabIndex,
}: ServiceCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      {...trackClick(id)}
      className="glass glass-interactive flex h-full flex-col rounded-3xl p-3"
    >
      <Image
        src={image}
        alt={`${title} 화면`}
        width={1440}
        height={900}
        sizes="(min-width: 768px) 352px, 100vw"
        className="aspect-[16/10] w-full rounded-2xl object-cover object-top"
      />
      <span className="flex items-center gap-3 px-2 pt-4">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{title}</span>
          <span className="block text-sm font-medium text-accent">
            {new URL(url).host}
          </span>
        </span>
        <ClickCount clicks={clicks} className="shrink-0" />
      </span>
      <span className="block px-2 pb-2 pt-3 text-sm leading-relaxed text-muted">
        {description}
      </span>
    </a>
  );
}
