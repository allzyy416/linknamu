"use client";

import { useEffect, useRef } from "react";
import type { Download } from "@/data/profile";

export type DownloadItem = Download & { title: string };

type DownloadDialogProps = { item: DownloadItem | null; onClose: () => void };

const buttonClass =
  "flex min-h-11 items-center justify-center whitespace-nowrap rounded-full px-6 font-semibold";

/** 이용 안내를 보여 주고 내려받게 하는 창. 취소 버튼, Esc, 바깥 누르기로 닫습니다. */
export default function DownloadDialog({ item, onClose }: DownloadDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (item) ref.current?.showModal();
  }, [item]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="download-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="notice m-auto max-h-[calc(100dvh-3rem)] w-[min(30rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl p-0"
    >
      <div className="p-6 sm:p-7">
        <h3 id="download-title" className="text-lg font-bold">
          {item?.title} 다운로드
        </h3>
        <p className="mt-1 text-sm text-muted">{item?.info}</p>
        <h4 className="mt-5 font-semibold">내려받기 전에 확인해 주세요</h4>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
          {item?.terms.map((term) => <li key={term}>{term}</li>)}
        </ul>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className={`notice-cancel ${buttonClass}`}
          >
            취소
          </button>
          <a
            href={item?.file}
            download
            onClick={() => ref.current?.close()}
            className={`notice-button flex-1 ${buttonClass}`}
          >
            동의하고 다운로드
          </a>
        </div>
      </div>
    </dialog>
  );
}
