"use client";

import { useState } from "react";
import type { ServiceItem } from "@/data/profile";
import NoticeDialog, { type Notice } from "./NoticeDialog";
import ServiceCard from "./ServiceCard";

type ServiceMarqueeProps = {
  services: ServiceItem[];
  clicks: Record<string, number>;
};

/**
 * 휴대폰은 한 줄에 1개, 태블릿은 2개로 쌓고, PC에서는 한 줄에 4개씩 보이며 흘러갑니다.
 * 끊김 없이 돌도록 같은 목록을 하나 더 붙이며, 복제본은 PC에서만 보입니다.
 */
export default function ServiceMarquee({ services, clicks }: ServiceMarqueeProps) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const cards = (copy: boolean) =>
    services.map((service) => (
      <li key={service.id}>
        <ServiceCard
          {...service}
          clicks={clicks[service.id] ?? 0}
          tabIndex={copy ? -1 : undefined}
          onNotice={(title, message) => setNotice({ title, message })}
        />
      </li>
    ));

  return (
    <>
      <div
        className="marquee mt-6"
        // 키보드로 이동하며 밀린 위치를 되돌려 이음매가 보이지 않게 합니다.
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.scrollLeft = 0;
          }
        }}
      >
        <div className="marquee-track">
          <ul className="marquee-group mx-auto grid max-w-md gap-6 md:max-w-none md:grid-cols-2">
            {cards(false)}
          </ul>
          <ul aria-hidden="true" className="marquee-group marquee-copy hidden">
            {cards(true)}
          </ul>
        </div>
      </div>
      <NoticeDialog notice={notice} onClose={() => setNotice(null)} />
    </>
  );
}
