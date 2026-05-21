import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils/cn"

type SectionHeaderProps = {
  /** 分区标题 */
  title: string
  /** 跳转链接，不传则不显示右侧操作区 */
  href?: string
  /** 右侧操作区文字（默认"查看更多"），传入"换一换"等自定义文案 */
  actionLabel?: string
  /** 额外的 className */
  className?: string
}

/**
 * 分区标题组件 —— 左侧标题 + 右侧可选操作链接
 *
 * 布局：flex justify-between items-center
 * 标题：text-lg font-bold
 * 链接：text-sm text-muted-foreground + ChevronRight 图标
 */
export function SectionHeader({ title, href, actionLabel, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      <h2 className="text-lg font-bold">{title}</h2>
      {(href || actionLabel) && (
        <Link
          href={href ?? "#"}
          className="inline-flex items-center gap-0.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {actionLabel ?? "查看更多"}
          <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      )}
    </div>
  )
}
