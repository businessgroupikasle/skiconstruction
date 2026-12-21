import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { ContactBanner } from "@/components/home/ContactBanner";
import { galleryItems, galleryVideos } from "@/data/gallery";
import { getLiveProjectGalleryData } from "@/lib/project-folders-fs";
import { brand } from "@/lib/brand";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Project Gallery — Homes, 3D Elevations & Site Videos in Coimbatore",
  description:
    "Browse project videos, 3D elevation designs, and construction photographs of finished homes and ongoing sites by SKI Construction in Kinathukadavu, Coimbatore, Tamil Nadu.",
  keywords: [
    "SKI Construction gallery",
    "house construction photos Coimbatore",
    "3D elevation gallery Tamil Nadu",
    "building construction videos Kinathukadavu",
  ],
  alternates: { canonical: `${siteUrl}/gallery` },
  openGraph: {
    title: "Project Gallery | SKI Construction Coimbatore",
    description:
      "Browse project videos, 3D elevation designs, and construction photographs in Kinathukadavu, Coimbatore, Tamil Nadu.",
    url: `${siteUrl}/gallery`,
    siteName: brand.name,
    locale: brand.locale,
    type: "website",
    images: [`${siteUrl}/images/background/galler-breadcrumb.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Gallery | SKI Construction Coimbatore",
    description:
      "Browse project videos, 3D elevation designs, and construction photographs in Kinathukadavu, Coimbatore, Tamil Nadu.",
    images: [`${siteUrl}/images/background/galler-breadcrumb.png`],
  },
};

export default function GalleryPage() {
  const { folders, loosePhotos, videos } = getLiveProjectGalleryData();

  return (
    <article className="bg-[#fcfdfa] min-h-screen">
      <PageHero
        eyebrow="Our Work"
        title="Project Gallery"
        description="Download our design files, watch project videos and browse photographs of our finished homes and ongoing constructions."
        breadcrumb="Project Gallery"
        backgroundImage="/images/background/galler-breadcrumb.png"
        imagePosition="object-right md:object-center"
      />

      <section aria-label="Gallery" className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <GalleryExplorer
              items={galleryItems}
              videos={videos.length > 0 ? videos : galleryVideos}
              folders={folders}
              loosePhotos={loosePhotos}
            />
          </Suspense>
        </div>
      </section>

      <ContactBanner />
    </article>
  );
}
