import type { MouseEvent } from "react";

/** 링크에 펼쳐 넣으면 왼쪽과 가운데 버튼 클릭을 셉니다. */
export function trackClick(id: string) {
  // sendBeacon은 페이지를 떠나도 전송되므로 링크 이동을 막지 않습니다.
  const record = () => {
    navigator.sendBeacon(`/api/clicks/${encodeURIComponent(id)}`);
  };
  return {
    onClick: record,
    onAuxClick: (event: MouseEvent) => {
      if (event.button === 1) record();
    },
  };
}
