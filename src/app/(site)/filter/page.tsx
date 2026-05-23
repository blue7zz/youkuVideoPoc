import { Suspense } from "react"
import { parseFilterQuery } from "@/features/filter/lib/filter-params"
import { getFilterVideos } from "@/features/filter/api/get-filter-videos"
import { FilterPageContent } from "@/features/filter/components/filter-page-content"
import FilterPageLoading from "./loading"

type FilterPageProps = {
  searchParams: Promise<{ filter?: string }>
}

export default async function FilterPage({ searchParams }: FilterPageProps) {
  const params = await searchParams
  const filters = parseFilterQuery(params.filter ?? null)
  const initialData = await getFilterVideos(filters)

  return (
    <Suspense fallback={<FilterPageLoading />}>
      <FilterPageContent initialData={initialData} />
    </Suspense>
  )
}
