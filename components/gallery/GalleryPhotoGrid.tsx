"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";

export interface GalleryGridPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

interface GalleryPhotoGridProps {
  photos: readonly GalleryGridPhoto[];
  onSelectPhoto: (photo: GalleryGridPhoto) => void;
}

/**
 * Clean 5-column responsive rounded photo card grid with top-right expand icon
 * and bottom-left title overlay on a dark gradient scrim.
 */
export function GalleryPhotoGrid({ photos, onSelectPhoto }: GalleryPhotoGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {photos.map((photo) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => onSelectPhoto(photo)}
          aria-label={`View ${photo.title}`}
          className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            unoptimized
            sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, (min-width: 640px) 48vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          <span
            aria-hidden="true"
            className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-xs transition-all duration-200 group-hover:scale-110 group-hover:bg-brand-primary"
          >
            <Maximize2 className="size-4" />
          </span>
        </button>
      ))}
    </div>
  );
}
