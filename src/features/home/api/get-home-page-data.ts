/**
 * 首页数据 API 函数
 * 根据环境变量 NEXT_PUBLIC_USE_MOCK 决定返回 Mock 数据还是请求真实 API
 *
 * 遵循 AGENTS.md 规范：所有 API 调用通过专用的 API 函数，不在组件中直接 fetch
 */
import type { HomePageData } from "@/features/home/types"
import { mockHomePageData } from "@/mocks/home"
import { apiRequest } from "@/lib/http/request"

/**
 * 获取首页全部数据（横幅、分区、排行榜、继续观看）
 *
 * @returns HomePageData - 首页所需的全部数据
 */
export async function getHomePageData(): Promise<HomePageData> {
  // Mock 模式：直接返回本地模拟数据，无需启动后端
  if (process.env.NEXT_PUBLIC_USE_MOCK === "true") {
    return mockHomePageData
  }

  // 正式模式：请求真实后端 API
  return apiRequest<HomePageData>("/home")
}
