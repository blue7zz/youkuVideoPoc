"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import {
  FILTER_DIMENSION_ROWS,
  FILTER_TYPE_ROW,
} from "@/features/filter/config/filter-options"
import {
  SEARCH_ITEM_MIN,
  type FilterParamKey,
  type FilterState,
} from "@/features/filter/types"

type FilterTagPanelProps = {
  state: FilterState
  onTypeChange: (value: string) => void
  onDimensionChange: (key: FilterParamKey, value: string) => void
  observerRef?: React.RefObject<HTMLDivElement | null>
}

function FilterTag({
  selected,
  label,
  isDimensionLabel,
  onClick,
}: {
  selected: boolean
  label: string
  isDimensionLabel?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-8 shrink-0 items-center px-3 text-sm text-[#ccc] transition-colors hover:text-white",
        isDimensionLabel && "cursor-default opacity-50 hover:text-[#ccc]",
        selected &&
          !isDimensionLabel &&
          "rounded border border-white/15 bg-white/12 font-medium text-[#eaeaea]",
      )}
      disabled={isDimensionLabel}
    >
      {label}
    </button>
  )
}

export function FilterTagPanel({
  state,
  onTypeChange,
  onDimensionChange,
  observerRef,
}: FilterTagPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const totalRows = FILTER_DIMENSION_ROWS.length
  const visibleSubCount = isExpanded
    ? totalRows
    : Math.min(SEARCH_ITEM_MIN - 1, totalRows)
  const showExpandBtn = 1 + FILTER_DIMENSION_ROWS.length > SEARCH_ITEM_MIN

  return (
    <div ref={observerRef} className="overflow-hidden rounded-md pt-6 text-sm">
      <div className="flex flex-wrap items-start">
        <span className="mr-0 inline-flex h-8 shrink-0 items-center px-3 text-[#ccc] opacity-50">
          {FILTER_TYPE_ROW.label}
        </span>
        <div className="flex flex-wrap items-start">
          {FILTER_TYPE_ROW.options.map((opt) => (
            <FilterTag
              key={opt.value}
              label={opt.title}
              selected={state.type === opt.value}
              onClick={() => onTypeChange(opt.value)}
            />
          ))}
        </div>
      </div>

      {FILTER_DIMENSION_ROWS.map((row, rowIndex) => {
        const label = row[0]
        const options = row.slice(1)
        const hidden = rowIndex >= visibleSubCount

        return (
          <div
            key={label.filterType}
            className={cn("mt-0 flex flex-wrap items-start", hidden && "hidden")}
          >
            <FilterTag
              label={label.title}
              selected={false}
              isDimensionLabel
              onClick={() => {}}
            />
            <div className="flex flex-wrap items-start">
              {options.map((opt) => (
                <FilterTag
                  key={`${opt.filterType}-${opt.value || "all"}`}
                  label={opt.title}
                  selected={(state[opt.filterType] ?? "") === opt.value}
                  onClick={() => onDimensionChange(opt.filterType, opt.value)}
                />
              ))}
            </div>
          </div>
        )
      })}

      {showExpandBtn ? (
        <button
          type="button"
          onClick={() => setIsExpanded((v) => !v)}
          className="mt-1 flex h-6 w-full items-center justify-center gap-1 text-sm text-[#ccc] transition-colors hover:text-white"
        >
          <span>{isExpanded ? "收起" : "展开"}</span>
          {isExpanded ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )}
        </button>
      ) : null}
    </div>
  )
}
