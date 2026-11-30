import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  projectFolders as staticProjectFolders,
  type ProjectFolder,
  type ProjectMediaFile,
} from "@/data/projectFolders";

const IMAGE_EXT_RE = /\.(jpg|jpeg|png|webp|avif)$/i;
const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v)$/i;

function formatFolderName(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

function hashFile(filePath: string): string {
  try {
    const buf = fs.readFileSync(filePath);
    return crypto.createHash("sha256").update(buf).digest("hex");
  } catch {
    return filePath;
  }
}

export interface LiveProjectGalleryData {
  folders: ProjectFolder[];
  loosePhotos: ProjectMediaFile[];
}

/**
 * Scans `public/projects/folders` at request time so any images or project
 * subfolders added on disk appear immediately on the Gallery page.
 */
export function getLiveProjectGalleryData(): LiveProjectGalleryData {
  const rootDir = path.join(process.cwd(), "public", "projects", "folders");
  if (!fs.existsSync(rootDir)) {
    return { folders: [...staticProjectFolders], loosePhotos: [] };
  }

  const metadataById = new Map<string, ProjectFolder>(
    staticProjectFolders.map((f) => [f.id, f]),
  );

  const seenHashes = new Set<string>();
  const loosePhotos: ProjectMediaFile[] = [];
  const folders: ProjectFolder[] = [];

  const entries = fs.readdirSync(rootDir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isFile() && IMAGE_EXT_RE.test(entry.name)) {
      const fullPath = path.join(rootDir, entry.name);
      const h = hashFile(fullPath);
      if (seenHashes.has(h)) continue;
      seenHashes.add(h);
      loosePhotos.push({
        name: entry.name,
        src: `/projects/folders/${entry.name}`,
      });
      continue;
    }

    if (!entry.isDirectory()) continue;

    const folderId = entry.name;
    const folderDir = path.join(rootDir, folderId);
    const meta = metadataById.get(folderId);

    const photos: ProjectMediaFile[] = [];
    const videos: ProjectMediaFile[] = [];

    const walkMedia = (dir: string, relPrefix: string) => {
      for (const child of fs.readdirSync(dir, { withFileTypes: true })) {
        const childFull = path.join(dir, child.name);
        const childRel = relPrefix ? `${relPrefix}/${child.name}` : child.name;
        if (child.isDirectory()) {
          walkMedia(childFull, childRel);
        } else if (child.isFile()) {
          const webSrc = `/projects/folders/${folderId}/${childRel}`;
          if (IMAGE_EXT_RE.test(child.name)) {
            const h = hashFile(childFull);
            if (seenHashes.has(h)) continue;
            seenHashes.add(h);
            photos.push({ name: child.name, src: webSrc });
          } else if (VIDEO_EXT_RE.test(child.name)) {
            videos.push({ name: child.name, src: webSrc });
          }
        }
      }
    };

    walkMedia(folderDir, "");

    if (photos.length === 0 && videos.length === 0) continue;

    const defaultCover = photos[0]?.src ?? meta?.coverPhoto ?? "";
    const videosWithPoster = videos.map((v) => ({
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

  return { folders, loosePhotos };
}
