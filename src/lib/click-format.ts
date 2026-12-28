/** 큰 수는 "1.2만"처럼 줄여 좁은 자리에 들어가게 합니다. */
export const clickFormat = new Intl.NumberFormat("ko-KR", { notation: "compact" });
