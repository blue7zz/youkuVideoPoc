import { cn } from "@/lib/utils/cn"
import { SITE_NAME } from "@/lib/constants"

/** 页脚属性 */
export type SiteFooterProps = {
  /** 自定义类名 */
  className?: string
}

/** 页脚每一列的配置：标题 + 链接列表 */
type FooterColumn = {
  title: string
  links: { label: string }[]
}

/** 页脚各列数据 —— 硬编码，供学习展示用途 */
const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "关于",
    links: [{ label: "关于我们" }, { label: "加入我们" }, { label: "联系我们" }],
  },
  {
    title: "帮助",
    links: [{ label: "帮助中心" }, { label: "反馈建议" }, { label: "常见问题" }],
  },
  {
    title: "条款",
    links: [{ label: "用户协议" }, { label: "隐私政策" }, { label: "版权声明" }],
  },
  {
    title: "资源",
    links: [{ label: "开发文档" }, { label: "API" }, { label: "开源" }],
  },
  {
    title: "关注",
    links: [{ label: "微博" }, { label: "微信" }, { label: "GitHub" }],
  },
]

/**
 * SiteFooter - 网站全局页脚
 *
 * 服务端组件。包含多列链接导航和底部版权声明。
 * 使用 mt-auto 确保在内容不足时始终贴在页面底部。
 */
export function SiteFooter({ className }: SiteFooterProps) {
  return (
    <footer
      className={cn(
        // 深色背景 + 顶部极淡分割线
        "bg-gray-950 border-t border-white/5",
        // 保证页脚贴在容器底部（父容器需为 flex flex-col）
        "mt-auto",
        // 纵向内边距
        "py-12",
        className,
      )}
    >
      {/* 内容居中容器 */}
      <div className="max-w-7xl mx-auto px-4">
        {/* ========== 上部：多列链接导航 ========== */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              {/* 列标题 */}
              <h4 className="text-gray-400 font-medium mb-3">{column.title}</h4>
              {/* 列链接列表 */}
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li
                    key={link.label}
                    className="text-gray-500 hover:text-gray-300 cursor-pointer transition-colors"
                  >
                    {link.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ========== 下部：版权声明 ========== */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
          © 2026 {SITE_NAME}. 仅供学习使用。
        </div>
      </div>
    </footer>
  )
}
