import { notFound } from "next/navigation";
import InnerPageLayout from "../../components/InnerPageLayout";
import { GalleryBoard } from "@/components/public/GalleryBoard";
import { getPage } from "@/lib/cms/pages";
import { getPublicGalleryCategory } from "@/lib/cms/records";
import "../Gallery.css";

export const dynamic = "force-dynamic";

export default async function GalleryCategoryPage({ params }) {
  const { slug } = await params;
  const [page, gallery] = await Promise.all([
    getPage("gallery", "published"),
    getPublicGalleryCategory(slug),
  ]);

  if (!gallery) {
    notFound();
  }

  return (
    <InnerPageLayout
      title={gallery.title}
      backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <GalleryBoard
        title={gallery.title}
        images={gallery.images}
        categories={gallery.categories}
        activeSlug={gallery.slug}
      />
    </InnerPageLayout>
  );
}
