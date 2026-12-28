// 큰 수는 "1.2만"처럼 줄여 카드 안에 들어가게 합니다.
const clickFormat = new Intl.NumberFormat("ko-KR", { notation: "compact" });

type ClickCountProps = { clicks: number; className?: string };

export default function ClickCount({ clicks, className = "" }: ClickCountProps) {
  return (
    <span
      className={`glass flex h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-semibold tabular-nums ${className}`}
    >
      <span className="sr-only">클릭 수 </span>
      {clickFormat.format(clicks)}
    </span>
  );
}
