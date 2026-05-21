import { NextRequest, NextResponse } from "next/server"

/**
 * GET /api/danmakuv3?id=xxx
 * DPlayer 弹幕读取接口 — DPlayer 1.27.1 将 api 选项作为地址前缀，
 * 追加 "v3/?id=" 构造真实 URL，因此路由路径为 /api/danmakuv3。
 * 返回空弹幕列表（模拟数据由 dp.danmaku.draw() 预加载）。
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  void searchParams

  return NextResponse.json({ code: 0, data: [] })
}

/**
 * POST /api/danmakuv3
 * DPlayer 弹幕发送接口，不存储，直接返回成功
 */
export async function POST(request: NextRequest) {
  void request

  return NextResponse.json({ code: 0 })
}
