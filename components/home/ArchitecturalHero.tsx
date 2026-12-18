"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { ShieldCheck, PhoneCall, ArrowRight, Compass } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks";

const TOTAL_FRAMES = 50;
const FRAME_DIRECTORY = "/images/bannerimages";

/**
 * The villa spans roughly x = 21%–76% of each 16:9 frame. Plain "cover" framing on a
 * portrait phone shows only ~31% of the frame width and slices the house off on both
 * sides. On such screens ("fit mode") the hero is not pinned: the headline sits on top
 * and the frame is drawn below it showing this fraction of its width, so the whole
 * house is in view. The frame is then 0.6 × 16/9 = 16/15 times wider than it is tall
 * on screen, which is the aspect-[16/15] spacer in the markup.
 */
const MIN_VISIBLE_WIDTH = 0.6;
/** Screens narrower than 16:15 would cut the house with cover framing. Matches the
 * `hero-fit` custom variant in app/globals.css. */
const HERO_FIT_QUERY = "(max-aspect-ratio: 16/15)";
/** Fraction of the fitted frame's height faded into the sky colour at its top edge. */
const FITTED_FRAME_FEATHER = 0.18;

function isHeroFitMode(): boolean {
  return typeof window !== "undefined" && window.matchMedia(HERO_FIT_QUERY).matches;
}

/**
 * Builds the URL for any 0-based frame index:
 * index 0   -> /images/bannerimages/ezgif-frame-001.jpg
 * index 199 -> /images/bannerimages/ezgif-frame-200.jpg
 */
function getFrameUrl(index: number): string {
  const frameNumber = String(index + 1).padStart(3, "0");
  return `${FRAME_DIRECTORY}/ezgif-frame-${frameNumber}.jpg`;
}

const FALLBACK_EDGE_COLORS: [string, string] = ["#c9d6e3", "#8a7a6a"];
/** Average sky (top) and ground (bottom) colour of each frame, computed once per image. */
const edgeColorCache = new WeakMap<HTMLImageElement, [string, string]>();

/** Averages the colours of a thin strip at the top and at the bottom of the frame. */
function getEdgeColors(
  scratch: HTMLCanvasElement,
  frame: HTMLImageElement,
  iw: number,
  ih: number
): [string, string] {
  const cached = edgeColorCache.get(frame);
  if (cached) return cached;

  const sw = 32;
  const sh = 4;
  if (scratch.width !== sw || scratch.height !== sh * 2) {
    scratch.width = sw;
    scratch.height = sh * 2;
  }
  const sctx = scratch.getContext("2d", { willReadFrequently: true });
  if (!sctx) return FALLBACK_EDGE_COLORS;

  const strip = Math.round(ih * 0.06);
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = "high";
  sctx.drawImage(frame, 0, 0, iw, strip, 0, 0, sw, sh);
  sctx.drawImage(frame, 0, ih - strip, iw, strip, 0, sh, sw, sh);

  let data: Uint8ClampedArray;
  try {
    data = sctx.getImageData(0, 0, sw, sh * 2).data;
  } catch {
    return FALLBACK_EDGE_COLORS;
  }

  const average = (fromRow: number) => {
    let r = 0;
    let g = 0;
    let b = 0;
    const start = fromRow * sw * 4;
    const end = start + sw * sh * 4;
    for (let i = start; i < end; i += 4) {
      r += data[i] ?? 0;
      g += data[i + 1] ?? 0;
      b += data[i + 2] ?? 0;
    }
    const n = sw * sh;
    return `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`;
  };

  const colors: [string, string] = [average(0), average(sh)];
  edgeColorCache.set(frame, colors);
  return colors;
}

/**
 * Fills the space above the fitted frame with its sky colour and the space below with
 * its ground colour, so the feathered frame edges look like the picture continues.
 */
