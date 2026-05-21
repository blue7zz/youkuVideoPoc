import type { DiscussionItem, EpisodeItem, WatchActor, WatchDetail, WatchPageData } from "@/features/watch/types"
import type { VideoCardItem } from "@/features/home/types"

const POSTER = "/images/poster-placeholder.svg"

/** ============================================================
 *  播放页 Mock 数据
 *  ============================================================ */

export const mockWatchPageData: WatchPageData = {
  video: {
    id: "v200",
    title: "我们的爸爸 2",
    description: "浙江卫视观察类真人秀，以「爸气回归」为主题，探讨育儿责任、亲子沟通与家庭关系相关议题。",
    coverUrl: POSTER,
  },
  currentEpisode: {
    id: "ep1",
    title: "第1话 长寿预见师傅之死，小师妹入门体检",
    episodeNo: 1,
    duration: 10,
    playUrl: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4",
    playType: "mp4",
  },
  episodes: Array.from({ length: 48 }, (_, i) => ({
    id: `ep${i + 1}`,
    title: `第${i + 1}话${i === 0 ? " 长寿预见师傅之死，小师妹入门体检" : ""}`,
    episodeNo: i + 1,
    duration: 10,
    playUrl: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_1MB.mp4",
    playType: "mp4" as const,
  })),
  relatedVideos: Array.from({ length: 12 }, (_, i) => ({
    id: `rv${i + 1}`,
    title: ["庆余年", "狂飙", "三体", "漫长的季节", "甄嬛传", "鬼灭之刃"][i % 6],
    coverUrl: POSTER,
    href: `/watch/ep${i + 1}`,
    subtitle: `${i + 1}.5万播放`,
    badge: (["VIP", "独播", "热播"] as const)[i % 3],
  })),
  progress: {
    seconds: 0,
    duration: 10,
  },
}

export const mockWatchDetail: WatchDetail = {
  title: "雨霖铃",
  heat: 8508,
  rankLabel: "电视剧热度榜·TOP1",
  genres: ["男性传奇", "热血武侠"],
  cast: "杨洋 章若楠 方逸伦 张予曦",
  synopsis: "杨洋 章若楠 方逸伦 张予曦 | 展昭与霍玲珑、白玉堂联手追查襄阳王罪证，对抗正邪势力，揭开朝野和江湖的阴谋。",
  totalEpisodes: 37,
}

