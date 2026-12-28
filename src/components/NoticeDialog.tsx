"use client";

import { useEffect, useRef } from "react";

export type Notice = { title: string; message: string };

type NoticeDialogProps = { notice: Notice | null; onClose: () => void };

/** 확인 버튼, Esc, 바깥 누르기로 닫는 알림 창. */
export default function NoticeDialog({ notice, onClose }: NoticeDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (notice) ref.current?.showModal();
  }, [notice]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="notice-title"
      aria-describedby="notice-message"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="notice m-auto w-[min(22rem,calc(100vw-3rem))] rounded-3xl p-0 text-center"
    >
      <div className="p-7">
        <h3 id="notice-title" className="text-lg font-bold">
          {notice?.title}
        </h3>
        <p id="notice-message" className="mt-2 text-muted">
          {notice?.message}
        </p>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="notice-button mt-6 min-h-11 w-full rounded-full font-semibold"
        >
          확인
        </button>
      </div>
    </dialog>
  );
}
