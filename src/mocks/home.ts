/**
 * 首页 Mock 数据
 * 根据 AGENTS.md 定义的 DTO 契约提供模拟数据
 * 启用方式：设置环境变量 NEXT_PUBLIC_USE_MOCK=true
 */
import type { HomePageData } from "@/features/home/types"

/**
 * 本地占位图路径 — 位于 public/images/ 目录下
 */
const POSTER = "/images/poster-placeholder.svg"
const LANDSCAPE = "/images/landscape-placeholder.svg"
const BANNER = "/images/banner-placeholder.svg"

/** 首页 Mock 数据 */
export const mockHomePageData: HomePageData = {
  /** ============================================================
   *  Hero 区域 — 首页顶部电影级大图
   *  仿优酷首页"我们的爸爸2"布局：
   *  背景图 + 标题(数字橙色) + 角标行 + 简介 + 播放/追按钮 + 4张缩略图
   *  ============================================================ */
  hero: {
    imageUrl: BANNER,
    title: "我们的爸爸",
    titleAccent: "2",
    badges: [
      { label: "VIP", variant: "vip" },
      { label: "独播", variant: "exclusive" },
      { label: "更新至48+9集", variant: "update" },
    ],
    description: "全职爸爸重返职场，面对家庭与事业的双重挑战，他们能否找到平衡？本季更多真实故事，更多感人瞬间。",
    playHref: "/watch/e1",
    followHref: "/video/v200",
    thumbnails: [
      {
        id: "ht1",
        title: "百炼成钢",
        coverUrl: LANDSCAPE,
        href: "/video/v201",
        badge: "VIP",
      },
      {
        id: "ht2",
        title: "种地吧",
        coverUrl: LANDSCAPE,
        href: "/video/v202",
      },
      {
        id: "ht3",
        title: "喜临门",
        coverUrl: LANDSCAPE,
        href: "/video/v203",
      },
      {
        id: "ht4",
        title: "开心麻花",
        coverUrl: LANDSCAPE,
        href: "/video/v204",
        badge: "VIP",
      },
    ],
  },
  /** 横幅轮播数据 — 5 张轮播图 */
  banners: [
    {
      id: "b1",
      title: "星辰大海",
      description: "年度科幻巨制，带你探索宇宙的无限可能",
      imageUrl: BANNER,
      href: "/video/v1",
    },
    {
      id: "b2",
      title: "古剑奇谭传",
      description: "仙侠世界再起风云，一剑破苍穹",
      imageUrl: BANNER,
      href: "/video/v2",
    },
    {
      id: "b3",
      title: "都市夜话",
      description: "繁华都市背后的温暖故事",
      imageUrl: BANNER,
      href: "/video/v3",
    },
    {
      id: "b4",
      title: "极限挑战",
      description: "真人秀综艺全新一季，燃爆全场",
      imageUrl: BANNER,
      href: "/video/v4",
    },
    {
      id: "b5",
      title: "美食中国",
      description: "从南到北，品味中华美食文化",
      imageUrl: BANNER,
      href: "/video/v5",
    },
  ],

  /** 内容分区 — 模拟优酷首页的各个横向内容行 */
  sections: [
    {
      id: "s1",
      title: "收藏！热门限免纪录片",
      slug: "free-documentary",
      layout: "row",
      items: Array.from({ length: 12 }, (_, i) => ({
        id: `d${i + 1}`,
        title: ["地球脉动", "蓝色星球", "人类宇宙", "文明之旅", "舌尖上的中国", "航拍中国"][i % 6],
        coverUrl: LANDSCAPE,
        href: `/video/v${i + 10}`,
        subtitle: `纪·${i + 1}期全`,
        badge: "限免" as const,
        category: "纪录片",
      })),
    },
    {
      id: "s2",
      title: "音乐综艺火爆嗨翻全场",
      slug: "music-variety",
      layout: "row",
      items: Array.from({ length: 12 }, (_, i) => ({
        id: `m${i + 1}`,
        title: ["声生不息", "天赐的声音", "中国好声音", "乐队的夏天", "时光音乐会", "我们的歌"][i % 6],
        coverUrl: POSTER,
        href: `/video/v${i + 30}`,
        subtitle: `综·更新至${i + 1}期`,
        badge: (["VIP", "独播", "首播"] as const)[i % 3],
        score: Math.round((7.5 + Math.random() * 2) * 10) / 10,
      })),
    },
    {
      id: "s3",
      title: "开动！打开中国美食图鉴",
      slug: "food-show",
      layout: "row",
      items: Array.from({ length: 12 }, (_, i) => ({
        id: `f${i + 1}`,
        title: ["寻味顺德", "老广的味道", "川味", "新疆味道", "风味人间", "人生一串"][i % 6],
        coverUrl: POSTER,
        href: `/video/v${i + 50}`,
        subtitle: `美·${i + 3}期全`,
        badge: (["VIP", "热播"] as const)[i % 2],
        updateText: `更新至${i + 5}集`,
      })),
    },
    {
      id: "s4",
      title: "热播电视剧精选",
      slug: "hot-drama",
      layout: "grid",
      items: Array.from({ length: 12 }, (_, i) => ({
        id: `h${i + 1}`,
        title: ["长安十二时辰", "庆余年", "琅琊榜", "甄嬛传", "知否知否", "三体"][i % 6],
        coverUrl: POSTER,
        href: `/video/v${i + 70}`,
        subtitle: `共${(i + 3) * 10}集`,
        badge: (["VIP", "独播", "热播"] as const)[i % 3],
        score: Math.round((8.0 + Math.random() * 1.5) * 10) / 10,
        updateText: i < 3 ? "有更新" : undefined,
      })),
    },
    {
      id: "s5",
      title: "动漫热播排行榜",
      slug: "anime-ranking",
      layout: "rank",
      items: Array.from({ length: 10 }, (_, i) => ({
        id: `a${i + 1}`,
        title: ["鬼灭之刃", "咒术回战", "海贼王", "进击的巨人", "间谍过家家", "葬送的芙莉莲", "我推的孩子", "迷宫饭", "芙莉莲", "不死不幸"][i],
        coverUrl: LANDSCAPE,
        href: `/video/v${i + 90}`,
        subtitle: `更新至${(i + 1) * 12}话`,
        badge: (["独播", "VIP", "热播"] as const)[i % 3],
        score: Math.round((9.5 - i * 0.2) * 10) / 10,
      })),
    },
    {
      id: "s6",
      title: "最新电影大片",
      slug: "new-movies",
      layout: "row",
      items: Array.from({ length: 12 }, (_, i) => ({
        id: `mv${i + 1}`,
        title: ["流浪地球3", "封神第二部", "哪吒之魔童闹海", "长津湖", "战狼3", "你好李焕英"][i % 6],
        coverUrl: LANDSCAPE,
        href: `/video/v${i + 110}`,
        subtitle: `${(i + 1) * 0.5 + 7}分`,
        badge: (["首播", "VIP", "热播"] as const)[i % 3],
        score: Math.round((7.0 + Math.random() * 2.5) * 10) / 10,
        category: "电影",
      })),
    },
  ],

  /** 排行榜 — 首页右侧热门排行 */
  rankings: Array.from({ length: 10 }, (_, i) => ({
    id: `r${i + 1}`,
    title: ["甄嬛传", "狂飙", "庆余年", "三体", "漫长的季节", "武林外传", "大明王朝1566", "琅琊榜", "知否知否", "瑯琊榜之风起长林"][i],
    coverUrl: POSTER,
    href: `/video/v${i + 140}`,
    subtitle: `${(i + 1) * 0.3 + 8.5}分`,
    score: Math.round((8.5 + (10 - i) * 0.1) * 10) / 10,
  })),

  /** 猜你在追 — 用户上次观看的进度，10 项保证溢出一次向右滚动 */
  continueWatching: Array.from({ length: 10 }, (_, i) => ({
    id: `cw${i + 1}`,
    title: [
      "庆余年", "狂飙", "三体", "漫长的季节", "甄嬛传",
      "长安十二时辰", "周生如故", "黑夜告白", "这是我的岛", "乔家儿女",
    ][i],
    coverUrl: POSTER,
    href: `/watch/e${i + 1}`,
    subtitle: `看到第${(i + 1) * 5}集`,
    badge: (["VIP", "独播", "热播"] as const)[i % 3],
    updateText: `剩余${(10 - i) * 8}分钟`,
  })),
}
