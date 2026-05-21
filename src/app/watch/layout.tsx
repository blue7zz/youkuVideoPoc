/**
 * /watch 路由组布局
 *
 * 播放页使用独立布局，与 (site) 布局分离：
 * - 无侧边栏
 * - 无 SiteFooter
 * - 仅保留最小化的顶栏（剧集标题 + 返回按钮）
 * - 暗色背景全屏体验
 */
export default function WatchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-black text-white">
      {children}
    </div>
  )
}
