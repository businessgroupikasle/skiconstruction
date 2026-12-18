"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Folder,
  FolderOpen,
  LayoutGrid,
  MapPin,
  Play,
  Video,
  X,
} from "lucide-react";
import {
  type GalleryItem,
  type GalleryVideo,
} from "@/data/gallery";
import { GalleryPhotoGrid } from "@/components/gallery/GalleryPhotoGrid";
import { projectFolders, type ProjectFolder, type ProjectMediaFile } from "@/data/projectFolders";

type MediaView = "mosaic" | "folders" | "videos";

const DUPLICATE_PHOTO_SRCS = new Set<string>([
  "/projects/folders/ayudhapooja/IMG-20261019-WA0123.jpg",
  "/projects/folders/ganesh-tharani-sk-garden/20251124_115246.jpg",
  "/projects/folders/rs-road-site-kkd/20250620_103523.jpg",
  "/projects/folders/site-no-27-senthor-kkd/20260526_105348.jpg",
  "/projects/folders/sivaperumal-aishwarya-galaxy/20260721_115646.jpg",
]);

const views: readonly { id: MediaView; label: string; icon: LucideIcon }[] = [
  { id: "mosaic", label: "Images", icon: LayoutGrid },
  { id: "videos", label: "Video Gallery", icon: Video },
];

interface GalleryExplorerProps {
  items?: readonly GalleryItem[];
  videos?: readonly GalleryVideo[];
  folders?: readonly ProjectFolder[];
  loosePhotos?: readonly ProjectMediaFile[];
}

function subscribeToHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** Lazily loads video metadata only when the card enters the viewport. */
function LazyVideoThumb({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={inView ? `${src}#t=0.5` : undefined}
      preload={inView ? "metadata" : "none"}
      muted
      playsInline
      className="size-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
    />
  );
}

function formatPhotoDisplayTitle(rawName: string, index: number): string {
  const stem = rawName.replace(/\.[^.]+$/, "").trim();
  if (/^\d+$/.test(stem)) {
    return `Architectural Elevation & Site Photo #${stem}`;
  }
  const waMatch = stem.match(/^IMG-(\d{4})(\d{2})(\d{2})-WA\d+$/i);
  if (waMatch) {
    return `Site Photograph (${waMatch[1]}-${waMatch[2]}-${waMatch[3]})`;
  }
  const dateMatch = stem.match(/^(\d{4})(\d{2})(\d{2})_\d+$/);
  if (dateMatch) {
    return `Site Photograph (${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]})`;
  }
  return stem.replace(/[-_]+/g, " ").trim() || `Project Photo #${index + 1}`;
}

function getCompactPages(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push("ellipsis");

  pages.push(total);
  return pages;
}

