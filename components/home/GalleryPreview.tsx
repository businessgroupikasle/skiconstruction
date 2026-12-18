"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileCheck,
  Film,
  KeyRound,
  Maximize2,
  MessageCircle,
  Pause,
  PencilRuler,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks";

export type MediaType = "video" | "image";

export interface CarouselMediaItem {
  id: string;
  type: MediaType;
  title: string;
  category: string;
  duration?: string; // only for videos, e.g. "1:45"
  src: string; // video .mp4 path OR full image path
  poster: string; // thumbnail / high-res photo path
}

/**
 * Curated Architectural Media Collection (Both Videos and Photos)
 * Users can easily add or edit images and videos here:
 * - For images: set type: "image", src: "<path-to-image>", poster: "<path-to-image>"
 * - For videos: set type: "video", src: "<path-to-video>", poster: "<path-to-poster>"
 */
export const curatedMediaItems: readonly CarouselMediaItem[] = [
  {
    id: "media-1",
    type: "video",
    title: "Aishwarya Galaxy 152 & 153 - Site Structural Progress",
    category: "Residential Villa",
    duration: "0:45",
    src: "/projects/videos/20260811_184130.mp4",
    poster: "/projects/Aishwarya%20Galaxy%20152%20%26%20153/20260811_183257.webp",
  },
  {
    id: "media-2",
    type: "image",
    title: "AJ Avenue Krishnan Site - Column & Beam Reinforcement",
    category: "Residential Villa",
    src: "/projects/AJ%20Avenue%20krishnan/20250711_101802.webp",
    poster: "/projects/AJ%20Avenue%20krishnan/20250711_101802.webp",
  },
  {
    id: "media-3",
    type: "video",
    title: "Ganesh & Tharani SK Garden - Slab Casting & Shuttering",
    category: "Residential Villa",
    duration: "1:15",
    src: "/projects/videos/20251228_100858.mp4",
    poster: "/projects/Ganesh%26Tharani%20SK%20Garden/20251124_114729.webp",
  },
  {
    id: "media-4",
    type: "image",
    title: "Sivaperumal Aishwarya Galaxy - Exterior Masonry & Plastering",
    category: "Turnkey Home",
    src: "/projects/Sivaperumal%20Aishwarya%20Galaxy/20260529_063549.webp",
    poster: "/projects/Sivaperumal%20Aishwarya%20Galaxy/20260529_063549.webp",
  },
  {
    id: "media-5",
    type: "video",
    title: "Ramaraj Thamarai Site - Plinth Beam & Foundation Concrete",
    category: "Site Construction",
    duration: "0:50",
    src: "/projects/videos/20250620_103639.mp4",
    poster: "/projects/RAMARAJ%20THAMARAI%20SITE/20260814_082618.webp",
  },
  {
    id: "media-6",
    type: "image",
    title: "RS Road Site Kinathukadavu - Modern Residential Structure",
    category: "Kinathukadavu Site",
    src: "/projects/RS%20Road%20site%20KKD/20250620_103523.webp",
    poster: "/projects/RS%20Road%20site%20KKD/20250620_103523.webp",
  },
  {
    id: "media-7",
    type: "video",
    title: "Senthor Garden 49 - First Floor Slab Concrete Pour",
    category: "Ongoing Project",
    duration: "1:30",
    src: "/projects/videos/VID20240902111549.mp4",
    poster: "/projects/Senthor%20Garden%2049/20251112_175306.webp",
  },
  {
    id: "media-8",
    type: "image",
    title: "Sadhasivam Site Muthugoundanur - Structural Handover",
    category: "Turnkey Project",
    src: "/projects/Sadhasivam%20site%20Muthugoundanur/IMG-20240907-WA0005.webp",
    poster: "/projects/Sadhasivam%20site%20Muthugoundanur/IMG-20240907-WA0005.webp",
  },
  {
    id: "media-9",
    type: "video",
    title: "Kangayam Site - Heavy Structural RCC Work & Inspection",
    category: "Structural Construction",
    duration: "1:10",
    src: "/projects/videos/VID-20250411-WA0060.mp4",
    poster: "/projects/kangayam%20site/20250624_143136.webp",
  },
  {
    id: "media-10",
    type: "image",
    title: "Site No 27 Senthor KKD - Footing & Basement Work",
    category: "Individual Villa",
    src: "/projects/site%20no%2027%20senthor%20Kkd/IMG-20240311-WA0007.webp",
    poster: "/projects/site%20no%2027%20senthor%20Kkd/IMG-20240311-WA0007.webp",
  },
  {
    id: "media-11",
    type: "video",
    title: "Sivaperumal Aishwarya Galaxy - On-Site Walkthrough & Finishing",
    category: "Turnkey Villa",
    duration: "1:20",
    src: "/projects/videos/20260606_075119.mp4",
    poster: "/projects/Sivaperumal%20Aishwarya%20Galaxy/20260529_063549.webp",
  },
  {
    id: "media-12",
    type: "image",
    title: "Ponmalai Temple Work - Stone & Structural Craftsmanship",
    category: "Temple & Heritage",
    src: "/projects/PONMALAI%20TEMPLE%20WORK/20251216_172958.webp",
    poster: "/projects/PONMALAI%20TEMPLE%20WORK/20251216_172958.webp",
  },
];

