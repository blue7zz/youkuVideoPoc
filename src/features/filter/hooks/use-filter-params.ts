"use client"

import { useCallback, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  parseFilterQuery,
  serializeFilterState,
} from "@/features/filter/lib/filter-params"
import type { FilterParamKey, FilterState } from "@/features/filter/types"

export function useFilterParams() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const filterRaw = searchParams.get("filter")
  const state = useMemo(() => parseFilterQuery(filterRaw), [filterRaw])
  const setFilterState = useCallback(
    (next: FilterState) => {
      const serialized = serializeFilterState(next)
      const params = new URLSearchParams(searchParams.toString())
      params.set("filter", serialized)
      router.replace(`/filter?${params.toString()}`, { scroll: false })
    },
    [router, searchParams],
  )

  const setFilterValue = useCallback(
    (key: FilterParamKey, value: string) => {
      setFilterState({ ...state, [key]: value })
    },
    [setFilterState, state],
  )

  return {
    state,
    filterQuery: filterRaw ?? serializeFilterState(state),
    setFilterState,
    setFilterValue,
  }
}
