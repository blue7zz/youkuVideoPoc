import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Play, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { VideoRow } from "@/components/common/video-row"
import type { VideoCardItem } from "@/features/home/types"

type BadgeTone = "blue" | "gold" | "dark" | "purple" | "sky" | "glass"

type OverlayBadge = {
  /** 角标文字，直接对应 Stitch 生成稿中的短标签。 */
  label: string
  /** 角标视觉类型，用于统一控制颜色和透明度。 */
  tone: BadgeTone
}

type HeroThumb = {
  /** 缩略图标题，覆盖在图片底部。 */
  title: string
  /** 本地图片路径，均由 Stitch 托管 URL 通过 curl -L 下载到 public/images/stitch-home。 */
  imageUrl: string
  /** 左上角角标组。 */
  leftBadges?: OverlayBadge[]
  /** 右上角角标组。 */
  rightBadges?: OverlayBadge[]
  /** 个别卡片需要居中大标题，例如“喜临门”。 */
  titleAlign?: "left" | "center"
  /** 个别素材需要完整展示，不做 cover 裁切。 */
  imageFit?: "cover" | "contain"
  /** 是否降低图片透明度，复刻第三张缩略图的灰暗背景效果。 */
  imageDimmed?: boolean
}

type FollowCard = {
  /** 视频标题。 */
  title: string
  /** 标题下方的辅助说明。 */
  subtitle: string
  /** 封面右下角的类型 / 更新状态文案。 */
  meta: string
  /** 左上角多标签。 */
  badges: OverlayBadge[]
}

const heroThumbs: HeroThumb[] = [
  {
    title: "巨雨云间",
    imageUrl: "/images/stitch-home/thumb-rain.png",
    leftBadges: [
      { label: "有更新", tone: "blue" },
      { label: "限免中", tone: "dark" },
    ],
    rightBadges: [{ label: "广告", tone: "glass" }],
  },
  {
    title: "神印王座",
    imageUrl: "/images/stitch-home/thumb-god.png",
    rightBadges: [{ label: "广告", tone: "dark" }],
  },
  {
    title: "喜临门",
    imageUrl: "/images/stitch-home/thumb-xilinmen.png",
    rightBadges: [{ label: "VIP", tone: "gold" }],
    titleAlign: "center",
    imageDimmed: true,
  },
  {
    title: "开心锤锤",
    imageUrl: "/images/stitch-home/thumb-comedy.png",
    leftBadges: [{ label: "新上线", tone: "purple" }],
    rightBadges: [{ label: "首播", tone: "dark" }],
  },
  {
    title: "机甲战神",
    imageUrl: "/images/stitch-home/thumb-mecha.png",
    leftBadges: [{ label: "新上线", tone: "blue" }],
    rightBadges: [{ label: "VIP", tone: "gold" }],
  },
]

const followCards: FollowCard[] = [
  {
    title: "雨霖铃",
    subtitle: "杨洋演绎陆昭江湖除恶",
    meta: "剧 · 限免06-08集",
    badges: [
      { label: "有更新", tone: "blue" },
      { label: "限免中", tone: "gold" },
    ],
  },
  {
    title: "黑夜告白",
    subtitle: "电视剧热度榜·TOP2",
    meta: "剧 · 限免18-19集",
    badges: [
      { label: "热度榜", tone: "blue" },
      { label: "限免中", tone: "gold" },
    ],
  },
  {
    title: "这是我的西游 第二季",
    subtitle: "预约破100万",
    meta: "综 · 敬请期待",
    badges: [
      { label: "预约破", tone: "blue" },
      { label: "预告", tone: "sky" },
    ],
  },
  {
    title: "怦然心动20岁：冬季",
    subtitle: "浪漫深刻冬日研学之旅",
    meta: "综 · 更新至05-20期",
    badges: [{ label: "独播", tone: "blue" }],
  },
  {
    title: "香港探秘地图",
    subtitle: "黎耀祥龚嘉欣破灵异诡案",
    meta: "剧 · 更新至3集",
    badges: [
      { label: "新上线", tone: "blue" },
      { label: "独播", tone: "dark" },
    ],
  },
  {
    title: "月鳞绮纪",
    subtitle: "电视剧热度榜·TOP3",
    meta: "剧 · 29集全",
    badges: [
      { label: "热度榜", tone: "blue" },
      { label: "独播", tone: "dark" },
    ],
  },
  {
    title: "周生如故",
    subtitle: "任嘉伦白鹿倾情演绎",
    meta: "剧 · 24集全",
    badges: [
      { label: "限免中", tone: "gold" },
      { label: "独播", tone: "dark" },
    ],
  },
  {
    title: "乔家儿女",
    subtitle: "白宇宋祖儿演绎家庭故事",
    meta: "剧 · 36集全",
    badges: [
      { label: "VIP", tone: "gold" },
      { label: "热播", tone: "blue" },
    ],
  },
  {
    title: "甄嬛传",
    subtitle: "孙俪陈建斌经典宫廷大剧",
    meta: "剧 · 76集全",
    badges: [
      { label: "VIP", tone: "gold" },
      { label: "经典", tone: "purple" },
    ],
  },
  {
    title: "三体",
    subtitle: "刘慈欣科幻巨作改编",
    meta: "剧 · 30集全",
    badges: [
      { label: "独播", tone: "dark" },
      { label: "高分", tone: "sky" },
    ],
  },
]

