"use client";

import Image from "next/image";
import { Expand } from "lucide-react";

export interface DiamondMosaicPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

interface DiamondSlot {
  colStart: string;
  rowStart: string;
  colSpan?: string;
  rowSpan?: string;
  sizes: string;
}

/**
 * 15-tile 5x5 rotated-grid cluster ordered from core outward so any photo count
 * (from a small project album to a full gallery) forms a balanced diamond mosaic.
 */
const DIAMOND_CLUSTER_SLOTS: readonly DiamondSlot[] = [
  { colStart: "col-start-2", rowStart: "row-start-3", colSpan: "col-span-2", rowSpan: "row-span-2", sizes: "(min-width: 768px) 280px, 42vw" },
  { colStart: "col-start-3", rowStart: "row-start-2", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-2", rowStart: "row-start-2", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-4", rowStart: "row-start-2", rowSpan: "row-span-2", sizes: "(min-width: 768px) 210px, 30vw" },
  { colStart: "col-start-4", rowStart: "row-start-4", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-1", rowStart: "row-start-3", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-2", rowStart: "row-start-1", colSpan: "col-span-2", sizes: "(min-width: 768px) 210px, 30vw" },
  { colStart: "col-start-1", rowStart: "row-start-2", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-5", rowStart: "row-start-3", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-3", rowStart: "row-start-5", colSpan: "col-span-2", sizes: "(min-width: 768px) 210px, 30vw" },
  { colStart: "col-start-2", rowStart: "row-start-5", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-1", rowStart: "row-start-1", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-4", rowStart: "row-start-1", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-5", rowStart: "row-start-2", sizes: "(min-width: 768px) 150px, 22vw" },
  { colStart: "col-start-5", rowStart: "row-start-4", sizes: "(min-width: 768px) 150px, 22vw" },
];

interface DiamondMosaicGridProps {
  photos: readonly DiamondMosaicPhoto[];
  onSelectPhoto: (photo: DiamondMosaicPhoto) => void;
}

/**
 * 45-degree rotated diamond mosaic photo collage.
 * Each tile sits on a 5x5 rotated grid and counter-rotates its image -45deg
 * so photographs remain upright inside crisp diamond frames.
 */
export function DiamondMosaicGrid({ photos, onSelectPhoto }: DiamondMosaicGridProps) {
  const clusters: DiamondMosaicPhoto[][] = [];
  for (let i = 0; i < photos.length; i += DIAMOND_CLUSTER_SLOTS.length) {
    clusters.push(photos.slice(i, i + DIAMOND_CLUSTER_SLOTS.length));
  }

  return (
    <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
      {clusters.map((cluster, clusterIdx) => (
        <div
          key={`diamond-cluster-${clusterIdx}`}
          className="relative mx-auto flex w-full items-center justify-center overflow-hidden rounded-[2rem] bg-[#2c2f2d] px-4 py-14 shadow-card sm:px-8 sm:py-20 lg:last:odd:col-span-2 lg:last:odd:max-w-[780px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(54,148,18,0.12),transparent_68%)]"
          />

          <div className="relative grid aspect-square w-[70%] max-w-[500px] rotate-45 grid-cols-5 grid-rows-5 gap-1.5 sm:gap-2.5">
            {cluster.map((photo, idx) => {
              const slot = DIAMOND_CLUSTER_SLOTS[idx];
              if (!slot) return null;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onSelectPhoto(photo)}
                  aria-label={`View ${photo.title}`}
                  className={`group relative cursor-pointer overflow-hidden bg-neutral-900 shadow-lg ring-1 ring-white/10 transition-all duration-300 hover:z-20 hover:ring-2 hover:ring-emerald-400 focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${slot.colStart} ${slot.rowStart} ${slot.colSpan ?? ""} ${slot.rowSpan ?? ""}`}
                >
                  <span className="absolute inset-0 block -rotate-45 scale-[1.46] transition-transform duration-500 ease-out group-hover:scale-[1.54]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={slot.sizes}
                      className="object-cover"
                    />
                  </span>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <span className="flex size-8 -rotate-45 items-center justify-center rounded-full bg-white/90 text-brand-dark shadow-md sm:size-10">
                      <Expand className="size-3.5 sm:size-4" />
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
