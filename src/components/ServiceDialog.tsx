"use client";

import { useEffect, useRef } from "react";
import type { ServiceItem } from "@/data/profile";

type ServiceDialogProps = { item: ServiceItem | null; onClose: () => void };

const buttonClass =
  "flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-6 font-semibold";

/**
 * 프로젝트를 소개하고 데모나 다운로드로 잇는 창.
 * 취소 버튼, Esc, 바깥 누르기로 닫습니다. 글이 길어도 버튼은 늘 아래에 보입니다.
 */
export default function ServiceDialog({ item, onClose }: ServiceDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // 여닫힘은 item 하나로만 정합니다.
  useEffect(() => {
    const dialog = ref.current;
    if (item && !dialog?.open) dialog?.showModal();
    if (!item) dialog?.close();
  }, [item]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="service-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={(event) => {
        // close 이벤트는 늦게 올 수 있어, 그사이 다른 카드로 다시 열렸으면 무시합니다.
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="notice m-auto w-[min(34rem,calc(100vw-2rem))] overflow-hidden rounded-3xl p-0"
    >
      {item && (
        <div className="flex max-h-[calc(100dvh-3rem)] flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto p-6 outline-none pb-5 text-sm leading-relaxed sm:p-7 sm:pb-5">
            <h3 id="service-title" className="text-lg font-bold leading-snug">
              {item.title}
            </h3>
            <p className="mt-2 text-muted">{item.intro.summary}</p>

            <h4 className="mt-5 text-base font-semibold">주요 기능</h4>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
              {item.intro.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <h4 className="mt-5 text-base font-semibold">기술 스택</h4>
            <ul className="mt-2 flex flex-wrap gap-2">
              {item.intro.stack.map((name) => (
                <li key={name} className="notice-tag rounded-full px-3 py-0.5">
                  {name}
                </li>
              ))}
            </ul>

            <h4 className="mt-5 text-base font-semibold">데이터베이스</h4>
            <p className="mt-1 text-muted">{item.intro.database}</p>

            {item.download && (
              <div className="notice-section mt-6 pt-5">
                <p className="text-muted">{item.download.info}</p>
                <h4 className="mt-4 text-base font-semibold">
                  내려받기 전에 확인해 주세요
                </h4>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-muted">
                  {item.download.terms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="notice-section flex gap-3 px-6 py-4 sm:px-7">
            <button
              type="button"
              onClick={onClose}
              className={`notice-cancel ${buttonClass}`}
            >
              취소
            </button>
            <a
              {...(item.download
                ? { href: item.download.file, download: true }
                : { href: item.url, target: "_blank", rel: "noopener noreferrer" })}
              onClick={onClose}
              className={`notice-button flex-1 ${buttonClass}`}
            >
              {item.download ? "동의하고 다운로드" : "둘러보기"}
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
