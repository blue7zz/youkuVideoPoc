const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001"

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true"

export type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  body?: unknown
  headers?: Record<string, string>
  cache?: RequestCache
  next?: NextFetchRequestConfig
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  if (USE_MOCK) {
    throw new Error(
      `Mock mode is enabled. Provide mock data for endpoint: ${endpoint}`,
    )
  }

  const { method = "GET", body, headers, cache, next } = options

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    cache,
    next,
  })

  if (!res.ok) {
    const errorBody = await res.text()
    throw new ApiError(res.status, errorBody)
  }

  return res.json()
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
    this.name = "ApiError"
  }
}
