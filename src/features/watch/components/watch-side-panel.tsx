"use client"

import { useState } from "react"
import { WatchTabs } from "./watch-tabs"
import { VideoInfoPanel } from "./video-info-panel"
import { ActionButtons } from "./action-buttons"
import { VipPromoCard } from "./vip-promo-card"
import { EpisodesGrid } from "./episodes-grid"
import { DiscussionPanel } from "./discussion-panel"
import { RelatedVideos } from "./related-videos"
import type { WatchDetail, EpisodeItem, DiscussionItem } from "@/features/watch/types"

type WatchSidePanelProps = {
  detail: WatchDetail
  episodes: EpisodeItem[]
  discussions: DiscussionItem[]
}

export function WatchSidePanel({ detail, episodes, discussions }: WatchSidePanelProps) {
  const [activeTab, setActiveTab] = useState<"video" | "discussion">("video")

  return (
    <div className="flex flex-col gap-4">
      <WatchTabs activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === "video" ? (
        <>
          <VideoInfoPanel detail={detail} />
          <ActionButtons />
          <VipPromoCard />
          <EpisodesGrid episodes={episodes} />
          <RelatedVideos />
        </>
      ) : (
        <DiscussionPanel discussions={discussions} />
      )}
    </div>
  )
}