function drawEdgeColorBackdrop(
  ctx: CanvasRenderingContext2D,
  scratch: HTMLCanvasElement,
  frame: HTMLImageElement,
  iw: number,
  ih: number,
  cw: number,
  ch: number,
  splitY: number
) {
  const [top, bottom] = getEdgeColors(scratch, frame, iw, ih);
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, cw, splitY);
  ctx.fillStyle = bottom;
  ctx.fillRect(0, splitY, cw, ch - splitY);
}

/** Draws the frame with its top edge faded so it melts into the sky-coloured backdrop. */
function drawFeatheredFrame(
  ctx: CanvasRenderingContext2D,
  scratch: HTMLCanvasElement,
  frame: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  if (scratch.width !== dw || scratch.height !== dh) {
    scratch.width = dw;
    scratch.height = dh;
  }
  const sctx = scratch.getContext("2d");
  if (!sctx) {
    ctx.drawImage(frame, dx, dy, dw, dh);
    return;
  }

  sctx.globalCompositeOperation = "source-over";
  sctx.clearRect(0, 0, dw, dh);
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = "medium";
  sctx.drawImage(frame, 0, 0, dw, dh);

  const mask = sctx.createLinearGradient(0, 0, 0, dh);
  mask.addColorStop(0, "rgba(0,0,0,0)");
  mask.addColorStop(FITTED_FRAME_FEATHER, "rgba(0,0,0,1)");
  mask.addColorStop(1, "rgba(0,0,0,1)");
  sctx.globalCompositeOperation = "destination-in";
  sctx.fillStyle = mask;
  sctx.fillRect(0, 0, dw, dh);
  sctx.globalCompositeOperation = "source-over";

  ctx.drawImage(scratch, dx, dy);
}

