import { clickFormat } from "@/lib/click-format";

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