export const mockWatchActors: WatchActor[] = [
  { name: "杨洋", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI9xY2ZXObpb3kAHIwDqU6bp_jWMzD_UoIVBpTVskNUNgsZDbDN1Lbe01NmBxQbolx0GU0WwVPLEUulOptmqX1VYckyY0PEZEtBTwfVYalKkbhX4whv3zTjdpxg73k5jSMG1Cdsvx9Ta0BhpOpdMtfgUar2l-OIhp2ZCwoWvgpwXHLSej3U_e7gghw_Rp9NNmqLVfKZQEQnEpTePOJJfWp1qYBdLXeuBI7gtn8Ap2cHhOYRAsD0nHEEYDa6cK3azaHDZLv8rEMt60" },
  { name: "章若楠", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKacJymg69IdNogJn9_54kXS29Sk_sUtkuypIvyaVRBywuQrh9vWg6S-2NonAFFryUNugl3UBzvnYpiv7OvVGUWQGio3wssm1OI3nFSw8Jyo_WwXb5er38oFXKU0zQBIyj2Cqo39ZlvusxQfvgR0AYg8t3jvzKtpsDVbN_z1uj2tnvZsXThVgIAPjBFvi1ux7vv61Nkn1Aoq1KshELXRWzlPbMPpxC-f1tsZVWO3OmuIABMQCYYmeMUHZD-mkOPsszoU7TjJ06gG8" },
  { name: "方逸伦", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH-SwstWfT4HECWL-bj1NU7Zk2dWfuWaiKxMc6-n0HLGSCvNmQNyVHSn6zPEAZk1fj2RrMHUDeR9ZARPKlRPKjLb15JaGEkru7i9GnnUPIpYKLR_LAg8KJekK8SOQWu2JCAuannchXY5VdNn3GpgBOezRMSmhlPpHrc_JOVGEKdUY5QoK1v3owCUK9BsP837Nav7Hp8_5Qnd9Ec0nnMYlG2mNguOe75-4rvLIgP4fUkuAy2ZWzaM5p0m9TrHyoYDp2KvyxS1sPbHY" },
  { name: "张予曦", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGgLC8WoXEoAilZTBikE_IgUgfnsJhuRs9RNYjOBzWvSYyw7iHNc39RRels_buvPdbk2VqDxAHq8wos3LOyXJHHHRHZGT3pMtfUa_6NSAivza8sIzoA1pY3Smbr9x_TugZk2BX_jSXyQ-vyoriA3lPpnJ7spAXZcqzMI2auAO5wj4wcEsD118wXnmt0982OeVGrRw_O5KcoXa3hAVvghLSsHOYv9UrwKtOmMWWh4E2iDyqDRHpuH6KpXnp_PzuUAHXRGrq6kkMf3E" },
  { name: "岳旸", avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLsgH7ntsscltqEsfTCzwgSF-fiDbFLh6_J9YY0Pq_3ajnsOT4b0fuhfsU8Zr7KDTQErV78c7sW6OcN-bwOTjgij1vqUaPoFkVPcBjI8f2uj7MXEMp0G_8UA6Bsq8nT6mAGwN7yCHsfdJkhwfFPQwxP6KXeERZ-mNK8T8BbK33qM1NqTFBrS9_ibYvfhI9hWmgFGoeDV7fTiF0fZsyYoItFYq2YxMP45pOBdChxATCoCwzUEzBAH69iDqnLsY_0Pr1rftF3VgksaU" },
]

export const mockEpisodes: EpisodeItem[] = Array.from({ length: 18 }, (_, i) => ({
  episodeNo: i + 1,
  badge: i === 0 ? undefined : i < 5 ? "VIP" : i < 7 ? "限免" : "VIP",
  isCurrent: i === 0,
}))

export const mockDiscussions: DiscussionItem[] = [
  {
    id: "d1",
    authorName: "杨不喜-",
    authorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKacJymg69IdNogJn9_54kXS29Sk_sUtkuypIvyaVRBywuQrh9vWg6S-2NonAFFryUNugl3UBzvnYpiv7OvVGUWQGio3wssm1OI3nFSw8Jyo_WwXb5er38oFXKU0zQBIyj2Cqo39ZlvusxQfvgR0AYg8t3jvzKtpsDVbN_z1uj2tnvZsXThVgIAPjBFvi1ux7vv61Nkn1Aoq1KshELXRWzlPbMPpxC-f1tsZVWO3OmuIABMQCYYmeMUHZD-mkOPsszoU7TjJ06gG8",
    vipLevel: 5,
    content: "糖死我了",
    likeCount: 2,
    replyCount: 1,
    timestamp: "02-20",
    location: "安徽",
  },
  {
    id: "d2",
    authorName: "画中仙",
    authorAvatar: "",
    content: "这一集质感真的绝了，大片即视感！",
    likeCount: 124,
    replyCount: 0,
    timestamp: "02-21",
    location: "广东",
  },
]

export const mockRecommendations: VideoCardItem[] = [
  { id: "r1", title: "凡人修仙传", coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvFXV2GkfWXu-KId5vem1O56wtoWaLCGIgfoCh6ye5XK8irwRgHdGIhJsXe7EQmeATK85mCZso5mD8UF3zAl5-85IjNJZ8UAJbbM5uxDw6ZXEwR6feTVw9MGjIpIq9-avgTuTBPksSJjA4Bi-cCpNMvDXYpx4nYNuLQabwn0vHkqJlHCG1lfK1vxBVu1-8wzBiex0TqCZCimSVTAvOD1vCqk-ENlxcfc6a_8vrE4E0crsKgYJMIRdeXXy6Vq8L44VPkjURO6RwG-Y", href: "/watch/ep1", score: 7.5, updateText: "30集全" },
  { id: "r2", title: "天涯追缉令", coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNBTeoaY5bl03EvshWECuz7QKuCrxjA2k_3n5mOXkjC5a8GlsHwcP8ehtHgOl-jBk_5N3mEjHt_yRjdpuPGETQcN3f2Tq7ccVeoOfyPWVpFOzZblAQ4ho-8WPjfyH3g-i-w2jjfFz2x0djJVRBElN8nyqyHSz5DKpg82fM5ESTzbiWxJ6MAKFMJvDH9oUs4wpYoXu-A44yC8-bTQZXmgFkpZk_VJpf8lDv3SUZnXp8fNGrdCRnTjsADCnAz8JC4CfFnaWNuAeDiWE", href: "/watch/ep2", badge: "独播", score: 7.0, updateText: "30集全" },
  { id: "r3", title: "长剑相思", coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlJIfc5aNhuLmV3NAgOxT1mv7frs5i2cl3dpXA5FFkasu5BnbJ31jmdviVv77hBx8SyhhtiSwIP8CUEZSKOwr2gJTAf1CgqayR15KaS7gcCcngAK0ZNzByD43AvcXOlk7cyvmIFFgWDKfa_QgqlVo3okd7fPI7gBcVLDFY-OvKxAP8fHkNVuFXfriLxkXbxUh101fgpdvj2luvRpXaPle1SRfksDeTB2ERA6n740UPuhFZgmzLj84FjziynKPklRJLmK5K855LbLQ", href: "/watch/ep3", badge: "独播", updateText: "35集全" },
  { id: "r4", title: "清平乐", coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxpOt3BGLslfUVIpfpDB98cGfl5iao3hTlnMblT1bQ889xem8HszG4TPyWMVy7iLNTQ9pFBSthDdT7k6wUgM5y62sURBLq6djdy-NgECcgfoq--L20Ubald8mubytr11ZXbUO76QyskgkS6MS8SiIl-dVCLD_xM9LN7lXyxsPBIaoxrWX2hDBy3_o9P129yDqcMm3-Dx0ETsuVmGG5rAIckn-zNtJbYN-RS_Jpo2NWAbDsm6_9DeLfh5CxvGpC-lL0cXZ-RUE6cVk", href: "/watch/ep4", badge: "VIP", updateText: "69集全" },
  { id: "r5", title: "迟迟春欲晚", coverUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyRnL7oyohSwHPiaVKUEtvehiXylq2MtRca4xo3DEBFLOaQtV8qsOlxQrCmNx0c9BYgag42_OmWhvYEnUGEGhULqHlzDdbf8p6K_BLLu06tm4eveW-Qq6B-bQFCOzUzYB2zKKmhkNWy_dAVpeiXBuC_eqhIxiO-bLG7Tz5VUWT7rPdnzwSK80IW7KbrkjsNDfijy63Fh2ye94KyYCEYhCyHeWqYERlAF_blCnmneTkwz1S5vf3ErxTtPthROBjZnKrzT7sEkWqHEE", href: "/watch/ep5", badge: "首播", updateText: "16集全" },
  { id: "r6", title: "少年歌行之天下无双", coverUrl: "https://lh3.googleusercontent.com/aida/ADBb0uiu9xun0n8b6VorNN2havEPCGZ6M4Et8olZfm2IeXVAmUFSyr3nJ88FI7eyq-71iXDGXaM6-TBAaEeunaISlLLDxppDilacRhRDHYjTU2HuMCDi8waDsr06w15DJSFA-iCvxCoKIxxvxtITcEtutETYqnfbm-PKuHNCHo8442Uc9-ZAnxOkZOTtBDETa7o6bR1Npucsm0IgJob7DvHw2zS1SMrTyvwufva-kt_IAxowRWjgAKRulMUQX8Y", href: "/watch/ep6", badge: "独播", updateText: "24集全" },
  { id: "r7", title: "苍月无烬", coverUrl: "https://lh3.googleusercontent.com/aida/ADBb0uhEH7YzM_klIyo3Evkc0eSX1Ycdt1WyPJOorGLPP56KjZQQQlx5TWuaeZ6GDHcy58F9Neu_ow01zjAuLMzPUSbEc0hN3EqGtc0iWF5SFcuLAA71c1i7tW9jxSTX2K8WrEDBQtrylpD9BgbphBSeD9obV3bgXZhkAaur4MtpZ8GjgSdO1__qH8DcxozYfwmMzF5NoqK-EwTQpvTr-bXJ-OclPSxLhe75yWuLW3u3NVoGOyoxxAgCSK89toA", href: "/watch/ep7", badge: "独播", updateText: "30集全" },
  { id: "r8", title: "明飞客栈", coverUrl: "https://lh3.googleusercontent.com/aida/ADBb0uitIUgiOCNug3mfAjIkumhnHXKoT7hwMIIPeTXLv3FyQe03NIrrkl9S2yc1thEuudraDcKzNuA0jk9VTuO2cAzHBkd37c6GoapJfzlA2i-1oxkcE2pzOcwHA0PWL0s0gdNbZuLeyPhqdHMbOB55rwAdpm7rP9_EIfYusCisqsN6x2YUaGYzlut4mIomQVmk8kxQyNfTp6LsZw2qia0bruyNUMz5WdAjydZqajyx6on-_S2gtx_BTVGmraY", href: "/watch/ep8", updateText: "14集全" },
  { id: "r9", title: "卧底娇娃", coverUrl: "https://lh3.googleusercontent.com/aida/ADBb0ujBfDAKFhmiNK5n_SnCOFG1CR3GCo3G6SmK41TPeaGkKEnaKc7UPL9agEWMKgLAqXf_dMVogLcXFyrAMbOcxC6wPzzLZsjlA0XgEW2eDddTm_1nEBc5RhfA0FIP19tB2Z9LfVwBFWhRX1yEx60vaNW4P3y3_Ti_s-GRANhr3WTcbkveTaE5ovxa_qMZvVHL7rWgVMHTEzT2TguQJ0CC8Ut5G6w-YIjne-_BQHy8d7_iv7wgR-LmNKXOmv8", href: "/watch/ep9", badge: "独播", updateText: "25集全" },
  { id: "r10", title: "廉石传奇", coverUrl: "https://lh3.googleusercontent.com/aida/ADBb0ugQL0JGRTD_bATm1lNseZeO_jL6Xv7XFFRbBmfAu4G4XDOIJfzhtZxv2DuxH5sdKUZmkbKR6Rs395SxYPbHaOORaNMVqLWHaNDpDXIzQSLIY7lt8scVUGw6dI7C1jnxNqtxrp3XVQ1AE6Y2fgccpeRbPP6fIuvfJYpeQFFY4YjSPDt3h6Ww8YT1rVrVZ6c90RT0hmZbN9CjTdD_RtJmFl1q5al34kOKXS9xB3wj1FJ43uBCFK8yhIQaWw", href: "/watch/ep10", updateText: "30集全" },
]

export const mockWatchPageFull = {
  ...mockWatchPageData,
  detail: mockWatchDetail,
  actors: mockWatchActors,
  episodeList: mockEpisodes,
  discussions: mockDiscussions,
  recommendations: mockRecommendations,
}

/** ============================================================
 *  弹幕 Mock 数据池
 *  每条弹幕包含文本、出现时间点（秒）、可选颜色
 *  ============================================================ */
export type DanmakuItem = {
  id: string
  /** 弹幕文本 */
  text: string
  /** 出现时间点（视频播放秒数） */
  time: number
  /** 文字颜色（默认白色） */
  color?: string
}

/** 预设弹幕池：200 条，覆盖 10 秒视频 */
export const mockDanmakuPool: DanmakuItem[] = (() => {
  const texts = [
    "好看好看", "来了来了", "第一！", "前排围观", "这集好看", "打卡打卡",
    "每天一刷", "经典啊", "回忆杀", "笑死我了", "哈哈哈哈", "刚来",
    "666", "绝了", "百看不厌", "二刷报道", "这才是经典", "我哭了",
    "泪目", "永远的神", "YYDS", "每日签到", "冲啊", "加油",
    "爱了爱了", "真不错", "好家伙", "太强了", "前方高能", "高能预警",
    "建议反复观看", "音乐很燃", "配音绝了", "演技炸裂", "代入感很强",
    "已收藏", "推荐大家看", "看了三遍", "细节满满", "国产之光",
    "封神", "nice", "awesome", "great", "amazing", "wow",
    "LOL", "🐮🍺", "太搞笑了", "笑喷了", "有内味了", "名场面",
    "这是人能想出来的?", "我直接跪了", "开幕雷击", "心肺停止",
    "血压上来了", "舒服了", "真香", "上头", "绝绝子", "家人们谁懂啊",
    "绷不住了", "破防了", "我滴妈", "神仙打架", "经费在燃烧",
    "制作组牛逼", "这画质", "配乐封神", "声优太强了", "帧帧壁纸",
    "这就是艺术", "国漫崛起", "有生之年", "爷青回", "DNA动了",
    "双厨狂喜", "确认过眼神", "你可真是个人才", "我赌一包辣条",
    "你币有了", "投币了", "一键三连", "下次一定", "火钳刘明",
    "弹幕护体", "借你吉言", "见封进", "梦开始的地方", "文艺复兴",
    "战术后仰", "公开处刑", "考哥警告", "禁止好耶", "好耶",
    "人类的本质", "禁止套娃", "禁止禁止套娃", "梅开二度", "梅开三度",
    "孔明: 我从未见过如此厚颜无耻之人", "俺也一样", "接着奏乐接着舞",
    "我全都要", "真男人从不回头看爆炸", "我起了，一枪秒了",
    "汝听，人言否", "城会玩", "吓得我赶紧吃了口瓜", "要素过多",
    "这波啊，这波是经典", "建议改成", "但是你没有", "做个人吧",
    "真有你的", "不愧是你", "你可真是个小机灵鬼", "妙啊",
    "你们搁这儿套娃呢", "今日首笑", "笑死我对你有什么好处",
    "笑得我满地找头", "我朋友说他想看", "无中生友", "所以爱会消失对吗",
    "你就宠他吧", "这碗狗粮我干了", "冷冷的狗粮在脸上胡乱的拍",
    "柠檬树上柠檬果", "我恰柠檬", "人类的悲欢并不相通",
    "你的文字我喜欢", "你的私信记得关", "熬夜冠军", "修仙党集合",
    "早起的虫儿被鸟吃", "夜猫子们好", "现在是凌晨三点", "天亮了",
    "睡了睡了", "真香定律", "人类的本质是复读机", "禁止好耶",
    "你们不要再打了", "停停，这都能打起来", "典，太典了", "绷",
    "差不多得了", "只能说懂的都懂", "不懂的说了也不懂", "细思极恐",
    "原来如此", "奇怪的知识增加了", "谢谢，有被笑到", "一时间不知道从何吐槽",
    "槽点太多", "要素察觉", "血压飙升", "心肺骤停", "开幕雷击",
    "梦开始的地方", "DNA动了", "爷青回", "文艺复兴", "双厨狂喜",
    "我好了", "我就是为了看这个才活到现在的", "这谁顶得住啊",
    "教练我想学这个", "你行你上", "我上我也行", "那可不一定",
    "但是呢", "其实吧", "有一说一", "讲道理", "老实说",
    "不吹不黑", "客观来说", "主观来说", "个人感觉", "反正我是",
    "不会真有人觉得", "差不多得了", "多少沾点", "我不好说",
    "不好评价", "见仁见智", "这个确实", "确实", "确实（无慈悲）",
  ]

  const colors = [
    "#ffffff", "#ffffff", "#ffffff", "#ffffff", "#ffffff",
    "#00d4aa", "#ffdd57", "#ff6a00", "#66ccff", "#ff99cc",
  ]

  const pool: DanmakuItem[] = []

  for (let i = 0; i < 200; i++) {
    pool.push({
      id: `d${i + 1}`,
      text: texts[i % texts.length],
      time: Math.round((Math.random() * 10) * 100) / 100,
      color: i % 3 === 0 ? colors[Math.floor(Math.random() * colors.length)] : undefined,
    })
  }

  // 确保 0 秒和 10 秒时刻有弹幕（避免空白）
  pool.sort((a, b) => a.time - b.time)
  pool[0].time = 0.1
  pool[pool.length - 1].time = 9.9

  return pool
})()
