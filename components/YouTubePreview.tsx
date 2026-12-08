"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";

interface YouTubePreviewProps {
  videoId: string;
  previewUrl: string;
  title?: string;
}

export function YouTubePreview({
  videoId,
  previewUrl,
  title = "Metro Private Cinema Video Preview",
}: YouTubePreviewProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black ring-1 ring-white/15 shadow-drawer">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&iv_load_policy=3`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group relative block h-full w-full cursor-pointer text-left"
        >
          <img
            src={previewUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/15"
          />
          <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cinema-accent text-white shadow-lg transition-transform duration-150 group-hover:scale-110 group-active:scale-95">
            <Play className="ml-1 size-7 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}