const processSteps = [
  { step: "01", title: "Consultation", icon: MessageCircle },
  { step: "02", title: "Design & 3D", icon: PencilRuler },
  { step: "03", title: "Approvals & Quotation", icon: FileCheck },
  { step: "04", title: "Construction", icon: Building },
  { step: "05", title: "Handover", icon: KeyRound },
] as const;

type FilterMode = "all" | "video" | "image";

/**
 * Individual 3D Carousel Card with direct in-layout video playback
 */
function CarouselCard({
  item,
  index,
  itemAngle,
  dimensions,
  isPlaying,
  onTogglePlay,
  onOpenModal,
}: {
  item: CarouselMediaItem;
  index: number;
  itemAngle: number;
  dimensions: { radius: number; cardWidth: number; cardHeight: number };
  isPlaying: boolean;
  onTogglePlay: () => void;
  onOpenModal: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const isVideo = item.type === "video";

  useEffect(() => {
    if (!isVideo || !videoRef.current) return;
    const v = videoRef.current;
    if (isPlaying) {
      v.muted = isMuted;
      v.play().catch(() => {
        v.muted = true;
        setIsMuted(true);
        v.play().catch(() => {});
      });
    } else {
      v.pause();
    }
  }, [isPlaying, isMuted, isVideo]);

  const handleCardClick = () => {
    if (isVideo) {
      onTogglePlay();
    } else {
      onOpenModal();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const next = !isMuted;
      videoRef.current.muted = next;
      setIsMuted(next);
    }
  };

  const handleExpandModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenModal();
  };

  return (
    <div
      onClick={handleCardClick}
      className="pointer-events-auto group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl sm:rounded-[32px] bg-brand-dark shadow-2xl border border-black/10 transition-all duration-300 cursor-pointer select-none"
      style={{
        width: `${dimensions.cardWidth}px`,
        height: `${dimensions.cardHeight}px`,
        transform: `rotateY(${itemAngle}deg) translateZ(-${dimensions.radius}px)`,
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
    >
      {/* High-Resolution Poster Image (Visible when video is idle or for photo cards) */}
      <Image
        src={item.poster}
        alt={item.title}
        fill
        sizes="(min-width: 1024px) 300px, 200px"
        className={`object-cover object-center transition-all duration-700 ${
          isPlaying ? "opacity-0 pointer-events-none" : "opacity-100 group-hover:scale-108"
        }`}
        draggable={false}
      />

      {/* HTML5 Video for Direct In-Layout Playback (preload="none" prevents initial load download) */}
      {isVideo && (
        <video
          ref={videoRef}
          src={item.src}
          loop
          playsInline
          preload={isPlaying ? "auto" : "none"}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-300 pointer-events-none ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Dark Vignette Gradient for Depth and Text Contrast */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-black/30 to-black/35 pointer-events-none transition-opacity duration-300 ${
          isPlaying ? "opacity-50" : "opacity-100"
        }`}
      />

      {/* Top Badges: Category & Video Actions */}
      <div className="absolute top-2.5 sm:top-4 inset-x-2.5 sm:inset-x-4 flex items-center justify-between z-10 pointer-events-none">
        <span className="rounded-full bg-black/60 backdrop-blur-md px-2 py-0.5 sm:px-2.5 sm:py-1 text-[0.58rem] sm:text-[0.68rem] font-bold tracking-wider text-white uppercase border border-white/15">
          {item.category}
        </span>

        <div className="flex items-center gap-1.5 pointer-events-auto">
          {isVideo ? (
            <>
              {isPlaying && (
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                  title={isMuted ? "Unmute audio" : "Mute audio"}
                  className="flex size-6 sm:size-7 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md hover:bg-brand-primary border border-white/15 transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="size-3 sm:size-3.5" />
                  ) : (
                    <Volume2 className="size-3 sm:size-3.5" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={handleExpandModal}
                aria-label="Expand video in popup"
                title="Expand video"
                className="flex size-6 sm:size-7 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-md hover:bg-brand-primary border border-white/15 transition-colors cursor-pointer"
              >
                <Maximize2 className="size-3 sm:size-3.5" />
              </button>
            </>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-md px-2 py-0.5 sm:px-2.5 sm:py-1 text-[0.58rem] sm:text-[0.68rem] font-medium text-white/95 border border-white/15">
              <Camera className="size-2.5 sm:size-3 text-brand-accent" />
              <span>Photo</span>
            </span>
          )}
        </div>
      </div>

      {/* Center Action Button (Play/Pause for Video, Eye/Zoom for Image) */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        {isVideo ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            aria-label={isPlaying ? "Pause video" : "Play video in layout"}
            className={`pointer-events-auto flex size-11 sm:size-16 items-center justify-center rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all duration-300 cursor-pointer ${
              isPlaying
                ? "bg-brand-primary text-white scale-95 opacity-85 hover:opacity-100 hover:scale-105"
                : "bg-white/95 text-brand-primary group-hover:scale-115 group-hover:bg-brand-primary group-hover:text-white"
            }`}
          >
            {isPlaying ? (
              <Pause className="size-5 sm:size-7 fill-current" />
            ) : (
              <Play className="ml-0.5 sm:ml-1 size-5 sm:size-7 fill-current transition-colors" />
            )}
          </button>
        ) : (
          <div className="flex size-10 sm:size-16 items-center justify-center rounded-full bg-white/90 text-brand-primary shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-brand-primary group-hover:text-white">
            <Maximize2 className="size-4.5 sm:size-7 transition-colors" />
          </div>
        )}
      </div>

      {/* Bottom Title & Action Label */}
      <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-5 z-10 flex flex-col gap-0.5 sm:gap-1 text-white pointer-events-none">
        <span className="text-[0.58rem] sm:text-[0.68rem] font-bold tracking-widest text-brand-accent uppercase">
          {isVideo ? (isPlaying ? "PLAYING IN LAYOUT" : "CLICK TO PLAY") : "VIEW PHOTO"}
        </span>
        <h3 className="text-[0.68rem] sm:text-xs md:text-sm font-bold leading-snug line-clamp-2 text-white drop-shadow-md">
          {item.title}
        </h3>
      </div>
    </div>
  );
}

export function GalleryPreview() {
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const [activePlayingId, setActivePlayingId] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [dimensions, setDimensions] = useState({
    radius: 585,
    cardWidth: 280,
    cardHeight: 400,
    perspective: 780,
  });

  const turntableRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef<number>(0);
  const targetRotationRef = useRef<number | null>(null);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const isHoveredRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const lastPointerXRef = useRef<number>(0);
  const movedRef = useRef<boolean>(false);
  const hasCapturedRef = useRef<boolean>(false);
  const pauseAutoRotateUntilRef = useRef<number>(0);
  const activeIndexRef = useRef<number>(0);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  // The turntable loop only runs while the section is on screen, so it never
  // competes with page scrolling elsewhere.
  const isOnScreenRef = useRef<boolean>(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      (entries) => {
        isOnScreenRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const reducedMotion = usePrefersReducedMotion();

  // Filter items according to user selection (All, Videos, or Photos)
  const displayedItems =
    filterMode === "all"
      ? curatedMediaItems
      : curatedMediaItems.filter((item) => item.type === filterMode);

  // Reset carousel rotation and active index when filter changes
  useEffect(() => {
    rotationRef.current = 0;
    targetRotationRef.current = null;
    velocityRef.current = 0;
    activeIndexRef.current = 0;
    setActiveIndex(0);
    if (turntableRef.current) {
      turntableRef.current.style.transform = "rotateY(0deg)";
    }
  }, [filterMode]);

  // Responsive 3D cylinder dimensions - Preserves identical curved cylindrical design across all viewports
  useEffect(() => {
    const updateDimensions = () => {
      const w = window.innerWidth;
      const count = displayedItems.length || 12;

      let cardWidth = 280;
      let cardHeight = 400;
      let gap = 24;
      let perspective = 780;

      if (w < 400) {
        cardWidth = 130;
        cardHeight = 165;
        gap = 10;
        perspective = 500;
      } else if (w < 640) {
        cardWidth = 155;
        cardHeight = 195;
        gap = 14;
        perspective = 580;
      } else if (w < 1024) {
        cardWidth = 230;
        cardHeight = 330;
        gap = 20;
        perspective = 700;
      }

      // Calculate radius dynamically to ensure uniform, consistent spacing between project cards
      const targetChord = cardWidth + gap;
      const radius = Math.round(targetChord / (2 * Math.sin(Math.PI / count)));

      setDimensions({
        radius,
        cardWidth,
        cardHeight,
        perspective,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [displayedItems.length]);

  // Smooth 60fps/120fps hardware-accelerated 3D turntable animation loop
  useEffect(() => {
    let animationFrameId: number;

    const tick = () => {
      if (!isOnScreenRef.current) {
        animationFrameId = requestAnimationFrame(tick);
        return;
      }
      const total = displayedItems.length;
      const stepAngle = total > 0 ? 360 / total : 30;

      if (!isDraggingRef.current && selectedItemIndex === null) {
        // 1. Target-based smooth navigation (Next / Prev / Direct Slide Jump)
        if (targetRotationRef.current !== null) {
          const diff = targetRotationRef.current - rotationRef.current;
          if (Math.abs(diff) < 0.15) {
            rotationRef.current = targetRotationRef.current;
            targetRotationRef.current = null;
            velocityRef.current = 0;
          } else {
            // Silky smooth lerp spring towards target
            rotationRef.current += diff * 0.15;
          }
          if (turntableRef.current) {
            turntableRef.current.style.transform = `rotateY(${rotationRef.current}deg)`;
          }
        } else if (Math.abs(velocityRef.current) > 0.01) {
          // 2. Drag momentum inertia
          rotationRef.current += velocityRef.current;
          velocityRef.current *= 0.94; // Smooth momentum friction
          if (turntableRef.current) {
            turntableRef.current.style.transform = `rotateY(${rotationRef.current}deg)`;
          }
        } else if (
          !isHoveredRef.current &&
          !isPaused &&
          !activePlayingId &&
          !reducedMotion &&
          Date.now() > pauseAutoRotateUntilRef.current
        ) {
          // 3. Gentle cinematic auto-rotation
          rotationRef.current += 0.08;
          if (turntableRef.current) {
            turntableRef.current.style.transform = `rotateY(${rotationRef.current}deg)`;
          }
        }

        // Bounded rotation normalization when idle to avoid numerical overflow
        if (
          targetRotationRef.current === null &&
          Math.abs(velocityRef.current) <= 0.01 &&
          (rotationRef.current >= 3600 || rotationRef.current <= -3600)
        ) {
          rotationRef.current = ((rotationRef.current % 360) + 360) % 360;
          if (turntableRef.current) {
            turntableRef.current.style.transform = `rotateY(${rotationRef.current}deg)`;
          }
        }

        // Update active index indicator for UI controls
        if (total > 0) {
          const currentActive =
            ((Math.round(rotationRef.current / stepAngle) % total) + total) % total;
          if (currentActive !== activeIndexRef.current) {
            activeIndexRef.current = currentActive;
            setActiveIndex(currentActive);
          }
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [activePlayingId, displayedItems.length, isPaused, reducedMotion, selectedItemIndex]);

  // Next / Previous Navigation Handlers
  const handleNext = useCallback(() => {
    pauseAutoRotateUntilRef.current = Date.now() + 5000;
    const total = displayedItems.length;
    if (total === 0) return;
    const stepAngle = 360 / total;
    const currentBase =
      targetRotationRef.current !== null
        ? targetRotationRef.current
        : Math.round(rotationRef.current / stepAngle) * stepAngle;
    targetRotationRef.current = currentBase + stepAngle;
  }, [displayedItems.length]);

  const handlePrev = useCallback(() => {
    pauseAutoRotateUntilRef.current = Date.now() + 5000;
    const total = displayedItems.length;
    if (total === 0) return;
    const stepAngle = 360 / total;
    const currentBase =
      targetRotationRef.current !== null
        ? targetRotationRef.current
        : Math.round(rotationRef.current / stepAngle) * stepAngle;
    targetRotationRef.current = currentBase - stepAngle;
  }, [displayedItems.length]);

  // Keyboard navigation for the carousel container
  const handleCarouselKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    },
    [handlePrev, handleNext],
  );

  // Pointer drag handling for rotating the 3D cylinder
  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDraggingRef.current = true;
    targetRotationRef.current = null;
    startXRef.current = e.clientX;
    lastPointerXRef.current = e.clientX;
    velocityRef.current = 0;
    movedRef.current = false;
    hasCapturedRef.current = false;
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const currentX = e.clientX;
    const deltaX = currentX - lastPointerXRef.current;
    lastPointerXRef.current = currentX;

    if (Math.abs(currentX - startXRef.current) > 10) {
      movedRef.current = true;
      if (!hasCapturedRef.current) {
        try {
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          hasCapturedRef.current = true;
        } catch {
          // Ignore
        }
      }
    }

    if (movedRef.current) {
      const sensitivity = 0.18;
      // Dragging left pulls the next card into view; dragging right pulls the previous card
      rotationRef.current -= deltaX * sensitivity;
      velocityRef.current = -deltaX * sensitivity;

      if (turntableRef.current) {
        turntableRef.current.style.transform = `rotateY(${rotationRef.current}deg)`;
      }
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (hasCapturedRef.current) {
      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      hasCapturedRef.current = false;
    }
  }, []);

  // Keyboard controls for modal viewer
  useEffect(() => {
    if (selectedItemIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItemIndex(null);
      } else if (e.key === "ArrowLeft") {
        setSelectedItemIndex((prev) =>
          prev !== null ? (prev - 1 + displayedItems.length) % displayedItems.length : null,
        );
      } else if (e.key === "ArrowRight") {
        setSelectedItemIndex((prev) =>
          prev !== null ? (prev + 1) % displayedItems.length : null,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItemIndex, displayedItems.length]);

  const activeItem = selectedItemIndex !== null ? displayedItems[selectedItemIndex] : null;

  // Autoplay video immediately when modal opens or active item switches
  useEffect(() => {
    if (activeItem?.type === "video" && modalVideoRef.current) {
      const v = modalVideoRef.current;
      v.currentTime = 0;
      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Fallback to muted playback if browser policy restricts unmuted autoplay
          v.muted = true;
          v.play().catch(() => {});
        });
      }
    }
  }, [activeItem]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      aria-label="Architectural Project Gallery (Photos & Videos)"
      className="relative isolate overflow-hidden bg-gradient-to-b from-brand-soft/40 via-white to-brand-soft/20 pt-6 sm:pt-16 lg:pt-20 pb-6 sm:pb-16 lg:pb-20"
    >
      {/* Soft Ambient Radial Light for Theme Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 size-[650px] rounded-full bg-brand-primary/5 blur-3xl -z-10"
      />

      {/* ========================================================================= */}
      {/* 1. Header & Call-to-Action Pill in SKI Brand Theme Style                 */}
      {/* ========================================================================= */}
      <div className="flex flex-col items-center text-center px-3 sm:px-6 max-w-4xl mx-auto mb-3 sm:mb-12">
        {/* Brand Theme Eyebrow */}
        <p className="text-[10px] sm:text-xs font-bold tracking-[0.12em] sm:tracking-[0.22em] text-brand-primary uppercase mb-1.5 sm:mb-3">
          Project Gallery &amp; Walkthroughs
        </p>

        {/* Brand Theme Heading */}
        <h2 className="text-balance font-extrabold leading-[1.14] text-brand-dark text-xl sm:text-4xl lg:text-[2.6rem] tracking-tight">
          Curious What Else We&apos;ve <span className="text-brand-primary">Built?</span>
        </h2>

        {/* Brand Theme Description */}
        <p className="mt-2 sm:mt-4 text-[0.95rem] leading-relaxed text-brand-muted max-w-xl mx-auto max-sm:!text-xs max-sm:!leading-snug max-sm:text-center">
          <span className="sm:hidden">Explore construction videos, 3D walkthroughs and completed homes.</span>
          <span className="hidden sm:inline">Explore our interactive showcase of on-site construction videos, 3D elevation walkthroughs, and completed luxury villa photographs.</span>
        </p>

        {/* Media Filter Tabs: All, Videos, Photos */}
        <div className="mt-3 sm:mt-6 flex flex-nowrap items-center justify-center gap-1 sm:gap-2 p-1 rounded-2xl sm:rounded-full bg-brand-soft border border-brand-line shadow-2xs max-sm:w-full max-sm:max-w-[380px]">
          <button
            type="button"
            onClick={() => setFilterMode("all")}
            className={`px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full text-[0.72rem] sm:text-xs font-bold transition-all duration-200 cursor-pointer ${
              filterMode === "all"
                ? "bg-brand-primary text-white shadow-xs"
                : "text-brand-dark hover:text-brand-primary"
            }`}
          >
            <span className="sm:hidden whitespace-nowrap">All ({curatedMediaItems.length})</span><span className="hidden sm:inline">All Perspectives ({curatedMediaItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setFilterMode("video")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full text-[0.72rem] sm:text-xs font-bold transition-all duration-200 cursor-pointer ${
              filterMode === "video"
                ? "bg-brand-primary text-white shadow-xs"
                : "text-brand-dark hover:text-brand-primary"
            }`}
          >
            <Film className="size-3 sm:size-3.5" />
            <span className="sm:hidden whitespace-nowrap">Videos ({curatedMediaItems.filter((i) => i.type === "video").length})</span><span className="hidden sm:inline">Project Videos ({curatedMediaItems.filter((i) => i.type === "video").length})</span>
          </button>
          <button
            type="button"
            onClick={() => setFilterMode("image")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full text-[0.72rem] sm:text-xs font-bold transition-all duration-200 cursor-pointer ${
              filterMode === "image"
                ? "bg-brand-primary text-white shadow-xs"
                : "text-brand-dark hover:text-brand-primary"
            }`}
          >
            <Camera className="size-3 sm:size-3.5" />
            <span className="sm:hidden whitespace-nowrap">Photos ({curatedMediaItems.filter((i) => i.type === "image").length})</span><span className="hidden sm:inline">Photo Gallery ({curatedMediaItems.filter((i) => i.type === "image").length})</span>
          </button>
        </div>

        {/* Brand Theme CTA Button */}
        <Link
          href="/gallery"
          className="group mt-3 sm:mt-6 inline-flex items-center gap-3 rounded-full border-2 border-brand-primary bg-white py-1 sm:py-2 pl-4 sm:pl-6 pr-2 text-xs sm:text-base font-bold text-brand-primary shadow-soft transition-all duration-300 hover:bg-brand-primary hover:text-white hover:shadow-button cursor-pointer"
        >
          <span>See Full Gallery &amp; Videos</span>
          <span className="flex size-8 sm:size-9 items-center justify-center rounded-full bg-brand-primary text-white transition-all duration-300 group-hover:bg-white group-hover:text-brand-primary group-hover:translate-x-0.5">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
      </div>

      {/* ========================================================================= */}
      {/* 2. 3D Panoramic Curved Cylinder Carousel (Supports Photos & Videos)      */}
      {/* ========================================================================= */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Architectural projects carousel"
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
        className="relative w-full h-[220px] xs:h-[260px] sm:h-[460px] lg:h-[520px] select-none touch-pan-y overflow-hidden cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        {/* Floating Left / Previous Navigation Arrow Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label="Previous gallery item"
          className="group/btn absolute left-2 xs:left-4 sm:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30 flex size-10 xs:size-11 sm:size-13 lg:size-14 items-center justify-center rounded-full bg-white/95 text-brand-dark shadow-[0_4px_24px_rgba(0,0,0,0.18)] backdrop-blur-md border border-brand-line/60 transition-all duration-300 hover:bg-brand-primary hover:text-white hover:scale-110 hover:shadow-[0_8px_30px_rgba(43,94,43,0.35)] active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <ChevronLeft className="size-5 sm:size-6 lg:size-7 transition-transform group-hover/btn:-translate-x-0.5" />
        </button>

        {/* Floating Right / Next Navigation Arrow Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label="Next gallery item"
          className="group/btn absolute right-2 xs:right-4 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-30 flex size-10 xs:size-11 sm:size-13 lg:size-14 items-center justify-center rounded-full bg-white/95 text-brand-dark shadow-[0_4px_24px_rgba(0,0,0,0.18)] backdrop-blur-md border border-brand-line/60 transition-all duration-300 hover:bg-brand-primary hover:text-white hover:scale-110 hover:shadow-[0_8px_30px_rgba(43,94,43,0.35)] active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <ChevronRight className="size-5 sm:size-6 lg:size-7 transition-transform group-hover/btn:translate-x-0.5" />
        </button>

        {/* Left Soft Vignette Edge Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 inset-y-0 w-8 xs:w-12 sm:w-28 lg:w-72 bg-gradient-to-r from-white via-white/80 to-transparent z-20"
        />

        {/* Right Soft Vignette Edge Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 inset-y-0 w-8 xs:w-12 sm:w-28 lg:w-72 bg-gradient-to-l from-white via-white/80 to-transparent z-20"
        />

        {/* 3D Perspective Stage Container */}
        <div
          className="pointer-events-none relative flex items-center justify-center w-full h-full"
          style={{
            perspective: `${dimensions.perspective}px`,
            perspectiveOrigin: "50% 50%",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Centered Rotating 3D Turntable */}
          <div
            ref={turntableRef}
            className="pointer-events-none relative flex items-center justify-center"
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateY(0deg)",
              willChange: "transform",
            }}
          >
            {displayedItems.map((item, index) => {
              const itemAngle = -index * (360 / displayedItems.length);
              const isPlaying = activePlayingId === item.id;
              return (
                <CarouselCard
                  key={item.id}
                  item={item}
                  index={index}
                  itemAngle={itemAngle}
                  dimensions={dimensions}
                  isPlaying={isPlaying}
                  onTogglePlay={() => {
                    if (movedRef.current) return;
                    setActivePlayingId((curr) => (curr === item.id ? null : item.id));
                  }}
                  onOpenModal={() => {
                    if (movedRef.current) return;
                    setActivePlayingId(null);
                    setSelectedItemIndex(index);
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. 4-Step Engineering & Delivery Process Cards with Connecting Lines      */}
      {/* ========================================================================= */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 mt-6 sm:mt-10 lg:mt-12">
        <div className="relative grid grid-cols-6 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-5">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className={`group relative flex min-w-0 flex-col items-center text-center rounded-2xl bg-white border border-brand-line/80 p-2 sm:p-6 shadow-soft transition-all duration-300 hover:shadow-card hover:-translate-y-1 hover:border-brand-primary/50 max-sm:col-span-2 ${index === 3 ? "max-sm:col-start-2" : ""}`}
              >
                {/* Connecting arrow indicator between cards on desktop */}
                {index < processSteps.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 size-7 items-center justify-center rounded-full bg-white border border-brand-line shadow-2xs text-brand-primary group-hover:border-brand-primary transition-colors"
                  >
                    <ArrowRight className="size-3.5" strokeWidth={2.5} />
                  </div>
                )}

                {/* Top Badge: Step Number & Icon */}
                <div className="flex items-center justify-between w-full mb-2 sm:mb-3.5">
                  <span className="font-mono text-[10px] sm:text-xs font-extrabold text-brand-primary px-1.5 sm:px-2.5 py-1 rounded-full bg-brand-soft border border-brand-line/60">
                    {step.step}
                  </span>
                  <div className="flex size-7 sm:size-9 items-center justify-center rounded-xl bg-brand-soft text-brand-primary border border-brand-line/50 transition-colors duration-300 group-hover:bg-brand-primary group-hover:text-white">
                    <Icon className="size-4.5" />
                  </div>
                </div>

                {/* Step Title */}
                <h3 className="text-[11px] sm:text-base font-extrabold text-brand-dark tracking-tight leading-snug w-full text-center mt-1">
                  {step.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. Fullscreen Interactive Modal Lightbox (Plays Video OR Shows Photo)     */}
      {/* ========================================================================= */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl animate-fade-in"
          onClick={() => setSelectedItemIndex(null)}
        >
          <div
            className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-neutral-950 border border-brand-line/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-4 sm:px-5 py-3.5 text-white gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedItemIndex(null)}
                  aria-label="Back to gallery"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 border border-white/10 hover:border-emerald-400/50"
                >
                  <ArrowLeft className="size-4 text-emerald-400" />
                  <span>Back</span>
                </button>
                <span className="rounded-full bg-brand-primary px-2.5 py-1 text-[11px] font-bold text-white uppercase shadow-sm shrink-0">
                  {activeItem.type === "video" ? "Video" : "Photo"}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItemIndex(null)}
                aria-label="Close modal"
                className="flex size-8 sm:size-9 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white cursor-pointer shrink-0"
              >
                <X className="size-4 sm:size-5" />
              </button>
            </div>

            {/* Media Viewer: Video Player OR High-Res Photo */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <button
                type="button"
                onClick={() => setSelectedItemIndex(null)}
                aria-label="Back to gallery"
                className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 rounded-full bg-black/75 hover:bg-black/90 text-white px-3 py-1.5 text-xs font-bold backdrop-blur-md border border-white/25 shadow-lg transition-all cursor-pointer hover:scale-105"
              >
                <ArrowLeft className="size-3.5 text-emerald-400" />
                <span>Back</span>
              </button>
              {activeItem.type === "video" ? (
                <video
                  ref={modalVideoRef}
                  key={activeItem.src}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  className="size-full object-contain"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <div className="relative size-full">
                  <Image
                    src={activeItem.src}
                    alt={activeItem.title}
                    fill
                    sizes="(min-width: 1280px) 1200px, 100vw"
                    className="object-contain"
                    priority
                  />
                </div>
              )}
            </div>

            {/* Modal Footer with Previous / Next Controls */}
            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-white/70">
              <button
                type="button"
                onClick={() =>
                  setSelectedItemIndex(
                    (prev) => (prev! - 1 + displayedItems.length) % displayedItems.length,
                  )
                }
                className="flex items-center gap-1.5 font-semibold text-white/90 hover:text-brand-accent transition-colors cursor-pointer"
              >
                <ChevronLeft className="size-4" />
                Previous {activeItem.type === "video" ? "Video" : "Photo"}
              </button>

              <span className="font-mono text-white/50">
                {selectedItemIndex! + 1} / {displayedItems.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setSelectedItemIndex((prev) => (prev! + 1) % displayedItems.length)
                }
                className="flex items-center gap-1.5 font-semibold text-white/90 hover:text-brand-accent transition-colors cursor-pointer"
              >
                Next {activeItem.type === "video" ? "Video" : "Photo"}
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