export function ArchitecturalHero() {
  const containerRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);

  const [firstFrameLoaded, setFirstFrameLoaded] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  // Cache of preloaded HTMLImageElements (2560x1440 native resolution)
  const imagesCacheRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const inflightRef = useRef<Set<number>>(new Set());
  const lastDrawnFrameRef = useRef<HTMLImageElement | null>(null);
  const currentFrameIndexRef = useRef<number>(0);
  const isMountedRef = useRef(false);
  const rafScrollIdRef = useRef<number | null>(null);
  // Scratch canvases for the narrow-screen framing (edge-colour sampling + feathered frame)
  const backdropCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const featherCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Touch swipe scrubbing support for mobile users to rotate the building horizontally
  const touchStartXRef = useRef<number>(0);
  const touchStartFrameRef = useRef<number>(0);
  const isTouchSwipingRef = useRef<boolean>(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (e.touches.length === 1 && touch) {
      touchStartXRef.current = touch.clientX;
      touchStartFrameRef.current = currentFrameIndexRef.current;
      isTouchSwipingRef.current = true;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!isTouchSwipingRef.current || e.touches.length !== 1 || !touch) return;
    const currentX = touch.clientX;
    const deltaX = currentX - touchStartXRef.current;

    if (Math.abs(deltaX) > 6) {
      const frameDelta = -Math.round(deltaX * 0.4);
      const newFrame =
        (((touchStartFrameRef.current + frameDelta) % TOTAL_FRAMES) + TOTAL_FRAMES) %
        TOTAL_FRAMES;
      if (newFrame !== currentFrameIndexRef.current) {
        currentFrameIndexRef.current = newFrame;
        renderFrameAtIndex(newFrame);
      }
    }
  };

  const handleTouchEnd = () => {
    isTouchSwipingRef.current = false;
  };

  /**
   * Retrieves the closest loaded frame to the requested target index.
   * Guarantees zero blank flashes while intermediate frames are decoding.
   */
  const getBestLoadedFrame = useCallback((index: number): HTMLImageElement | null => {
    const cache = imagesCacheRef.current;
    if (cache[index]) return cache[index];

    // Search outwards for closest loaded frame
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = index - offset;
      if (prev >= 0 && cache[prev]) return cache[prev];
      const next = index + offset;
      if (next < TOTAL_FRAMES && cache[next]) return cache[next];
    }
    return cache[0] || null;
  }, []);

  /**
   * Adjusts canvas resolution to match viewport dimensions and high-DPI displays.
   * Uses sticky wrapper or viewport client dimensions (never the 300vh scroll runway).
   */
  const updateCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const sticky = stickyRef.current;
    if (!canvas || !sticky) return;

    const rect = sticky.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const targetWidth = Math.round(rect.width * dpr);
    const targetHeight = Math.round(rect.height * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      lastDrawnFrameRef.current = null;
    }
  }, []);

  /**
   * Renders the specified frame index onto the canvas with cinematic framing.
   */
  const renderFrameAtIndex = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const progress = Math.min(1, Math.max(0, index / (TOTAL_FRAMES - 1)));

      // Update bottom progress bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (canvas.width > 0 && canvas.height > 0) {
        const frame = getBestLoadedFrame(index);
        if (frame && frame !== lastDrawnFrameRef.current) {
          const cw = canvas.width;
          const ch = canvas.height;
          const iw = frame.naturalWidth || 2560;
          const ih = frame.naturalHeight || 1440;

          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "medium";

          if (!isHeroFitMode()) {
            // Wide screens: clean centered cover framing
            const coverScale = Math.max(cw / iw, ch / ih);
            const dw = iw * coverScale;
            const dh = ih * coverScale;
            ctx.drawImage(frame, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
          } else {
            // Portrait screens: whole villa in view, pinned to the bottom of the hero
            // (under the headline), with the frame's sky colour behind the headline
            backdropCanvasRef.current ??= document.createElement("canvas");
            featherCanvasRef.current ??= document.createElement("canvas");
            const scale = cw / (iw * MIN_VISIBLE_WIDTH);
            const dw = Math.round(iw * scale);
            const dh = Math.round(ih * scale);
            const dx = Math.round((cw - dw) * 0.5);
            const dy = ch - dh;

            drawEdgeColorBackdrop(
              ctx,
              backdropCanvasRef.current,
              frame,
              iw,
              ih,
              cw,
              ch,
              dy + Math.round(dh / 2)
            );
            drawFeatheredFrame(ctx, featherCanvasRef.current, frame, dx, dy, dw, dh);
          }
          lastDrawnFrameRef.current = frame;
        }
      }
    },
    [getBestLoadedFrame]
  );

  /**
   * Loads an individual image and caches it once fully decoded.
   */
  const loadSingleImage = useCallback((index: number): Promise<HTMLImageElement | null> => {
    if (index < 0 || index >= TOTAL_FRAMES) return Promise.resolve(null);
    if (imagesCacheRef.current[index]) return Promise.resolve(imagesCacheRef.current[index]);
    if (inflightRef.current.has(index)) return Promise.resolve(null);

    inflightRef.current.add(index);
    const url = getFrameUrl(index);

    return new Promise((resolve) => {
      const img = new Image();
      img.src = url;

      const onDone = () => {
        inflightRef.current.delete(index);
        if (isMountedRef.current) {
          imagesCacheRef.current[index] = img;
        }
        resolve(img);
      };

      if (img.complete && img.naturalWidth > 0) {
        onDone();
      } else {
        img.onload = () => {
          if ("decode" in img) {
            img.decode().then(onDone).catch(onDone);
          } else {
            onDone();
          }
        };
        img.onerror = () => {
          inflightRef.current.delete(index);
          resolve(null);
        };
      }
    });
  }, []);

  useEffect(() => {
    isMountedRef.current = true;

    // Ensure hero always starts from the very top with full text opacity and initial frame
    if (typeof window !== "undefined") {
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
      currentFrameIndexRef.current = 0;
      if (contentRef.current) {
        contentRef.current.style.opacity = "1";
        contentRef.current.style.transform = "translate3d(0, 0, 0)";
        contentRef.current.style.pointerEvents = "auto";
      }
    }

    // 1. Immediately preload frame 0 and set initial canvas size
    updateCanvasSize();
    let idleTimerId: ReturnType<typeof setTimeout> | null = null;
    let idleCallbackId: number | null = null;
    let preloadStarted = false;

    const startBackgroundPreload = () => {
      if (preloadStarted || !isMountedRef.current) return;
      preloadStarted = true;

      // Load key landmark frames for instant scrub responsiveness
      const landmarkFrames = [8, 16, 24, 32, 40, 49];
      landmarkFrames.forEach((idx) => loadSingleImage(idx));

      if (!reducedMotion) {
        let currentBatchStart = 1;
        const loadBatches = () => {
          if (!isMountedRef.current) return;
          const end = Math.min(TOTAL_FRAMES, currentBatchStart + 6);
          for (let i = currentBatchStart; i < end; i++) {
            loadSingleImage(i);
          }
          currentBatchStart = end;
          if (currentBatchStart < TOTAL_FRAMES) {
            setTimeout(loadBatches, 80);
          }
        };
        setTimeout(loadBatches, 120);
      }
    };

    loadSingleImage(0).then((firstImg) => {
      if (firstImg && isMountedRef.current) {
        setFirstFrameLoaded(true);
        updateCanvasSize();
        renderFrameAtIndex(0);
      }

      // Defer background frame preloading until after window 'load' + idle so initial load, LCP, fonts & hydration finish first
      const scheduleIdlePreload = () => {
        if ("requestIdleCallback" in globalThis) {
          idleCallbackId = globalThis.requestIdleCallback(startBackgroundPreload, { timeout: 1500 });
        } else {
          idleTimerId = setTimeout(startBackgroundPreload, 400);
        }
      };

      if (document.readyState === "complete") {
        scheduleIdlePreload();
      } else {
        window.addEventListener("load", scheduleIdlePreload, { once: true });
      }
    });

    // High-DPI Resize handling
    const resizeObserver = new ResizeObserver(() => {
      updateCanvasSize();
      lastDrawnFrameRef.current = null;
      renderFrameAtIndex(currentFrameIndexRef.current);
    });
    if (stickyRef.current) {
      resizeObserver.observe(stickyRef.current);
    }

    if (reducedMotion) {
      renderFrameAtIndex(TOTAL_FRAMES - 1);
      return () => {
        isMountedRef.current = false;
        resizeObserver.disconnect();
      };
    }

    // 3. Mouse Scroll Animation Scrubbing Engine:
    // User scrolling smoothly drives the frame from 0 (empty site) -> 199 (completed villa)
    const handleScroll = () => {
      if (!isMountedRef.current || !containerRef.current || !stickyRef.current) return;

      if (rafScrollIdRef.current !== null) {
        cancelAnimationFrame(rafScrollIdRef.current);
      }

      rafScrollIdRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const fitMode = isHeroFitMode();
        let scrollDistance: number;
        if (fitMode) {
          // Not pinned: the house finishes building as the image's top reaches the header
          const imageHeight = (rect.width * 15) / 16;
          const headerHeight =
            parseFloat(
              getComputedStyle(document.documentElement).getPropertyValue("--header-height")
            ) || 76;
          scrollDistance = Math.max(160, rect.height - imageHeight - headerHeight);
        } else {
          scrollDistance = rect.height - window.innerHeight;
        }

        if (scrollDistance > 0) {
          // Calculate exact scroll progress through the runway (0.0 to 1.0)
          const currentScroll = Math.max(0, -rect.top);
          const progress = Math.min(1, Math.max(0, currentScroll / scrollDistance));
          const targetIndex = Math.min(TOTAL_FRAMES - 1, Math.round(progress * (TOTAL_FRAMES - 1)));

          if (targetIndex !== currentFrameIndexRef.current) {
            currentFrameIndexRef.current = targetIndex;
            if (!imagesCacheRef.current[targetIndex]) {
              loadSingleImage(targetIndex).then((loaded) => {
                if (loaded && isMountedRef.current && currentFrameIndexRef.current === targetIndex) {
                  lastDrawnFrameRef.current = null;
                  renderFrameAtIndex(targetIndex);
                }
              });
            }
            renderFrameAtIndex(targetIndex);
          }

          // Editorial Text Layer: Smoothly fades out and lifts during the initial 26% of scroll.
          // In fit mode the headline sits above the image and simply scrolls away.
          if (contentRef.current && fitMode) {
            contentRef.current.style.opacity = "1";
            contentRef.current.style.transform = "none";
            contentRef.current.style.pointerEvents = "auto";
          } else if (contentRef.current) {
            const fadeThreshold = 0.26;
            const textProgress = Math.min(1, progress / fadeThreshold);
            const textOpacity = Math.max(0, 1 - textProgress * 1.15);
            const textTranslateY = textProgress * 50;

            contentRef.current.style.opacity = textOpacity.toFixed(3);
            contentRef.current.style.transform = `translate3d(0, -${textTranslateY}px, 0)`;
            contentRef.current.style.pointerEvents = textOpacity < 0.1 ? "none" : "auto";
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial sync
    handleScroll();

    return () => {
      isMountedRef.current = false;
      if (idleTimerId !== null) clearTimeout(idleTimerId);
      if (idleCallbackId !== null && "cancelIdleCallback" in globalThis) {
        globalThis.cancelIdleCallback(idleCallbackId);
      }
      resizeObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
      if (rafScrollIdRef.current !== null) {
        cancelAnimationFrame(rafScrollIdRef.current);
      }
    };
  }, [reducedMotion, loadSingleImage, updateCanvasSize, renderFrameAtIndex]);

  return (
    <section
      ref={containerRef}
      aria-labelledby="hero-title"
      className={`relative w-full bg-brand-ink select-none ${
        reducedMotion ? "h-[92vh] sm:h-[95vh] lg:h-screen" : "h-[220vh] sm:h-[250vh]"
      } hero-fit:h-auto hero-fit:bg-[#cfc7bd]`}
    >
      {/* Sticky Viewport Container: Locks to screen while user scrubs the villa construction */}
      <div
        ref={stickyRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-start touch-pan-y hero-fit:relative hero-fit:h-auto"
      >
        {/* Instant First-Frame Fallback (visible immediately on HTML parse before JS/canvas mount) */}
        {!firstFrameLoaded && (
          <img
            src={getFrameUrl(0)}
            alt="SKI Construction Architectural Project Hero"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none contrast-[1.04] saturate-[1.03] hero-fit:inset-auto hero-fit:bottom-0 hero-fit:left-[-33.333%] hero-fit:h-auto hero-fit:w-[166.667%] hero-fit:max-w-none"
          />
        )}

        {/* High-Performance High-DPI Canvas with Enhanced Contrast and Sharpness */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 block pointer-events-none contrast-[1.04] saturate-[1.03]"
          style={{ imageRendering: "auto" }}
        />

        {/* Bottom-Right Floating Engineering Accreditation Badge */}
        <div
          className="absolute right-6 sm:right-10 lg:right-14 bottom-8 sm:bottom-10 lg:bottom-14 z-20 hidden md:flex items-center gap-3.5 rounded-2xl bg-black/65 backdrop-blur-md border border-white/20 p-3.5 sm:p-4 text-white shadow-2xl transition-all duration-300 hover:bg-black/80 hover:border-brand-primary/50"
        >
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white shadow-md">
            <ShieldCheck className="size-6 text-white" />
          </div>
          <div className="pr-1 text-left">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="size-1.5 rounded-full bg-brand-accent animate-pulse" />
              <span className="text-[0.62rem] font-bold uppercase tracking-widest text-brand-accent">
                Registered LBS Engineer
              </span>
            </div>
            <span className="block text-sm sm:text-base font-bold text-white leading-snug">
              Er. D. Satheeshkumar, DCE., BE.
            </span>
            <span className="block text-[0.68rem] text-white/75 font-medium">
              Kinathukadavu & Coimbatore
            </span>
          </div>
        </div>

        {/* Hero Editorial Content Layer */}
        <div className="relative z-10 flex flex-1 w-full flex-col justify-start px-5 sm:px-10 lg:pl-[12vw] lg:pr-10 pt-[calc(var(--header-height,76px)+0.75rem)] sm:pt-[calc(var(--header-height,76px)+2rem)] lg:pt-[calc(var(--header-height,76px)+2.5rem)] pb-8 sm:pb-14 lg:pb-16 hero-fit:flex-none hero-fit:pb-4 hero-fit:sm:pb-6">
          <div
            ref={contentRef}
            className="my-auto flex w-full max-w-[880px] flex-col gap-3 sm:gap-5 lg:gap-6 text-white will-change-transform transition-[opacity,transform] duration-75"
          >
            {/* Eyebrow & Credential Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/95 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[0.65rem] sm:text-xs font-bold tracking-wider text-white uppercase shadow-sm">
                <ShieldCheck className="size-3" aria-hidden="true" />
                SKI Construction
              </span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-title"
              className="font-serif text-[1.85rem] xs:text-[2.2rem] sm:text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] xl:text-[5rem] leading-[1.08] font-normal tracking-[-0.02em] !text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
              style={{ color: "#ffffff" }}
            >
              <span className="block !text-white" style={{ color: "#ffffff" }}>We don&apos;t just</span>
              <span className="block !text-white" style={{ color: "#ffffff" }}>build structures.</span>
              <span className="block !text-white" style={{ color: "#ffffff" }}>
                We build{" "}
                <span
                  className="italic font-semibold drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]"
                  style={{ color: "#9df028" }}
                >
                  your future.
                </span>
              </span>
            </h1>

            {/* Brand Tagline Divider */}
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-0.5 w-6 sm:w-8 bg-brand-accent shadow-sm" />
              <span
                className="text-[0.65rem] sm:text-[0.72rem] font-bold tracking-[0.25em] sm:tracking-[0.28em] !text-white uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                style={{ color: "#ffffff" }}
              >
                BUILD WITH QUALITY
              </span>
              <span className="h-px flex-1 max-w-[100px] sm:max-w-[120px] bg-white/40" />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 sm:gap-3 rounded-full bg-white py-1 sm:py-1.5 pl-4 sm:pl-6 pr-1 sm:pr-1.5 text-xs sm:text-[0.95rem] font-semibold text-brand-ink shadow-soft transition-all duration-300 hover:bg-brand-soft hover:shadow-lg"
              >
                <span>Explore Our Services</span>
                <span className="flex size-7 sm:size-10 items-center justify-center rounded-full bg-brand-ink text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-3.5 sm:size-4" aria-hidden="true" />
                </span>
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 sm:gap-3 rounded-full border border-white/50 bg-white/10 py-1 sm:py-1.5 pl-1 sm:pl-1.5 pr-4 sm:pr-6 text-xs sm:text-[0.95rem] font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hero-fit:bg-black/30 hero-fit:hover:bg-black/40"
              >
                <span className="flex size-7 sm:size-10 items-center justify-center rounded-full bg-brand-primary text-white">
                  <PhoneCall className="size-3.5 sm:size-4" aria-hidden="true" />
                </span>
                <span>Get a Free Quote</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Fit mode: reserves the space the full-width villa frame is drawn into, below the headline */}
        <div aria-hidden="true" className="hidden w-full shrink-0 aspect-[16/15] hero-fit:block" />

        {/* Bottom Interactive Progress Bar (in fit mode the next section overlaps this edge) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-black/40 z-30 hero-fit:hidden">
          <span
            ref={progressBarRef}
            className="block h-full origin-left scale-x-0 bg-gradient-to-r from-brand-primary via-brand-accent to-emerald-400 will-change-transform transition-transform duration-75"
          />
        </div>
      </div>
    </section>
  );
}
