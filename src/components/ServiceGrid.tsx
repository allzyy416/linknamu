"use client";

import { useState } from "react";
import type { ServiceItem } from "@/data/profile";
import ServiceCard from "./ServiceCard";
import ServiceDialog from "./ServiceDialog";

type ServiceGridProps = {
  services: ServiceItem[];
  clicks: Record<string, number>;
};

/** 휴대폰은 한 줄에 1개, 태블릿은 2개, PC에서는 3개씩 놓습니다. */
export default function ServiceGrid({ services, clicks }: ServiceGridProps) {
  const [opened, setOpened] = useState<ServiceItem | null>(null);

  return (
    <>
      <ul className="service-grid mx-auto mt-6 grid max-w-md gap-6 md:max-w-none md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.id}>
            <ServiceCard
              service={service}
              clicks={clicks[service.id] ?? 0}
              onOpen={setOpened}
            />
          </li>
        ))}
      </ul>
      <ServiceDialog item={opened} onClose={() => setOpened(null)} />
    </>
  );
}
