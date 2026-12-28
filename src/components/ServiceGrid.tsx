"use client";

import { useState } from "react";
import type { ServiceItem } from "@/data/profile";
import NoticeDialog, { type Notice } from "./NoticeDialog";
import ServiceCard from "./ServiceCard";

type ServiceGridProps = {
  services: ServiceItem[];
  clicks: Record<string, number>;
};

/** 휴대폰은 한 줄에 1개, 태블릿은 2개, PC에서는 3개씩 놓습니다. */
export default function ServiceGrid({ services, clicks }: ServiceGridProps) {
  const [notice, setNotice] = useState<Notice | null>(null);

  return (
    <>
      <ul className="service-grid mx-auto mt-6 grid max-w-md gap-6 md:max-w-none md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.id}>
            <ServiceCard
              {...service}
              clicks={clicks[service.id] ?? 0}
              onNotice={(title, message) => setNotice({ title, message })}
            />
          </li>
        ))}
      </ul>
      <NoticeDialog notice={notice} onClose={() => setNotice(null)} />
    </>
  );
}
