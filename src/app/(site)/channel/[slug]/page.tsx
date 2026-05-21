import { notFound } from "next/navigation"
import { getChannelPageData } from "@/features/channel/api/get-channel-page-data"
import { VideoGrid } from "@/components/common/video-grid"
import { SectionHeader } from "@/components/common/section-header"

export default async function ChannelPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const data = await getChannelPageData(slug)

  if (!data) {
    notFound()
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8 space-y-8">
      <SectionHeader title={data.channel.name} />
      {data.channel.description && (
        <p className="text-sm text-muted-foreground -mt-4">
          {data.channel.description}
        </p>
      )}
      <VideoGrid items={data.videos} />
    </div>
  )
}
