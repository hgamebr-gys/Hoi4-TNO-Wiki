import { cn } from "../lib/utils";

export type TooltipProps = {
  title: string;
  subtitle?: string;
  meta?: string;
  style: React.CSSProperties;
  isVisible: boolean;
};

export default function Tooltip({
  title,
  subtitle,
  meta,
  style,
  isVisible
}: TooltipProps) {
  return (
    <div
      className={cn("tooltip", !isVisible && "opacity-0")}
      style={style}
      role="tooltip"
    >
      <div className="text-sm font-semibold text-white">{title}</div>
      {subtitle && <div className="text-[11px] text-slate-300">{subtitle}</div>}
      {meta && <div className="text-[11px] text-slate-400">{meta}</div>}
    </div>
  );
}
