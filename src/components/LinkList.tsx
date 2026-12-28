"use client";

import { useEffect, useState } from "react";
import type { LinkItem, ServiceItem } from "@/data/profile";
import LinkCard from "./LinkCard";
import ServiceCard from "./ServiceCard";

type LinkListProps = { links: LinkItem[]; services: ServiceItem[] };

export default function LinkList({ links, services }: LinkListProps) {
  const [clicks, setClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : {}))
      .then(setClicks)
      .catch(() => {
        // 클릭 수를 가져오지 못해도 링크는 쓸 수 있으므로 0으로 둡니다.
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <ul className="mx-auto flex w-full max-w-md flex-col gap-6">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard {...link} clicks={clicks[link.id] ?? 0} />
          </li>
        ))}
      </ul>
      <section aria-labelledby="services-title">
        <h2 id="services-title" lang="en" className="text-center text-xl font-bold">
          My Work
        </h2>
        <ul className="mx-auto mt-6 grid max-w-md gap-6 md:max-w-none md:grid-cols-2">
          {services.map((service) => (
            <li key={service.id}>
              <ServiceCard {...service} clicks={clicks[service.id] ?? 0} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