export function GalleryExplorer({
  items = [],
  videos = [],
  folders = projectFolders,
  loosePhotos = [],
}: GalleryExplorerProps) {
  const searchParams = useSearchParams();
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => (typeof window !== "undefined" ? window.location.hash : ""),
    () => "",
  );
  const [chosenView, setChosenView] = useState<MediaView | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [videoPage, setVideoPage] = useState(1);

  // Sync with URL parameters or hash
  const urlView = searchParams?.get("view") || searchParams?.get("tab");
  const isVideoFromUrl =
    urlView === "videos" ||
    urlView === "video" ||
    hash.toLowerCase() === "#project-videos" ||
    hash.toLowerCase() === "#video-gallery" ||
    hash.toLowerCase() === "#videos";
  const isFoldersFromUrl =
    urlView === "folders" ||
    hash.toLowerCase() === "#folders" ||
    hash.toLowerCase() === "#project-folders";

  const view: MediaView =
    chosenView ?? (isVideoFromUrl ? "videos" : "mosaic");

  useEffect(() => {
    const handleUrlState = () => {
      const h = window.location.hash.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      const v = params.get("view") || params.get("tab");
      if (
        v === "videos" ||
        v === "video" ||
        h === "#project-videos" ||
        h === "#video-gallery" ||
        h === "#videos"
      ) {
        setChosenView("videos");
      } else if (v === "mosaic" || v === "folders" || h === "#mosaic" || h === "#photo-gallery" || h === "#folders" || h === "#project-folders") {
        setChosenView("mosaic");
      }
    };
    handleUrlState();
    window.addEventListener("hashchange", handleUrlState);
    window.addEventListener("popstate", handleUrlState);
    return () => {
      window.removeEventListener("hashchange", handleUrlState);
      window.removeEventListener("popstate", handleUrlState);
    };
  }, []);

  // Active folder selection state
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);
  const [openSubFolder, setOpenSubFolder] = useState<"photos" | "videos" | null>(null);
  const [visiblePhotosCount, setVisiblePhotosCount] = useState(24);
  const [visibleVideosCount, setVisibleVideosCount] = useState(12);
  const [folderMediaFilter, setFolderMediaFilter] = useState<"all" | "photos" | "videos">("all");

  // Video modal player / photo lightbox state
  const [activeVideoModal, setActiveVideoModal] = useState<{
    src: string;
    title: string;
    poster?: string;
    photoIndex?: number;
  } | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement | null>(null);

  const openMediaModal = (modal: { src: string; title: string; poster?: string; photoIndex?: number }) => {
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setActiveVideoModal(modal);
  };

  const closeMediaModal = () => {
    setActiveVideoModal(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  };

  const activeFolder = useMemo(
    () => folders.find((f) => f.id === activeFolderId),
    [folders, activeFolderId],
  );

  const mosaicPhotos = useMemo(() => {
    const seen = new Set<string>();
    const combined: {
      id: string;
      src: string;
      alt: string;
      title: string;
      subtitle: string;
    }[] = [];

    const hasLiveProjectPaths = folders.some((f) =>
      f.photos.some((p) => p.src.startsWith("/projects/") && !p.src.startsWith("/projects/folders/")),
    );

    for (const item of items) {
      if (!item.image.src.startsWith("/projects/")) continue;
      if (hasLiveProjectPaths && item.image.src.startsWith("/projects/folders/")) continue;
      if (DUPLICATE_PHOTO_SRCS.has(item.image.src) || seen.has(item.image.src)) continue;
      seen.add(item.image.src);
      combined.push({
        id: item.id,
        src: item.image.src,
        alt: item.image.alt,
        title: item.title,
        subtitle: item.category,
      });
    }

    loosePhotos.forEach((photo, idx) => {
      if (DUPLICATE_PHOTO_SRCS.has(photo.src) || seen.has(photo.src)) return;
      seen.add(photo.src);
      const readableTitle = formatPhotoDisplayTitle(photo.name, idx);
      combined.push({
        id: `loose-photo-${idx}-${photo.name}`,
        src: photo.src,
        alt: `SKI Construction — ${readableTitle}`,
        title: readableTitle,
        subtitle: "Project Gallery",
      });
    });

    for (const folder of folders) {
      folder.photos.forEach((photo, idx) => {
        if (DUPLICATE_PHOTO_SRCS.has(photo.src) || seen.has(photo.src)) return;
        seen.add(photo.src);
        combined.push({
          id: `${folder.id}-mosaic-${idx}`,
          src: photo.src,
          alt: `${folder.name} - Site Photo ${idx + 1}`,
          title: `${folder.name} - Photo #${idx + 1}`,
          subtitle: folder.location,
        });
      });
    }

    return combined;
  }, [items, folders, loosePhotos]);

  useEffect(() => {
    if (!activeVideoModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeModalBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMediaModal();
      } else if (e.key === "ArrowLeft" && typeof activeVideoModal.photoIndex === "number" && activeVideoModal.photoIndex > 0) {
        const prev = mosaicPhotos[activeVideoModal.photoIndex - 1];
        if (prev) {
          setActiveVideoModal({
            src: prev.src,
            title: prev.title,
            photoIndex: activeVideoModal.photoIndex - 1,
          });
        }
      } else if (
        e.key === "ArrowRight" &&
        typeof activeVideoModal.photoIndex === "number" &&
        activeVideoModal.photoIndex < mosaicPhotos.length - 1
      ) {
        const next = mosaicPhotos[activeVideoModal.photoIndex + 1];
        if (next) {
          setActiveVideoModal({
            src: next.src,
            title: next.title,
            photoIndex: activeVideoModal.photoIndex + 1,
          });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideoModal, mosaicPhotos]);

  const featuredCount = useMemo(
    () => mosaicPhotos.filter((p) => p.src.startsWith("/images/gallery/")).length,
    [mosaicPhotos],
  );
  const PHOTOS_PER_PAGE = 24;
  const page1Count = featuredCount === 5 ? 22 : featuredCount > 0 ? featuredCount + 16 : PHOTOS_PER_PAGE;
  const remainingCount = Math.max(0, mosaicPhotos.length - page1Count);
  const totalPages = 1 + Math.ceil(remainingCount / PHOTOS_PER_PAGE);
  const safePage = Math.min(currentPage, totalPages);
  const paginatedMosaicPhotos = useMemo(() => {
    if (safePage === 1) {
      return mosaicPhotos.slice(0, page1Count);
    }
    const start = page1Count + (safePage - 2) * PHOTOS_PER_PAGE;
    return mosaicPhotos.slice(start, start + PHOTOS_PER_PAGE);
  }, [mosaicPhotos, safePage, page1Count]);

  const goToPage = (page: number) => {
    const nextPage = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(nextPage);
    if (typeof window !== "undefined") {
      document.getElementById("photo-gallery")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const VIDEOS_PER_PAGE = 24;
  const totalVideoPages = Math.max(1, Math.ceil(videos.length / VIDEOS_PER_PAGE));
  const safeVideoPage = Math.min(videoPage, totalVideoPages);
  const paginatedVideos = useMemo(() => {
    const start = (safeVideoPage - 1) * VIDEOS_PER_PAGE;
    return videos.slice(start, start + VIDEOS_PER_PAGE);
  }, [videos, safeVideoPage]);

  const goToVideoPage = (page: number) => {
    const nextPage = Math.max(1, Math.min(totalVideoPages, page));
    setVideoPage(nextPage);
    if (typeof window !== "undefined") {
      document.getElementById("project-videos")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      {/* ========================================================================= */}
      {/* 1. Main View Navigation Switch (Folders | Photos | Videos)               */}
      {/* ========================================================================= */}
      <nav aria-label="Gallery views" className="flex justify-center">
        <div
          role="group"
          aria-label="Choose gallery view"
          className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-brand-line bg-white p-1.5 shadow-soft"
        >
          {views.map(({ id, label, icon: Icon }) => {
            const active = view === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setChosenView(id);
                  setActiveFolderId(null);
                  setOpenSubFolder(null);
                  if (typeof window !== "undefined") {
                    const newHash =
                      id === "videos"
                        ? "#video-gallery"
                        : id === "folders"
                        ? "#folders"
                        : "#photo-gallery";
                    window.history.replaceState(null, "", `/gallery?view=${id}${newHash}`);
                  }
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 sm:px-7 ${
                  active
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-brand-dark hover:bg-brand-soft hover:text-brand-primary"
                }`}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ========================================================================= */}
      {/* 1B. ALL IMAGES GALLERY GRID VIEW                                          */}
      {/* ========================================================================= */}
      {view === "mosaic" && (
        <section id="photo-gallery" aria-label="Project Photo Gallery" className="flex flex-col gap-8">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-dark">
              Built with precision, in every <span className="text-brand-primary">frame.</span>
            </h2>
            <p className="mt-2 text-sm text-brand-muted">
              Showing {safePage === 1 ? 1 : page1Count + (safePage - 2) * PHOTOS_PER_PAGE + 1}–
              {safePage === 1
                ? Math.min(page1Count, mosaicPhotos.length)
                : Math.min(page1Count + (safePage - 1) * PHOTOS_PER_PAGE, mosaicPhotos.length)}{" "}
              of {mosaicPhotos.length} project photographs. Click any photo to inspect in full resolution.
            </p>
          </div>

          <GalleryPhotoGrid
            photos={paginatedMosaicPhotos}
            onSelectPhoto={(photo) => {
              const photoIndex = mosaicPhotos.findIndex((p) => p.id === photo.id);
              openMediaModal({
                src: photo.src,
                title: photo.title,
                photoIndex: photoIndex >= 0 ? photoIndex : undefined,
              });
            }}
          />

          {totalPages > 1 && (
            <nav
              aria-label="Gallery pagination"
              className="flex flex-wrap items-center justify-center gap-2 pt-2"
            >
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                aria-label="Previous page"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-line bg-white px-4 py-2 text-xs sm:text-sm font-bold text-brand-dark shadow-2xs transition-colors hover:border-brand-primary hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="size-4" />
                <span>Prev</span>
              </button>

              {getCompactPages(safePage, totalPages).map((entry, idx) => {
                if (entry === "ellipsis") {
                  return (
                    <span
                      key={`ellipsis-${idx}`}
                      aria-hidden="true"
                      className="inline-flex size-9 sm:size-10 items-center justify-center text-xs sm:text-sm font-bold text-brand-muted select-none"
                    >
                      …
                    </span>
                  );
                }
                const pageNum = entry;
                const isCurrent = pageNum === safePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex size-9 sm:size-10 cursor-pointer items-center justify-center rounded-full text-xs sm:text-sm font-bold transition-all ${
                      isCurrent
                        ? "bg-brand-primary text-white shadow-sm"
                        : "border border-brand-line bg-white text-brand-dark hover:border-brand-primary hover:text-brand-primary"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                aria-label="Next page"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-line bg-white px-4 py-2 text-xs sm:text-sm font-bold text-brand-dark shadow-2xs transition-colors hover:border-brand-primary hover:text-brand-primary disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Next</span>
                <ChevronRight className="size-4" />
              </button>
            </nav>
          )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* 2. PROJECT FOLDERS VIEW (Authentic OS Folder / Album System)              */}
      {/* ========================================================================= */}
      {view === "folders" && (
        <section aria-label="Project Folders">
          {/* A. If a folder is opened: Show 2 Dedicated Sub-Folders (Images & Videos) */}
          {activeFolder ? (
            <div className="flex flex-col gap-8">
              {/* Folder Breadcrumb & Back Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-line bg-white p-5 shadow-2xs">
                <div className="flex items-center gap-3">
                  {openSubFolder ? (
                    <button
                      type="button"
                      onClick={() => setOpenSubFolder(null)}
                      className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-soft px-4 py-2 text-xs sm:text-sm font-bold text-brand-dark transition-colors hover:bg-brand-primary hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="size-4" />
                      Back to {activeFolder.name} Folders
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFolderId(null);
                        setOpenSubFolder(null);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-brand-soft px-4 py-2 text-xs sm:text-sm font-bold text-brand-dark transition-colors hover:bg-brand-primary hover:text-white cursor-pointer"
                    >
                      <ArrowLeft className="size-4" />
                      Back to All Project Folders
                    </button>
                  )}

                  <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-brand-muted">
                    <span>Project Folders</span>
                    <span>/</span>
                    <button
                      type="button"
                      onClick={() => setOpenSubFolder(null)}
                      className={`cursor-pointer hover:underline ${
                        openSubFolder ? "text-brand-muted" : "text-brand-dark font-bold"
                      }`}
                    >
                      {activeFolder.name}
                    </button>
                    {openSubFolder && (
                      <>
                        <span>/</span>
                        <span className="text-brand-dark font-bold">
                          {openSubFolder === "photos" ? "Site Photographs" : "Site Videos"}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-brand-primary px-3 py-1 border border-brand-primary/20">
                    <Camera className="size-3.5" />
                    {activeFolder.photos.length} Photos
                  </span>
                  {activeFolder.videos.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-700 px-3 py-1 border border-amber-300">
                      <Film className="size-3.5" />
                      {activeFolder.videos.length} Videos
                    </span>
                  )}
                </div>
              </div>

              {/* Folder Details Banner */}
              <div className="flex flex-col gap-2 rounded-2xl bg-white border border-brand-line/70 p-6 shadow-xs">
                <div className="flex items-center gap-2 text-brand-primary font-bold text-xs uppercase tracking-wider">
                  <MapPin className="size-3.5 text-brand-primary" />
                  <span>{activeFolder.location} • {activeFolder.category}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark">
                  {activeFolder.name}
                </h2>
                <p className="text-sm text-brand-muted">
                  {openSubFolder === "photos"
                    ? "Viewing high-resolution site photographs. Click any photo to view in high resolution."
                    : openSubFolder === "videos"
                    ? "Viewing live site progress recordings. Click any video to play with audio."
                    : "This project archive contains 2 media folders (Images & Videos). Click a folder below to explore its contents."}
                </p>
              </div>

              {/* ================================================================= */}
              {/* LEVEL 2: TWO SUB-FOLDERS (IMAGES & VIDEOS)                        */}
              {/* ================================================================= */}
              {!openSubFolder && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8 max-w-4xl mx-auto w-full">
                  {/* SUB-FOLDER 1: IMAGES / PHOTOS FOLDER */}
                  <div
                    onClick={() => setOpenSubFolder("photos")}
                    className="group relative flex flex-col cursor-pointer transition-all duration-300"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-2 translate-x-1.5 rounded-3xl bg-brand-soft/80 border border-brand-line/70 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-3 group-hover:rotate-1 pointer-events-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-1 -translate-x-1 rounded-3xl bg-neutral-100 border border-brand-line/50 transition-transform duration-300 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:-rotate-1 pointer-events-none"
                    />

                    <div className="relative flex flex-col rounded-3xl bg-white border border-brand-line shadow-soft transition-all duration-300 group-hover:border-brand-primary/50 group-hover:shadow-card overflow-hidden z-10">
                      {/* Tab Header */}
                      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-brand-line/60 bg-gradient-to-b from-[#faf8f5] to-white">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-lg bg-brand-primary text-white text-xs font-mono font-bold shadow-xs">
                            <Folder className="size-4" />
                          </span>
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-dark">
                            FOLDER · IMAGES
                          </span>
                        </div>
                        <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-bold text-brand-primary">
                          {activeFolder.photos.length} Photos
                        </span>
                      </div>

                      {/* Folder Cover */}
                      <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-900">
                        <Image
                          src={activeFolder.photos[0]?.src || activeFolder.coverPhoto}
                          alt={`${activeFolder.name} photos folder`}
                          fill
                          unoptimized
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/35 backdrop-blur-[2px]">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white text-brand-dark px-4 py-2 text-xs font-bold shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            <FolderOpen className="size-4 text-brand-primary" />
                            <span>Open Images Folder</span>
                          </span>
                        </div>
                        <div className="absolute bottom-3 inset-x-4">
                          <h3 className="text-lg font-bold text-white drop-shadow-md group-hover:text-emerald-300 transition-colors">
                            Site Construction Photographs
                          </h3>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="p-5 bg-white border-t border-brand-line/60 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-brand-muted font-medium">
                          <Camera className="size-4 text-brand-primary" />
                          <span>{activeFolder.photos.length} High-Resolution Files</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary group-hover:translate-x-1 transition-transform">
                          Open Folder →
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* SUB-FOLDER 2: VIDEOS FOLDER */}
                  <div
                    onClick={() => setOpenSubFolder("videos")}
                    className="group relative flex flex-col cursor-pointer transition-all duration-300"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-2 translate-x-1.5 rounded-3xl bg-amber-500/10 border border-amber-500/20 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-3 group-hover:rotate-1 pointer-events-none"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-1 -translate-x-1 rounded-3xl bg-neutral-100 border border-brand-line/50 transition-transform duration-300 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:-rotate-1 pointer-events-none"
                    />

                    <div className="relative flex flex-col rounded-3xl bg-white border border-brand-line shadow-soft transition-all duration-300 group-hover:border-amber-500/50 group-hover:shadow-card overflow-hidden z-10">
                      {/* Tab Header */}
                      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-brand-line/60 bg-gradient-to-b from-[#fdfbf7] to-white">
                        <div className="flex items-center gap-2.5">
                          <span className="flex size-7 items-center justify-center rounded-lg bg-amber-500 text-white text-xs font-mono font-bold shadow-xs">
                            <Film className="size-4" />
                          </span>
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-dark">
                            FOLDER · VIDEOS
                          </span>
                        </div>
                        <span className="rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-1 text-xs font-bold text-amber-700">
                          {activeFolder.videos.length} Videos
                        </span>
                      </div>

                      {/* Folder Cover */}
                      <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-900">
                        <Image
                          src={activeFolder.videos[0]?.poster || activeFolder.coverPhoto}
                          alt={`${activeFolder.name} videos folder`}
                          fill
                          unoptimized
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="flex size-14 items-center justify-center rounded-full bg-amber-500 text-white shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-amber-400">
                            <Play className="ml-0.5 size-6 fill-current" />
                          </span>
                        </div>
                        <div className="absolute bottom-3 inset-x-4">
                          <h3 className="text-lg font-bold text-white drop-shadow-md group-hover:text-amber-300 transition-colors">
                            Site Progress Videos
                          </h3>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="p-5 bg-white border-t border-brand-line/60 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-brand-muted font-medium">
                          <Film className="size-4 text-amber-600" />
                          <span>{activeFolder.videos.length} Live Progress Recordings</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 group-hover:translate-x-1 transition-transform">
                          Open Folder →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================================================================= */}
              {/* LEVEL 3A: INSIDE IMAGES FOLDER                                    */}
              {/* ================================================================= */}
              {openSubFolder === "photos" && (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-line/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                        <Camera className="size-4" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-brand-dark">Site Construction Photographs</h3>
                        <p className="text-xs text-brand-muted">Click any photo to view in high resolution.</p>
                      </div>
                    </div>
                    {activeFolder.videos.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setOpenSubFolder("videos")}
                        className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer"
                      >
                        <Film className="size-3.5" />
                        <span>Switch to Videos Folder ({activeFolder.videos.length}) →</span>
                      </button>
                    )}
                  </div>

                  <GalleryPhotoGrid
                    photos={activeFolder.photos
                      .filter((photo) => !DUPLICATE_PHOTO_SRCS.has(photo.src))
                      .map((photo, idx) => ({
                        id: `${activeFolder.id}-photo-${idx}`,
                        src: photo.src,
                        alt: `${activeFolder.name} photo ${idx + 1}`,
                        title: `${activeFolder.name} - Site Photo ${idx + 1}`,
                      }))}
                    onSelectPhoto={(photo) =>
                      setActiveVideoModal({
                        src: photo.src,
                        title: photo.title,
                      })
                    }
                  />
                </div>
              )}

              {/* ================================================================= */}
              {/* LEVEL 3B: INSIDE VIDEOS FOLDER                                    */}
              {/* ================================================================= */}
              {openSubFolder === "videos" && (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-line/60 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
                        <Film className="size-4" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-brand-dark">Site Progress Videos</h3>
                        <p className="text-xs text-brand-muted">Click any video to play the full on-site recording with audio.</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenSubFolder("photos")}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-brand-primary hover:bg-emerald-100 transition-colors cursor-pointer"
                    >
                      <Camera className="size-3.5" />
                      <span>Switch to Images Folder ({activeFolder.photos.length}) →</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {activeFolder.videos.slice(0, visibleVideosCount).map((vid, idx) => (
                      <div
                        key={`vid-${idx}`}
                        onClick={() =>
                          setActiveVideoModal({
                            src: vid.src,
                            title: `${activeFolder.name} - Site Video ${idx + 1}`,
                            poster: vid.poster,
                          })
                        }
                        className="group relative aspect-16/10 overflow-hidden rounded-2xl bg-neutral-900 border border-brand-line/70 shadow-soft cursor-pointer hover:border-amber-400 hover:shadow-card transition-all duration-300"
                      >
                        <Image
                          src={vid.poster || activeFolder.coverPhoto}
                          alt={`${activeFolder.name} video`}
                          fill
                          unoptimized
                          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-106"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="flex size-14 items-center justify-center rounded-full bg-amber-500 text-white shadow-xl transition-all duration-300 group-hover:scale-115 group-hover:bg-amber-400">
                            <Play className="ml-0.5 size-6 fill-current" />
                          </span>
                        </div>
                        <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md px-3 py-1 text-[0.7rem] font-bold text-amber-300 uppercase border border-amber-500/30">
                          <Film className="size-3" />
                          <span>Video #{idx + 1}</span>
                        </div>
                        <div className="absolute bottom-3 inset-x-3 flex items-center justify-between text-white text-xs font-bold">
                          <span className="truncate pr-2">{vid.name}</span>
                          <span className="shrink-0 text-[0.7rem] text-amber-300 group-hover:underline">Play ▶</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {activeFolder.videos.length > visibleVideosCount && (
                    <div className="flex justify-center pt-4">
                      <button
                        type="button"
                        onClick={() => setVisibleVideosCount((prev) => prev + 12)}
                        className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-7 py-3 text-xs sm:text-sm font-bold text-amber-900 shadow-xs hover:bg-amber-100 cursor-pointer transition-colors"
                      >
                        <Film className="size-4 text-amber-600" />
                        <span>Load More Videos ({activeFolder.videos.length - visibleVideosCount} remaining)</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            /* B. Root: Display All Project Folders */
            <div className="flex flex-col gap-8">
              {/* Folders Overview Title */}
              <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
                <span className="text-xs font-bold tracking-[0.22em] text-brand-primary uppercase mb-2">
                  SITE ARCHIVES &amp; ALBUMS
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-dark">
                  Explore Project Folders
                </h2>
                <p className="mt-2 text-sm text-brand-muted">
                  Click any project folder to view authentic on-site construction photos and structural progress videos.
                </p>
              </div>

              {/* Folders Grid: Tactile Architectural Dossier & Multi-Media Stack Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
                {folders.map((folder, idx) => (
                  <div
                    key={folder.id}
                    onClick={() => setActiveFolderId(folder.id)}
                    className="group relative flex flex-col cursor-pointer transition-all duration-300"
                  >
                    {/* Layer 1: Stacked Background Card with Subtle Tilt (Physical Folder / Album Depth) */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-2 translate-x-1.5 rounded-3xl bg-brand-soft/80 border border-brand-line/70 transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-3 group-hover:rotate-1 pointer-events-none"
                    />
                    {/* Layer 2: Second Offset Paper Sheet Behind */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-1 -translate-x-1 rounded-3xl bg-neutral-100 border border-brand-line/50 transition-transform duration-300 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:-rotate-1 pointer-events-none"
                    />

                    {/* Main Physical Project Dossier Card */}
                    <div className="relative flex flex-col rounded-3xl bg-white border border-brand-line shadow-soft transition-all duration-300 group-hover:border-brand-primary/50 group-hover:shadow-card overflow-hidden z-10">
                      
                      {/* Physical Tab Header with File Number, Category & Location */}
                      <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-brand-line/60 bg-gradient-to-b from-[#faf8f5] to-white">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-white text-xs font-mono font-bold shadow-xs">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <div className="flex flex-col min-w-0">
                            <span className="text-[0.68rem] font-mono uppercase tracking-wider font-bold text-brand-muted truncate">
                              {folder.category}
                            </span>
                            <span className="text-xs font-semibold text-brand-dark flex items-center gap-1">
                              <MapPin className="size-3 shrink-0 text-brand-accent" />
                              <span className="truncate">{folder.location}</span>
                            </span>
                          </div>
                        </div>

                        {/* Direct Media Count Badges */}
                        <div className="flex items-center gap-1.5 shrink-0 pl-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft border border-brand-line/80 px-2.5 py-1 text-[0.68rem] font-bold text-brand-primary">
                            <Camera className="size-3" />
                            <span>{folder.photosCount}</span>
                          </span>
                          {folder.videosCount > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 text-[0.68rem] font-bold text-amber-700">
                              <Film className="size-3" />
                              <span>{folder.videosCount}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Cover Photo with Realistic Shadow and Smooth Hover Reveal */}
                      <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-900">
                        <Image
                          src={folder.coverPhoto}
                          alt={folder.name}
                          fill
                          unoptimized
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                        {/* Hover Overlay: Interactive Folder Open Prompt */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/35 backdrop-blur-[2px]">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white text-brand-dark px-4 py-2 text-xs font-bold shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                            <FolderOpen className="size-4 text-brand-primary" />
                            <span>Open Project Archive</span>
                          </span>
                        </div>

                        {/* Title Overlay on Cover */}
                        <div className="absolute bottom-3 inset-x-4">
                          <h3 className="text-base sm:text-lg font-bold text-white drop-shadow-md line-clamp-1 group-hover:text-emerald-300 transition-colors">
                            {folder.name}
                          </h3>
                        </div>
                      </div>

                      {/* Mini Preview Strip: Real Photos & Videos from Inside This Folder */}
                      <div className="p-4 bg-white border-t border-brand-line/60">
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="text-[0.68rem] font-mono uppercase tracking-wider font-semibold text-brand-muted">
                            Included Media Preview
                          </span>
                          <span className="text-[0.72rem] font-bold text-brand-primary group-hover:underline">
                            View all {folder.photosCount + folder.videosCount} files →
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {/* Thumb 1 (Photo 1) */}
                          {folder.photos[1] ? (
                            <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-neutral-100 border border-brand-line/70">
                              <Image
                                src={folder.photos[1].src}
                                alt={`${folder.name} preview 1`}
                                fill
                                unoptimized
                                sizes="120px"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          ) : (
                            <div className="aspect-4/3 rounded-xl bg-brand-soft/50 border border-dashed border-brand-line/60" />
                          )}

                          {/* Thumb 2 (Photo 2) */}
                          {folder.photos[2] ? (
                            <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-neutral-100 border border-brand-line/70">
                              <Image
                                src={folder.photos[2].src}
                                alt={`${folder.name} preview 2`}
                                fill
                                unoptimized
                                sizes="120px"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          ) : (
                            <div className="aspect-4/3 rounded-xl bg-brand-soft/50 border border-dashed border-brand-line/60" />
                          )}

                          {/* Thumb 3: Video thumbnail with play badge or Photo 3 */}
                          {folder.videos[0] ? (
                            <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-neutral-900 border border-amber-500/40">
                              <Image
                                src={folder.videos[0].poster || folder.coverPhoto}
                                alt={`${folder.name} video preview`}
                                fill
                                unoptimized
                                sizes="120px"
                                className="object-cover opacity-85"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                <span className="flex size-6 items-center justify-center rounded-full bg-amber-500 text-white shadow-sm">
                                  <Play className="ml-0.5 size-3 fill-current" />
                                </span>
                              </div>
                              <span className="absolute bottom-1 right-1 rounded bg-black/85 px-1 py-0.2 text-[0.6rem] font-mono font-bold text-amber-300">
                                VIDEO
                              </span>
                            </div>
                          ) : folder.photos[3] ? (
                            <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-neutral-100 border border-brand-line/70">
                              <Image
                                src={folder.photos[3].src}
                                alt={`${folder.name} preview 3`}
                                fill
                                unoptimized
                                sizes="120px"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                          ) : (
                            <div className="aspect-4/3 rounded-xl bg-brand-soft/50 border border-dashed border-brand-line/60" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* 3. ALL PROJECT VIDEOS VIEW                                                */}
      {/* ========================================================================= */}
      {view === "videos" && (
        <section
          id="project-videos"
          aria-labelledby="project-videos-heading"
          className="scroll-mt-28 flex flex-col gap-10"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span aria-hidden="true" className="hidden h-px w-20 bg-brand-accent sm:block" />
            <h2 id="project-videos-heading" className="text-2xl font-extrabold text-brand-dark sm:text-3xl">
              Project <span className="text-brand-primary">Videos</span>
            </h2>
            <span aria-hidden="true" className="hidden h-px w-20 bg-brand-accent sm:block" />
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 w-full min-w-0">
            {paginatedVideos.map((vid) => (
              <li key={vid.id} className="w-full min-w-0">
                <div
                  onClick={() =>
                    setActiveVideoModal({
                      src: vid.src,
                      title: vid.title,
                      poster: vid.poster || undefined,
                    })
                  }
                  className="group flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-line/80 bg-white text-left shadow-soft transition-all duration-300 hover:shadow-card hover:-translate-y-1 cursor-pointer"
                >
                  <span className="relative block aspect-video w-full overflow-hidden bg-brand-dark">
                    {vid.poster ? (
                      <Image
                        src={vid.poster}
                        alt={vid.title}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                        className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <LazyVideoThumb src={vid.src} />
                    )}
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex size-11 items-center justify-center rounded-full bg-white/95 text-brand-primary shadow-xl transition-transform duration-300 group-hover:scale-115">
                        <Play className="ml-0.5 size-5 fill-current" />
                      </span>
                    </span>
                  </span>
                  <span className="flex items-center gap-2.5 sm:gap-3 p-3.5 sm:p-4 text-xs sm:text-sm font-bold text-brand-ink min-w-0 w-full">
                    <Film aria-hidden="true" className="size-4 shrink-0 text-brand-primary" />
                    <span className="min-w-0 flex-1 line-clamp-2 leading-snug break-words">{vid.title}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>

          {totalVideoPages > 1 && (
            <nav aria-label="Video pagination" className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => goToVideoPage(safeVideoPage - 1)}
                disabled={safeVideoPage <= 1}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-4 py-2 text-xs font-bold text-brand-dark transition-colors hover:bg-brand-soft disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="size-4" />
                <span>Previous</span>
              </button>
              <span className="px-3 text-xs font-semibold text-brand-muted">
                Page {safeVideoPage} of {totalVideoPages} ({videos.length} videos)
              </span>
              <button
                type="button"
                onClick={() => goToVideoPage(safeVideoPage + 1)}
                disabled={safeVideoPage >= totalVideoPages}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-4 py-2 text-xs font-bold text-brand-dark transition-colors hover:bg-brand-soft disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="size-4" />
              </button>
            </nav>
          )}
        </section>
      )}

      {/* ========================================================================= */}
      {/* 4. In-Place Video Player / Photo Viewer Modal                             */}
      {/* ========================================================================= */}
      {activeVideoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-2 sm:p-4 backdrop-blur-xl animate-fade-in"
          onClick={closeMediaModal}
        >
          <div
            className="relative flex h-[94dvh] w-[96vw] max-w-none flex-col overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-950 border border-white/10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 sm:px-5 py-3 text-white gap-3 shrink-0">
              <button
                type="button"
                onClick={closeMediaModal}
                aria-label="Back to Gallery"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 border border-white/10 hover:border-emerald-400/50"
              >
                <ArrowLeft className="size-4 text-emerald-400" />
                <span>Back</span>
              </button>
              <h3
                id="gallery-modal-title"
                className="text-xs sm:text-base font-bold text-white truncate max-w-2xl text-center flex-1"
              >
                {activeVideoModal.title}
              </h3>
              <button
                ref={closeModalBtnRef}
                type="button"
                onClick={closeMediaModal}
                aria-label="Close"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <X className="size-5" />
              </button>
            </div>

            {/\.(mp4|webm|mov|m4v|ogg)$/i.test(activeVideoModal.src) ? (
              <div className="relative flex-1 min-h-0 w-full bg-black flex items-center justify-center">
                <video
                  src={activeVideoModal.src}
                  poster={activeVideoModal.poster}
                  controls
                  autoPlay
                  playsInline
                  className="size-full object-contain"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            ) : (
              <div className="relative flex-1 min-h-0 w-full flex items-center justify-center bg-black p-2 sm:p-4">
                {typeof activeVideoModal.photoIndex === "number" && activeVideoModal.photoIndex > 0 && (
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => {
                      const prev = mosaicPhotos[activeVideoModal.photoIndex! - 1];
                      if (prev) {
                        setActiveVideoModal({
                          src: prev.src,
                          title: prev.title,
                          photoIndex: activeVideoModal.photoIndex! - 1,
                        });
                      }
                    }}
                    className="absolute left-3 z-10 flex size-10 items-center justify-center rounded-full bg-black/60 text-white border border-white/20 hover:bg-brand-primary transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                )}
                <img
                  src={activeVideoModal.src}
                  alt={activeVideoModal.title}
                  className="size-full object-contain"
                />
                {typeof activeVideoModal.photoIndex === "number" &&
                  activeVideoModal.photoIndex < mosaicPhotos.length - 1 && (
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => {
                        const next = mosaicPhotos[activeVideoModal.photoIndex! + 1];
                        if (next) {
                          setActiveVideoModal({
                            src: next.src,
                            title: next.title,
                            photoIndex: activeVideoModal.photoIndex! + 1,
                          });
                        }
                      }}
                      className="absolute right-3 z-10 flex size-10 items-center justify-center rounded-full bg-black/60 text-white border border-white/20 hover:bg-brand-primary transition-colors cursor-pointer"
                    >
                      <ChevronRight className="size-5" />
                    </button>
                  )}
              </div>
            )}

            <div className="flex items-center justify-end border-t border-white/10 px-4 sm:px-5 py-2.5 bg-neutral-900/80 shrink-0">
              <span className="text-[11px] font-mono text-gray-400">SKI Construction Verified Site Media</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