/**
 * 首页
 *
 * 当前版本按照 Stitch 项目「优酷视频 - 首页（新增猜你在追栏目）」进行首屏还原：
 * - 左侧固定侧边栏和顶部玻璃态搜索栏由 site layout 负责。
 * - 本页面只负责 Hero 大图、主标题、播放按钮、横向缩略图、猜你在追卡片区。
 * - 所有远程图片已经下载到 public/images/stitch-home，渲染时只使用本地静态资源。
 */
export default function HomePage() {
  return (
    <div className="relative -mt-20 min-h-screen overflow-x-hidden bg-[#0f0f13] text-gray-100">
      {/* ========== Hero 背景层：从页面最顶部开始，透到搜索栏后方显示 ========== */}
      <div
        data-header-transparent-until
        className="absolute inset-x-0 top-0 z-0 h-[80vh] min-h-[620px]"
      >
        <Image
          src="/images/stitch-home/hero-bg.png"
          alt="我们的爸爸2 首页背景"
          fill
          priority
          sizes="(min-width: 1024px) calc(100vw - 224px), 100vw"
          className="object-cover object-[center_38%]"
        />

        {/* 左侧深色渐变：从导航栏下方柔和显现，避免顶栏像独立实色块。 */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,15,19,1)_0%,rgba(15,15,19,0.82)_30%,rgba(15,15,19,0)_100%)] [mask-image:linear-gradient(to_bottom,transparent_0,transparent_4rem,black_10rem)]" />

        {/* 底部渐隐：让 Hero 背景自然过渡到“猜你在追”内容区。 */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#0f0f13] to-transparent" />
      </div>

      {/* ========== 首屏内容层：为透明搜索栏预留空间，内容从栏下方开始 ========== */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 pb-10 pt-28 md:px-12 md:pb-20">
        <section className="max-w-2xl">
          {/* 主标题：避免负字距，使用高字重和大字号还原设计稿中的视觉重量。 */}
          <h1 className="mb-6 flex items-center text-6xl font-black leading-none text-white drop-shadow-2xl md:text-8xl">
            我们的爸爸<span className="ml-2 text-[#ff6a00]">2</span>
          </h1>

          {/* 信息角标：VIP、类型、更新状态按同一行展示。 */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Badge tone="gold">VIP</Badge>
            <Badge tone="glass">综艺</Badge>
            <Badge tone="glass">更新至05-19期</Badge>
          </div>

          {/* 简介文案：控制宽度与行高，使其在大屏和普通桌面上都接近 Stitch 位置。 */}
          <p className="mb-8 max-w-lg text-sm leading-relaxed text-gray-300 drop-shadow-md">
            浙江卫视观察类真人秀，以“爸气回归”为主题，探讨育儿责任、亲子沟通与家庭关系相关议题。
          </p>

          <div className="flex items-center gap-4">
            {/* 播放按钮：半透明玻璃态 + 白色描边，复刻生成稿的主行动入口。 */}
            <Link
              href="/watch/e1"
              className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-3 text-lg font-bold text-white shadow-[0_0_20px_rgba(255,255,255,0.1)] backdrop-blur-md transition-all hover:bg-white/20"
            >
              <Play className="h-5 w-5 fill-white" />
              播放
            </Link>

            {/* 静音按钮：设计稿位于主视觉右侧，桌面端绝对定位到内容区右边缘。 */}
            <button
              type="button"
              aria-label="静音"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-all hover:bg-black/60 md:absolute md:right-12"
            >
              <VolumeX className="h-5 w-5" />
            </button>
          </div>
        </section>

        {/* ========== Hero 缩略图横排：5 张 16:9 卡片，支持横向滚动 ========== */}
        <div className="z-30 mt-4 pb-4">
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {heroThumbs.map((item) => (
              <HeroThumbnail key={item.title} item={item} />
            ))}
          </div>
        </div>

        {/* ========== 猜你在追：横向滚动列表，禁止拖拽，hover 显示箭头，末尾"查看全部" ========== */}
        <section className="mb-12 mt-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">猜你在追</h2>
            <Link
              href="/history"
              className="text-xs text-gray-400 transition-colors hover:text-gray-200"
            >
              换一换
            </Link>
          </div>

          <VideoRow
            items={followCards.map(
              (card): VideoCardItem => ({
                id: card.title,
                title: card.title,
                coverUrl: "/images/stitch-home/follow-poster.png",
                href: "/video/stitch-follow",
                subtitle: card.subtitle,
                badge:
                  card.badges[0]?.tone === "gold"
                    ? "VIP"
                    : card.badges[0]?.tone === "dark"
                      ? "独播"
                      : card.badges[0]?.tone === "purple"
                        ? "首播"
                        : card.badges[0]?.tone === "sky"
                          ? "更新"
                          : "热播",
                updateText: card.meta,
              }),
            )}
            variant="poster"
            viewAllHref="/history"
          />
        </section>
      </div>
    </div>
  )
}

/**
 * Hero 缩略图卡片
 *
 * 卡片结构完全围绕 Stitch 输出：
 * - 上层图片使用本地资源。
 * - 顶部可放左右角标。
 * - 底部用黑色渐变承托标题。
 */
function HeroThumbnail({ item }: { item: HeroThumb }) {
  const isCenterTitle = item.titleAlign === "center"

  return (
    <Link
      href="/video/stitch-preview"
      className="group relative aspect-video w-[72vw] shrink-0 snap-start overflow-hidden rounded-lg border border-white/5 bg-black/40 shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[#ff6a00]/50 sm:w-72 md:w-[calc((100%_-_2rem)/3)] lg:w-[calc((100%_-_3rem)/4)] lg:max-w-64"
      aria-label={`观看 ${item.title}`}
    >
      <Image
        src={item.imageUrl}
        alt={item.title}
        fill
        sizes="(min-width: 1024px) calc((100vw - 224px - 96px - 48px) / 4), (min-width: 768px) calc((100vw - 96px - 32px) / 3), 72vw"
        className={cn(
          item.imageFit === "contain" ? "object-contain" : "object-cover",
          item.imageDimmed && "opacity-80",
          "transition-transform duration-500 group-hover:scale-105",
        )}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      {item.leftBadges && (
        <div className="absolute left-2 top-2 flex gap-1">
          {item.leftBadges.map((badge) => (
            <Badge key={badge.label} tone={badge.tone}>
              {badge.label}
            </Badge>
          ))}
        </div>
      )}

      {item.rightBadges && (
        <div className="absolute right-2 top-2 flex gap-1">
          {item.rightBadges.map((badge) => (
            <Badge key={badge.label} tone={badge.tone}>
              {badge.label}
            </Badge>
          ))}
        </div>
      )}

      <div
        className={cn(
          "absolute bottom-3",
          isCenterTitle ? "left-0 w-full text-center" : "left-3",
        )}
      >
        <h3
          className={cn(
            "text-sm font-bold text-white drop-shadow-md",
            isCenterTitle && "text-2xl font-black text-[#ff6a00]",
          )}
        >
          {item.title}
        </h3>
      </div>
    </Link>
  )
}

/**
 * 猜你在追竖版卡片
 *
 * Stitch 生成稿中六张卡片共用同一张占位海报，因此这里保留同一张本地素材，
 * 通过不同标题、角标和右下角 meta 文案还原栏目内容。
 */
function Badge({
  tone,
  children,
}: {
  tone: BadgeTone
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        "rounded px-1.5 py-0.5 text-[10px] font-medium leading-tight",
        tone === "blue" && "bg-blue-600 text-white",
        tone === "gold" && "bg-[#c79854] font-bold text-gray-950",
        tone === "dark" && "border border-white/20 bg-black/55 text-white backdrop-blur-sm",
        tone === "purple" && "bg-purple-600 text-white",
        tone === "sky" && "bg-sky-400 text-white",
        tone === "glass" && "bg-white/10 text-gray-200 backdrop-blur-sm",
      )}
    >
      {children}
    </span>
  )
}
