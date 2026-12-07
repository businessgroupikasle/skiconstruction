import fs from "node:fs";
import path from "node:path";
import {
  projectFolders as staticProjectFolders,
  type ProjectFolder,
  type ProjectMediaFile,
} from "@/data/projectFolders";
import type { GalleryVideo } from "@/data/gallery";

const IMAGE_EXT_RE = /\.(jpg|jpeg|png|webp|avif)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v)$/i;

function formatFolderName(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

function fileSignature(filePath: string): string {
  try {
    const stat = fs.statSync(filePath);
    return `${stat.size}:${path.basename(filePath).toLowerCase()}`;
  } catch {
    return filePath;
  }
}

export interface LiveProjectGalleryData {
  folders: ProjectFolder[];
  loosePhotos: ProjectMediaFile[];
  videos: GalleryVideo[];
}

function encodeWebPath(...segments: string[]): string {
  return (
    "/" +
    segments
      .flatMap((s) => s.split(/[\\/]+/))
      .filter(Boolean)
      .map(encodeURIComponent)
      .join("/")
  );
}

const IGNORED_PROJECT_DIRS = new Set(["folders", "videos", "videos_compressed"]);

function formatVideoTitle(relPath: string): string {
  const base = relPath.replace(/\.[^.]+$/, "").replace(/[\\/]+/g, " — ");
  return base.replace(/[-_]+/g, " ").trim();
}

/**
 * Scans `public/projects` for project folders/images and `public/projects/videos`
 * for gallery videos at request time so files on disk appear on the Gallery page.
 */
export function getLiveProjectGalleryData(): LiveProjectGalleryData {
  const projectsRoot = path.join(process.cwd(), "public", "projects");
  const legacyFoldersRoot = path.join(projectsRoot, "folders");
  const rootDir = fs.existsSync(projectsRoot)
    ? projectsRoot
    : fs.existsSync(legacyFoldersRoot)
      ? legacyFoldersRoot
      : "";

  if (!rootDir) {
    return { folders: [...staticProjectFolders], loosePhotos: [], videos: [] };
  }

  const isLegacyFolders = rootDir === legacyFoldersRoot;
  const webPrefix = isLegacyFolders ? "/projects/folders" : "/projects";

  const metadataById = new Map<string, ProjectFolder>(
    staticProjectFolders.map((f) => [f.id, f]),
  );

  const seenHashes = new Set<string>();
  const loosePhotos: ProjectMediaFile[] = [];
  const folders: ProjectFolder[] = [];

  // Featured gallery images from `public/images/gallery` appear first
  const featuredGalleryDir = path.join(process.cwd(), "public", "images", "gallery");
  if (fs.existsSync(featuredGalleryDir)) {
    const featuredEntries = fs
      .readdirSync(featuredGalleryDir, { withFileTypes: true })
      .filter((e) => e.isFile() && IMAGE_EXT_RE.test(e.name))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    for (const entry of featuredEntries) {
      const fullPath = path.join(featuredGalleryDir, entry.name);
      const h = fileSignature(fullPath);
      if (seenHashes.has(h)) continue;
      seenHashes.add(h);
      loosePhotos.push({
        name: entry.name,
        src: encodeWebPath("images", "gallery", entry.name),
      });
    }
  }

  const entries = fs.readdirSync(rootDir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isFile() && IMAGE_EXT_RE.test(entry.name)) {
      const fullPath = path.join(rootDir, entry.name);
      const h = fileSignature(fullPath);
      if (seenHashes.has(h)) continue;
      seenHashes.add(h);
      loosePhotos.push({
        name: entry.name,
        src: encodeWebPath(webPrefix, entry.name),
      });
      continue;
    }

    if (!entry.isDirectory()) continue;
    if (!isLegacyFolders && IGNORED_PROJECT_DIRS.has(entry.name.toLowerCase())) continue;

    const folderId = entry.name;
    const folderDir = path.join(rootDir, folderId);
    const meta = metadataById.get(folderId);

    const photos: ProjectMediaFile[] = [];
    const folderVideos: ProjectMediaFile[] = [];

    const walkMedia = (dir: string, relPrefix: string) => {
      for (const child of fs.readdirSync(dir, { withFileTypes: true })) {
        const childFull = path.join(dir, child.name);
        const childRel = relPrefix ? `${relPrefix}/${child.name}` : child.name;
        if (child.isDirectory()) {
          walkMedia(childFull, childRel);
        } else if (child.isFile()) {
          const webSrc = encodeWebPath(webPrefix, folderId, childRel);
          if (IMAGE_EXT_RE.test(child.name)) {
            const h = fileSignature(childFull);
            if (seenHashes.has(h)) continue;
            seenHashes.add(h);
            photos.push({ name: child.name, src: webSrc });
          } else if (VIDEO_EXT_RE.test(child.name)) {
            folderVideos.push({ name: child.name, src: webSrc });
          }
        }
      }
    };

    walkMedia(folderDir, "");

    if (photos.length === 0 && folderVideos.length === 0) continue;

    const defaultCover = photos[0]?.src ?? meta?.coverPhoto ?? "";
    const videosWithPoster = folderVideos.map((v) => ({
      ...v,
      poster: defaultCover || undefined,
    }));

    folders.push({
      id: folderId,
      name: meta?.name ?? formatFolderName(folderId),
      location: meta?.location ?? "Coimbatore",
      category: meta?.category ?? "Project Site",
      coverPhoto:
        meta?.coverPhoto && photos.some((p) => p.src === meta.coverPhoto)
          ? meta.coverPhoto
          : defaultCover,
      photosCount: photos.length,
      videosCount: videosWithPoster.length,
      photos,
      videos: videosWithPoster,
    });
  }

  // Scan `public/projects/videos` for the Video Gallery tab
  const videosDir = path.join(projectsRoot, "videos");
  const videos: GalleryVideo[] = [];
  if (fs.existsSync(videosDir)) {
    const walkVideos = (dir: string, relPrefix: string) => {
      const children = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) =>
        a.name.localeCompare(b.name),
      );
      for (const child of children) {
        const childFull = path.join(dir, child.name);
        const childRel = relPrefix ? `${relPrefix}/${child.name}` : child.name;
        if (child.isDirectory()) {
          walkVideos(childFull, childRel);
        } else if (child.isFile() && VIDEO_EXT_RE.test(child.name)) {
          const stem = child.name.replace(/\.[^.]+$/, "");
          const matchingJpg = path.join(dir, `${stem}.jpg`);
          const poster = fs.existsSync(matchingJpg)
            ? encodeWebPath("projects", "videos", relPrefix, `${stem}.jpg`)
            : "";
          videos.push({
            id: `video-${videos.length + 1}`,
            title: formatVideoTitle(childRel),
            category: "Construction",
            src: encodeWebPath("projects", "videos", childRel),
            poster,
          });
        }
      }
    };
    walkVideos(videosDir, "");
  }

  return { folders, loosePhotos, videos };
}
