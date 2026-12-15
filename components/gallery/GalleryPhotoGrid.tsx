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

const BENTO_SLOTS = [
  "lg:col-start-1 lg:row-start-1 lg:row-span-2",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-3 lg:row-start-1 lg:row-span-2",
  "lg:col-start-4 lg:row-start-1",
  "lg:col-start-4 lg:row-start-2",
  "lg:col-start-5 lg:row-start-1",
  "lg:col-start-5 lg:row-start-2",
] as const;

/**
 * 5-column Bento Mosaic photo grid (repeating 8-card architectural blocks on lg+)
 * with top-right expand icon.
 */
export function GalleryPhotoGrid({ photos, onSelectPhoto }: GalleryPhotoGridProps) {
  const featuredBase = photos.filter((p) => p.src.startsWith("/images/gallery/"));
  const rest = photos.filter((p) => !p.src.startsWith("/images/gallery/"));

  // Pad a 5-card featured group with the next photo so the 3-column top grid forms a clean 3x2 rectangle
  const featured =
    featuredBase.length === 5 && rest.length > 0
      ? [...featuredBase, rest[0]!]
      : featuredBase;
  const mosaicPhotos =
    featuredBase.length === 5 && rest.length > 0 ? rest.slice(1) : rest;

  const blocks: GalleryGridPhoto[][] = [];
  for (let i = 0; i < mosaicPhotos.length; i += 8) {
    blocks.push(mosaicPhotos.slice(i, i + 8));
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {featured.length > 0 && (
        <div
          className={`grid w-full grid-cols-1 gap-2.5 xs:gap-3 sm:grid-cols-2 sm:gap-3 md:gap-3.5 lg:gap-4 ${
            featured.length === 8 || featured.length === 4
              ? "md:grid-cols-3 lg:grid-cols-4"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {featured.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(photo)}
              aria-label={`View ${photo.title}`}
              className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-brand-line/40 bg-neutral-900 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized={photo.src.includes("&") || photo.src.includes("%26") || photo.src.includes(" ")}
                sizes={
                  featured.length === 8 || featured.length === 4
                    ? "(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                    : "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                }
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 flex size-7 sm:size-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-all duration-200 group-hover:scale-110 group-hover:bg-brand-primary"
              >
                <Maximize2 className="size-3.5 sm:size-4" />
              </span>
            </button>
          ))}
        </div>
      )}

      {blocks.map((block, blockIdx) => (
        <div
          key={`bento-block-${block[0]?.id ?? blockIdx}`}
          className="grid grid-cols-1 gap-2.5 xs:gap-3 sm:grid-cols-2 sm:gap-3 md:gap-3.5 lg:grid-cols-[1.05fr_1fr_1.45fr_1fr_1fr] lg:grid-rows-2 md:h-[260px] lg:h-[340px] xl:h-[390px]"
        >
          {block.map((photo, slotIdx) => {
            const slotClass = BENTO_SLOTS[slotIdx] ?? "";

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => onSelectPhoto(photo)}
                aria-label={`View ${photo.title}`}
                className={`group relative aspect-[4/3] lg:aspect-auto lg:h-full w-full cursor-pointer overflow-hidden rounded-2xl bg-neutral-900 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${slotClass}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  unoptimized={photo.src.includes("&") || photo.src.includes("%26") || photo.src.includes(" ")}
                  sizes={
                    slotIdx === 3
                      ? "(min-width: 1024px) 28vw, (min-width: 640px) 48vw, 100vw"
                      : "(min-width: 1024px) 18vw, (min-width: 640px) 48vw, 100vw"
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Top-right expand icon */}
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 flex size-7 sm:size-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-all duration-200 group-hover:scale-110 group-hover:bg-brand-primary"
                >
                  <Maximize2 className="size-3.5 sm:size-4" />
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
