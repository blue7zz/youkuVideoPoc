"use client"

import { useState } from "react"
import Image from "next/image"
import { ImageOff } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { Skeleton } from "@/components/ui/skeleton"

type ImageWithFallbackProps = {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  className?: string
  containerClassName?: string
  priority?: boolean
  sizes?: string
}

export function ImageWithFallback({
  src,
  alt,
  width,
  height,
  fill,
  className,
  containerClassName,
  priority,
  sizes,
}: ImageWithFallbackProps) {
  const [loadState, setLoadState] = useState({
    src,
    isLoading: true,
    hasError: false,
  })

  if (src !== loadState.src) {
    setLoadState({ src, isLoading: true, hasError: false })
  }

  const { isLoading, hasError } = loadState

  if (hasError) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-muted",
          containerClassName,
        )}
      >
        <ImageOff className="h-8 w-8 text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className={cn("relative", containerClassName)}>
      {isLoading && (
        <Skeleton
          className={cn(
            "absolute inset-0 z-[1] rounded-[inherit]",
            fill ? "h-full w-full" : "h-full w-full",
          )}
        />
      )}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        fill={fill}
        sizes={sizes}
        className={cn(
          className,
          isLoading && "opacity-0",
          !isLoading && "opacity-100 transition-opacity duration-300",
        )}
        priority={priority}
        onLoad={() =>
          setLoadState((prev) => ({ ...prev, isLoading: false }))
        }
        onError={() =>
          setLoadState((prev) => ({
            ...prev,
            isLoading: false,
            hasError: true,
          }))
        }
      />
    </div>
  )
}
