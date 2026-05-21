import { cn } from "@/lib/utils/cn"

/**
 * Badge 变体类型 —— 不同变体对应不同的配色方案和默认文字
 */
type BadgeVariant = "vip" | "exclusive" | "premiere" | "hot" | "free" | "update"

/** 各变体的配色映射：背景色类名 + 默认显示文字 */
const variantConfig: Record<BadgeVariant, { bg: string; defaultLabel: string }> = {
  vip:       { bg: "bg-amber-500",   defaultLabel: "VIP" },
  exclusive: { bg: "bg-orange-500",  defaultLabel: "独播" },
  premiere:  { bg: "bg-blue-500",    defaultLabel: "首播" },
  hot:       { bg: "bg-red-500",     defaultLabel: "热播" },
  free:      { bg: "bg-green-500",   defaultLabel: "限免" },
  update:    { bg: "bg-purple-500",  defaultLabel: "更新" },
}

type BadgeProps = {
  /** 标签变体，决定背景色和默认文字 */
  variant: BadgeVariant
  /** 自定义显示文字，不传则使用变体对应的默认文字 */
  children?: string
  /** 额外的 className */
  className?: string
}

/**
 * 视频状态标签组件 —— 用于展示 VIP、独播、首播等状态
 *
 * 样式：小圆角标签，白色文字，text-xs，px-1.5 py-0.5，rounded
 */
export function Badge({ variant, children, className }: BadgeProps) {
  const { bg, defaultLabel } = variantConfig[variant]

  return (
    <span
      className={cn(
        "inline-block rounded px-1.5 py-0.5 text-xs text-white",
        bg,
        className,
      )}
    >
      {children ?? defaultLabel}
    </span>
  )
}
