"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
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
    <ul className="flex flex-col gap-6">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard {...link} clicks={clicks[link.id] ?? 0} />
        </li>
      ))}
    </ul>
  );
}
