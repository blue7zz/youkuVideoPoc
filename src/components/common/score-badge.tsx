import { cn } from "@/lib/utils/cn"

type ScoreBadgeProps = {
  /** 评分数值 */
  score: number
  /** 额外的 className */
  className?: string
}

/**
 * 评分角标 —— 显示评分（保留1位小数），橙色文字 + 半透明黑色背景
 *
 * 设计为 absolute 定位容器，由父元素控制具体位置
 */
export function ScoreBadge({ score, className }: ScoreBadgeProps) {
  return (
    <span
      className={cn(
        "rounded bg-black/60 px-1.5 py-0.5 text-xs font-bold text-amber-400",
        className,
      )}
    >
      {score.toFixed(1)}
    </span>
  )
}
